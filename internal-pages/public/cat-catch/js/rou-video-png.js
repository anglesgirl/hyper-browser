(function (global) {
    "use strict";

    const PNG_SIGNATURE = new Uint8Array([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A]);
    const DEFAULT_MAX_OUTPUT_BYTES = 64 * 1024 * 1024;
    const crcTable = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
        let value = n;
        for (let bit = 0; bit < 8; bit++) {
            value = (value & 1) ? (0xEDB88320 ^ (value >>> 1)) : (value >>> 1);
        }
        crcTable[n] = value >>> 0;
    }

    function asBytes(input) {
        if (input instanceof Uint8Array) return input;
        if (input instanceof ArrayBuffer) return new Uint8Array(input);
        if (ArrayBuffer.isView(input)) return new Uint8Array(input.buffer, input.byteOffset, input.byteLength);
        throw new TypeError("Expected an ArrayBuffer or byte array");
    }

    function readUint32(bytes, offset) {
        return ((bytes[offset] << 24) | (bytes[offset + 1] << 16) | (bytes[offset + 2] << 8) | bytes[offset + 3]) >>> 0;
    }

    function crc32(bytes) {
        let crc = 0xFFFFFFFF;
        for (let i = 0; i < bytes.length; i++) {
            crc = crcTable[(crc ^ bytes[i]) & 0xFF] ^ (crc >>> 8);
        }
        return (crc ^ 0xFFFFFFFF) >>> 0;
    }

    function extractPngPayload(input) {
        const bytes = asBytes(input);
        if (bytes.length < PNG_SIGNATURE.length) return null;
        for (let i = 0; i < PNG_SIGNATURE.length; i++) {
            if (bytes[i] !== PNG_SIGNATURE[i]) return null;
        }

        let offset = PNG_SIGNATURE.length;
        let roUd = null;
        let endOfPng = -1;
        while (offset < bytes.length) {
            if (offset + 12 > bytes.length) return null;
            const length = readUint32(bytes, offset);
            if (length > bytes.length - offset - 12) return null;

            const typeStart = offset + 4;
            const dataStart = offset + 8;
            const dataEnd = dataStart + length;
            const chunkEnd = dataEnd + 4;
            const type = String.fromCharCode(bytes[typeStart], bytes[typeStart + 1], bytes[typeStart + 2], bytes[typeStart + 3]);

            if (type === "roUd") {
                if (roUd || length < 1) return null;
                const expectedCrc = readUint32(bytes, dataEnd);
                if (crc32(bytes.subarray(typeStart, dataEnd)) !== expectedCrc) return null;
                roUd = {
                    flags: bytes[dataStart],
                    payload: bytes.slice(dataStart + 1, dataEnd),
                };
            }

            if (type === "IEND") {
                if (length !== 0) return null;
                const expectedCrc = readUint32(bytes, dataEnd);
                if (crc32(bytes.subarray(typeStart, dataEnd)) !== expectedCrc) return null;
                endOfPng = chunkEnd;
                break;
            }
            offset = chunkEnd;
        }

        if (endOfPng < 0) return null;
        if (roUd) {
            return { source: "roUd", flags: roUd.flags, payload: roUd.payload };
        }

        const trailingData = bytes.subarray(endOfPng);
        return trailingData.length ? { source: "trailer", flags: 0, payload: trailingData.slice() } : null;
    }

    async function inflateZlib(input, maxOutputBytes) {
        if (typeof DecompressionStream !== "function") {
            throw new Error("DecompressionStream is unavailable");
        }
        const stream = new Blob([input]).stream().pipeThrough(new DecompressionStream("deflate"));
        const reader = stream.getReader();
        const chunks = [];
        let totalBytes = 0;
        try {
            while (true) {
                const { done, value } = await reader.read();
                if (done) break;
                totalBytes += value.byteLength;
                if (totalBytes > maxOutputBytes) {
                    await reader.cancel();
                    throw new RangeError("Decompressed payload exceeds the configured limit");
                }
                chunks.push(value);
            }
        } finally {
            reader.releaseLock();
        }
        const output = new Uint8Array(totalBytes);
        let offset = 0;
        for (const chunk of chunks) {
            output.set(chunk, offset);
            offset += chunk.byteLength;
        }
        return output;
    }

    async function unwrap(input, options = {}) {
        const extracted = extractPngPayload(input);
        if (!extracted) return null;
        const maxOutputBytes = Number.isSafeInteger(options.maxOutputBytes) && options.maxOutputBytes > 0
            ? options.maxOutputBytes
            : DEFAULT_MAX_OUTPUT_BYTES;
        const compressed = (extracted.flags & 0x01) !== 0;
        const payload = compressed
            ? await inflateZlib(extracted.payload, maxOutputBytes)
            : extracted.payload;
        return {
            source: extracted.source,
            flags: extracted.flags,
            compressed,
            payload,
        };
    }

    function decodeText(input) {
        return new TextDecoder("utf-8").decode(asBytes(input));
    }

    function resolveUri(uri, baseUrl) {
        const value = uri.trim();
        if (!value || /^(?:data|skd|urn):/i.test(value)) return value;
        try {
            const resolved = new URL(value, baseUrl);
            return (resolved.protocol === "http:" || resolved.protocol === "https:") ? resolved.href : value;
        } catch (_) {
            return value;
        }
    }

    function resolveManifestUris(text, baseUrl) {
        const source = String(text).replace(/^\uFEFF/, "");
        if (!baseUrl) return source;
        return source.split(/\r?\n/).map(line => {
            const trimmed = line.trim();
            if (!trimmed) return line;
            if (trimmed.startsWith("#")) {
                return line.replace(/(\bURI\s*=\s*)(["'])(.*?)\2/gi, (match, prefix, quote, uri) => {
                    return `${prefix}${quote}${resolveUri(uri, baseUrl)}${quote}`;
                });
            }
            const leading = line.match(/^\s*/)[0];
            const trailing = line.match(/\s*$/)[0];
            return `${leading}${resolveUri(trimmed, baseUrl)}${trailing}`;
        }).join("\n");
    }

    function shouldPreprocessSegments(sourceUrl, preprocessingEnabled) {
        if (preprocessingEnabled) return true;
        try {
            const url = new URL(sourceUrl);
            return url.protocol === "https:" && url.hostname === "rou.video" && /^\/api\/hls\/[^/]+\/?$/.test(url.pathname);
        } catch (_) {
            return false;
        }
    }

    global.RouVideoPng = Object.freeze({
        decodeText,
        resolveManifestUris,
        shouldPreprocessSegments,
        unwrap,
    });
})(globalThis);
