import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { deflateSync } from "node:zlib";
import { test } from "node:test";
import "../public/cat-catch/js/rou-video-png.js";

const { RouVideoPng } = globalThis;
const signature = Buffer.from([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A]);

function crc32(bytes) {
    let crc = 0xFFFFFFFF;
    for (const byte of bytes) {
        crc ^= byte;
        for (let bit = 0; bit < 8; bit++) {
            crc = (crc & 1) ? (0xEDB88320 ^ (crc >>> 1)) : (crc >>> 1);
        }
    }
    return (crc ^ 0xFFFFFFFF) >>> 0;
}

function uint32(value) {
    const buffer = Buffer.alloc(4);
    buffer.writeUInt32BE(value >>> 0);
    return buffer;
}

function chunk(name, data) {
    const type = Buffer.from(name, "ascii");
    const payload = Buffer.from(data);
    return Buffer.concat([uint32(payload.length), type, payload, uint32(crc32(Buffer.concat([type, payload]))) ]);
}

function pngWrapped(payload, flags = 0, trailer = Buffer.alloc(0)) {
    const ihdr = Buffer.alloc(13);
    ihdr.writeUInt32BE(1, 0);
    ihdr.writeUInt32BE(1, 4);
    ihdr[8] = 8;
    ihdr[9] = 6;
    const idat = deflateSync(Buffer.from([0, 0, 0, 0, 0]));
    const chunks = [chunk("IHDR", ihdr), chunk("IDAT", idat)];
    if (payload !== null) chunks.push(chunk("roUd", Buffer.concat([Buffer.from([flags]), Buffer.from(payload)])));
    chunks.push(chunk("IEND", Buffer.alloc(0)));
    return Buffer.concat([signature, ...chunks, Buffer.from(trailer)]);
}

test("unwraps a deflate-compressed roUd HLS manifest and preserves signed query strings", async () => {
    const manifest = [
        "#EXTM3U",
        "#EXT-X-KEY:METHOD=AES-128,URI=\"key.bin?sig=key\"",
        "#EXT-X-MAP:URI=\"init.png?sig=map\"",
        "#EXTINF:4.0,",
        "segment-001.png?sig=segment&expires=123",
        "https://cdn.example/media/direct.ts?sig=absolute",
        "#EXT-X-ENDLIST",
    ].join("\n");
    const wrapped = pngWrapped(deflateSync(Buffer.from(manifest)), 0x01);
    const result = await RouVideoPng.unwrap(wrapped);

    assert.equal(result.source, "roUd");
    assert.equal(result.compressed, true);
    assert.equal(RouVideoPng.decodeText(result.payload), manifest);
    const resolved = RouVideoPng.resolveManifestUris(manifest, "https://cdn.example/hls/v1/index.png?token=playlist");
    assert.match(resolved, /URI="https:\/\/cdn\.example\/hls\/v1\/key\.bin\?sig=key"/);
    assert.match(resolved, /URI="https:\/\/cdn\.example\/hls\/v1\/init\.png\?sig=map"/);
    assert.match(resolved, /https:\/\/cdn\.example\/hls\/v1\/segment-001\.png\?sig=segment&expires=123/);
    assert.match(resolved, /https:\/\/cdn\.example\/media\/direct\.ts\?sig=absolute/);
});

test("unwraps an uncompressed roUd media segment to the original TS bytes", async () => {
    const transportStream = Buffer.from([0x47, 0x40, 0x00, 0x10, 0x00, 0x00, 0x01, 0xC0]);
    const result = await RouVideoPng.unwrap(pngWrapped(transportStream, 0));

    assert.equal(result.source, "roUd");
    assert.equal(result.compressed, false);
    assert.deepEqual(Buffer.from(result.payload), transportStream);
});

test("always preprocesses rou.video HLS segments even when generic preprocessing is disabled", () => {
    assert.equal(RouVideoPng.shouldPreprocessSegments("https://rou.video/api/hls/clip123", false), true);
    assert.equal(RouVideoPng.shouldPreprocessSegments("https://rou.video/api/hls/clip123.ts?token=x", false), true);
    assert.equal(RouVideoPng.shouldPreprocessSegments("https://example.com/api/hls/clip123.ts", false), false);
    assert.equal(RouVideoPng.shouldPreprocessSegments("https://example.com/video.ts", true), true);
});

test("supports legacy media bytes appended after a valid PNG IEND", async () => {
    const appended = Buffer.from([0x47, 0x11, 0x22, 0x33]);
    const result = await RouVideoPng.unwrap(pngWrapped(null, 0, appended));

    assert.equal(result.source, "trailer");
    assert.deepEqual(Buffer.from(result.payload), appended);
});

test("rejects non-PNG, truncated, bad-roUd-CRC, and plain PNG data", async () => {
    assert.equal(await RouVideoPng.unwrap(Buffer.from("not a PNG")), null);

    const wrapped = pngWrapped(Buffer.from([1, 2, 3]), 0);
    assert.equal(await RouVideoPng.unwrap(wrapped.subarray(0, wrapped.length - 5)), null);

    const corrupted = Buffer.from(wrapped);
    const roUdTypeOffset = corrupted.indexOf(Buffer.from("roUd"));
    const roUdLength = corrupted.readUInt32BE(roUdTypeOffset - 4);
    corrupted[roUdTypeOffset + 4 + roUdLength] ^= 0x01;
    assert.equal(await RouVideoPng.unwrap(corrupted), null);

    const plainPng = pngWrapped(null);
    assert.equal(await RouVideoPng.unwrap(plainPng), null);
});

test("does not mistake IEND text inside another PNG chunk for the end marker", async () => {
    const ihdr = Buffer.alloc(13);
    ihdr.writeUInt32BE(1, 0);
    ihdr.writeUInt32BE(1, 4);
    const fakeMarkerChunk = chunk("tEXt", Buffer.from("IEND is ordinary text inside this chunk"));
    const validPng = Buffer.concat([
        signature,
        chunk("IHDR", ihdr),
        fakeMarkerChunk,
        chunk("IEND", Buffer.alloc(0)),
    ]);

    assert.equal(await RouVideoPng.unwrap(validPng), null);
});

test("caps decompressed output size", async () => {
    const wrapped = pngWrapped(deflateSync(Buffer.from("x".repeat(256))), 0x01);
    await assert.rejects(RouVideoPng.unwrap(wrapped, { maxOutputBytes: 64 }), RangeError);
});

test("wires rou.video route detection, request context, and the shared decoder into Cat Catch", async () => {
    const root = new URL("../public/cat-catch/", import.meta.url);
    const [background, preview, parser, html] = await Promise.all([
        readFile(new URL("js/background.js", root), "utf8"),
        readFile(new URL("js/preview.js", root), "utf8"),
        readFile(new URL("js/m3u8.js", root), "utf8"),
        readFile(new URL("m3u8.html", root), "utf8"),
    ]);

    assert.match(background, /rouVideoHlsRequests/);
    assert.match(background, /rouVideoHlsRequestHeaders/);
    assert.match(background, /hostname === "rou\.video"/);
    assert.match(background, /data\.extraExt = "m3u8"/);
    assert.match(background, /data\.cookie = data\.requestHeaders\.cookie/);
    assert.doesNotMatch(preview, /cookie:\s*data\.cookie/);
    assert.match(parser, /RouVideoPng\.resolveManifestUris\(text, response\.url \|\| sourceUrl\)/);
    assert.match(parser, /await RouVideoPng\.unwrap\(buffer\)/);
    assert.match(parser, /RouVideoPng\.shouldPreprocessSegments\(_m3u8Url, preprocessingEnabled\)/);
    assert.match(parser, /fetchRouVideoResponse\(sourceUrl\)/);
    assert.match(parser, /const cookie = _data\?\.cookie/);
    assert.match(parser, /url: "\|\|rou\.video\^"/);
    assert.match(parser, /addEventListener\("pagehide", removeRouVideoCookieRule/);
    assert.match(html, /js\/rou-video-png\.js/);
});
