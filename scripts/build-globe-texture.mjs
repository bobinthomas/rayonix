#!/usr/bin/env node
/**
 * Builds the land mask for the home page 3D globe (GlobalPartnershipSection → Globe3D).
 *
 * Output: public/assets/globe/land-mask.webp, equirectangular 2:1 (lon -180..180, lat 90..-90),
 * white land on black ocean. The globe shader thresholds it for crisp coastlines and adds the
 * relief texture procedurally, so the file stays small.
 *
 * Data: Natural Earth 1:50m land via the world-atlas package (public domain).
 * Usage: node scripts/build-globe-texture.mjs
 */
import { readFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { geoEquirectangular, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import sharp from "sharp";

const W = 4096;
const H = 2048;
const OUT = path.join(process.cwd(), "public/assets/globe/land-mask.webp");

const topo = JSON.parse(await readFile(path.join(process.cwd(), "node_modules/world-atlas/land-50m.json"), "utf8"));
const land = feature(topo, topo.objects.land);

// Equirectangular filling the whole canvas: x = (lon + 180) / 360 * W, y = (90 - lat) / 180 * H.
const projection = geoEquirectangular()
  .scale(W / (2 * Math.PI))
  .translate([W / 2, H / 2])
  .precision(0.1);
const d = geoPath(projection)(land);

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="100%" height="100%" fill="#000"/>
  <path d="${d}" fill="#fff"/>
</svg>`;

await mkdir(path.dirname(OUT), { recursive: true });
const info = await sharp(Buffer.from(svg))
  .greyscale()
  .webp({ quality: 85, smartSubsample: false })
  .toFile(OUT);
console.log(`${path.relative(process.cwd(), OUT)} ${info.width}x${info.height} ${Math.round(info.size / 1024)} KB`);
