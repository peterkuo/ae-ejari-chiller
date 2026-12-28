// Architectural key/cheque icon for Dubai Rent & Ejari Costs.
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function number(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}

function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([number(data.length), input, number(crc32(input))]);
}

mkdirSync('icons', { recursive: true });
for (const n of [180, 192, 512]) {
  const data = Buffer.alloc((n * 3 + 1) * n);
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const nx = (x + 0.5) / n;
      const ny = (y + 0.5) / n;
      // Architectural arch + cheque/ledger lines in warm ivory on desert-palm green
      const inOuterArch =
        nx >= 0.28 && nx <= 0.72 && ny >= 0.36 && ny <= 0.78 ||
        Math.hypot(nx - 0.5, ny - 0.36) <= 0.22;
      const inInnerArch =
        nx >= 0.35 && nx <= 0.65 && ny >= 0.38 && ny <= 0.78 ||
        Math.hypot(nx - 0.5, ny - 0.38) <= 0.15;
      const archStroke = inOuterArch && !inInnerArch;
      const baseLine = ny >= 0.74 && ny <= 0.80 && nx >= 0.22 && nx <= 0.78;
      const bar1 = nx >= 0.41 && nx <= 0.59 && ny >= 0.47 && ny <= 0.52;
      const bar2 = nx >= 0.41 && nx <= 0.59 && ny >= 0.57 && ny <= 0.62;
      const ink = archStroke || baseLine || bar1 || bar2;
      data.writeUIntBE(ink ? 0xf5f3ec : 0x345747, y * (n * 3 + 1) + 1 + x * 3, 3);
    }
  }
  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([number(n), number(n), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(data)),
    chunk('IEND', Buffer.alloc(0))
  ]);
  writeFileSync('icons/app-' + n + '.png', png);
}
