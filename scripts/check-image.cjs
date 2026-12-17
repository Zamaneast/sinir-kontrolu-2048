"use strict";
// Read the formats emitted by render.cjs. No browser or image library is needed on CI.
const assert = require("node:assert/strict");
const { crc32, inflateSync } = require("node:zlib");

function checkJpeg(data, width, height) {
  assert(data.readUInt16BE(0) === 0xffd8 && data.readUInt16BE(data.length - 2) === 0xffd9,
    "Geçersiz veya eksik JPEG");
  let frame = false;
  // Only walk metadata before the compressed scan. An embedded thumbnail is not the frame.
  for (let pos = 2; pos + 4 < data.length; ) {
    const marker = data.readUInt16BE(pos);
    const size = data.readUInt16BE(pos + 2);
    assert(marker >= 0xff01 && size >= 2 && pos + 2 + size < data.length - 2, "Bozuk JPEG bölümü");
    if (marker === 0xffc0 || marker === 0xffc2) {
      assert(!frame && size >= 11 && data.readUInt16BE(pos + 5) === height &&
        data.readUInt16BE(pos + 7) === width, "JPEG ölçüsü " + width + "×" + height + " olmalı");
      frame = true;
    }
    if (marker === 0xffda && frame) return;
    pos += 2 + size;
  }
  throw Error("JPEG görüntü verisi yok");
}

function paeth(a, b, c) {
  const p = a + b - c;
  const da = Math.abs(p - a), db = Math.abs(p - b), dc = Math.abs(p - c);
  if (da <= db && da <= dc) return a;
  return db <= dc ? b : c;
}

// PNG filters apply independently to each channel. Reconstruct only alpha in-place.
function checkAlpha(rows, stride) {
  let clear = false, visible = false;
  for (let row = 0; row < rows.length; row += stride) {
    const filter = rows[row];
    for (let i = row + 4; i < row + stride; i += 4) {
      const left = i > row + 4 ? rows[i - 4] : 0;
      const up = row ? rows[i - stride] : 0;
      const diagonal = row && i > row + 4 ? rows[i - stride - 4] : 0;
      switch (filter) {
        case 1: rows[i] += left; break;
        case 2: rows[i] += up; break;
        case 3: rows[i] += (left + up) >> 1; break;
        case 4: rows[i] += paeth(left, up, diagonal); break;
      }
      if (rows[i] === 0) clear = true;
      else visible = true;
    }
  }
  assert(clear && visible, "Hem saydam zemin hem görünür çizim bulunmalı");
}

function checkPng(data, width, height, transparent) {
  assert(data.toString("hex", 0, 8) === "89504e470d0a1a0a", "PNG imzası hatalı");
  const blocks = [];
  let ended = false;
  for (let pos = 8; pos < data.length; ) {
    const size = data.readUInt32BE(pos);
    const kind = data.toString("latin1", pos + 4, pos + 8);
    const end = pos + 8 + size;
    assert(end + 4 <= data.length && crc32(data.subarray(pos + 4, end)) === data.readUInt32BE(end),
      "PNG bölümü bozuk veya eksik (" + kind + ")");
    if (pos === 8) {
      assert(kind === "IHDR" && size === 13 && data.readUInt32BE(16) === width &&
        data.readUInt32BE(20) === height, "PNG ölçüsü " + width + "×" + height + " olmalı");
      assert(data.toString("hex", 24, 29) === "0806000000", "8 bit RGBA PNG gerekli");
    }
    if (kind === "IDAT") blocks.push(data.subarray(pos + 8, end));
    if (kind === "IEND") {
      assert(!size && end + 4 === data.length, "PNG sonu hatalı");
      ended = true;
    }
    pos = end + 4;
  }
  assert(ended && blocks.length, "PNG görüntü verisi eksik");
  const stride = 1 + 4 * width;
  const pixels = inflateSync(Buffer.concat(blocks), { maxOutputLength: stride * height });
  assert(pixels.length === stride * height, "Eksik PNG satırları");
  for (let y = 0; y < pixels.length; y += stride) assert(pixels[y] <= 4, "PNG filtresi hatalı");
  if (transparent) checkAlpha(pixels, stride);
}

module.exports = { checkJpeg, checkPng };
