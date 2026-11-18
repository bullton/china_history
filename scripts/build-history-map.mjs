/**
 * 生成历史世界地图数据：
 * 1. 从 historical-basemaps 下载各时期 GeoJSON（或使用本地缓存）
 * 2. 用 mapshaper 简化并转为 TopoJSON
 * 3. 输出 public/data/history-map/ 与索引、来源记录
 *
 * 用法：node scripts/build-history-map.mjs [--src <本地 geojson 目录>] [--simplify 10%]
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = path.join(ROOT, 'public/data/history-map');
const MAPSHAPER = path.join(ROOT, 'node_modules/mapshaper/bin/mapshaper');
const RAW_BASE = 'https://raw.githubusercontent.com/aourednik/historical-basemaps/master/geojson/';
const REPO = 'https://github.com/aourednik/historical-basemaps';

const args = process.argv.slice(2);
const argVal = (name, fallback) => {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};
const SRC_DIR = argVal('--src', '/tmp/hb_geojson');
const SIMPLIFY = argVal('--simplify', '10%');
const MIN_YEAR = -8000;
const MAX_YEAR = 2010;

function yearOfKey(key) {
  return key.startsWith('bc') ? -Number(key.slice(2)) : Number(key);
}

async function listRemoteFiles() {
  const res = await fetch('https://api.github.com/repos/aourednik/historical-basemaps/contents/geojson');
  if (!res.ok) throw new Error(`无法读取数据目录：${res.status}`);
  const files = await res.json();
  return files
    .filter((f) => f.name.startsWith('world_') && f.name.endsWith('.geojson'))
    .map((f) => path.basename(f.name, '.geojson').replace(/^world_/, ''));
}

async function download(key) {
  const file = path.join(SRC_DIR, `world_${key}.geojson`);
  if (fs.existsSync(file) && fs.statSync(file).size > 1024) return file;
  fs.mkdirSync(SRC_DIR, { recursive: true });
  const res = await fetch(RAW_BASE + `world_${key}.geojson`);
  if (!res.ok) throw new Error(`下载失败 world_${key}: ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(file, buf);
  return file;
}

function featureCount(topoFile) {
  const topo = JSON.parse(fs.readFileSync(topoFile, 'utf8'));
  const obj = Object.values(topo.objects)[0];
  return obj.geometries.length;
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  let keys;
  if (fs.existsSync(path.join(SRC_DIR, 'world_bc3000.geojson'))) {
    keys = fs.readdirSync(SRC_DIR)
      .filter((n) => n.startsWith('world_') && n.endsWith('.geojson'))
      .map((n) => path.basename(n, '.geojson').replace(/^world_/, ''));
  } else {
    keys = await listRemoteFiles();
  }
  keys = keys.filter((k) => {
    const y = yearOfKey(k);
    return Number.isFinite(y) && y >= MIN_YEAR && y <= MAX_YEAR;
  });

  const epochs = [];
  for (const key of keys.sort((a, b) => yearOfKey(a) - yearOfKey(b))) {
    const geojson = await download(key);
    const outFile = path.join(OUT_DIR, `${key}.topo.json`);
    execFileSync(process.execPath, [
      MAPSHAPER, geojson,
      '-simplify', SIMPLIFY, 'keep-shapes',
      '-o', `format=topojson`, outFile,
    ], { stdio: 'pipe' });
    const count = featureCount(outFile);
    epochs.push({
      year: yearOfKey(key),
      key,
      file: `${key}.topo.json`,
      count,
      size: fs.statSync(outFile).size,
    });
    console.log(String(yearOfKey(key)).padStart(6), key.padEnd(8), `${count} 个政体`, `${(fs.statSync(outFile).size / 1024).toFixed(0)} KB`);
  }

  const index = {
    source: {
      name: 'Historical Basemaps',
      repository: REPO,
      license: 'GPL-3.0',
      note: '边界为近似复原，按时期快照呈现，非连续演化；部分地区精度有限。',
    },
    generated: new Date().toISOString(),
    simplify: SIMPLIFY,
    epochs,
  };
  fs.writeFileSync(path.join(OUT_DIR, 'index.json'), JSON.stringify(index, null, 2));

  const credits = {
    entries: [{
      usedFor: '历史世界地图页面各时期政体版图',
      title: 'Historical Basemaps: Historical boundaries of world countries and cultural regions',
      author: 'Andre Ourednik 及贡献者',
      sourcePage: REPO,
      license: 'GPL-3.0',
      licenseUrl: 'https://www.gnu.org/licenses/gpl-3.0.html',
      modifications: `按 ${SIMPLIFY} 简化并转为 TopoJSON，年份范围 ${MIN_YEAR} 至 ${MAX_YEAR}`,
    }],
  };
  fs.writeFileSync(path.join(OUT_DIR, 'credits.json'), JSON.stringify(credits, null, 2));

  console.log(`\n完成：${epochs.length} 个时期，输出 ${OUT_DIR}`);
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
