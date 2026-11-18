import fs from 'node:fs';
import path from 'node:path';

const DIR = path.resolve('public/data/history-map');
const TAIWAN = [119, 21, 123, 26];
const HAINAN = [107.5, 17, 111.5, 21];
const NUMERIC = /^\d+$/;
const TAIWAN_SUBJECTS = new Set([
  'Taiwan',
  'Taiwanese Tribes',
  'Dutch Formosa',
  'Republic of Formosa',
]);
const CHINA_SUBJECTS = new Set([
  'Tibet',
  'Tibetan Empire',
  'Manchuria',
  'Manchukuo',
  'Hong Kong',
  'Macau',
  'Macao',
  'Xinjiang',
]);

function inBox(box, area) {
  return box[0] >= area[0] && box[1] >= area[1] && box[2] <= area[2] && box[3] <= area[3];
}

function decodeBoxes(topo) {
  const { scale: [sx, sy], translate: [tx, ty] } = topo.transform;
  const arcs = topo.arcs.map((arc) => {
    let x = 0;
    let y = 0;
    return arc.map(([dx, dy]) => {
      x += dx;
      y += dy;
      return [x * sx + tx, y * sy + ty];
    });
  });
  const getArc = (i) => (i >= 0 ? arcs[i] : [...arcs[~i]]);
  const ring = (idx) => {
    const coords = [];
    for (const i of idx) {
      const pts = getArc(i);
      coords.push(...(coords.length ? pts.slice(1) : pts));
    }
    return coords;
  };
  const object = topo.objects[Object.keys(topo.objects)[0]];
  return object.geometries.map((geom) => {
    let box = [180, 90, -180, -90];
    if (geom.type === 'Polygon') {
      for (const r of geom.arcs.map(ring)) {
        for (const [x, y] of r) {
          box[0] = Math.min(box[0], x); box[1] = Math.min(box[1], y);
          box[2] = Math.max(box[2], x); box[3] = Math.max(box[3], y);
        }
      }
    } else if (geom.type === 'MultiPolygon') {
      for (const poly of geom.arcs) {
        for (const r of poly.map(ring)) {
          for (const [x, y] of r) {
            box[0] = Math.min(box[0], x); box[1] = Math.min(box[1], y);
            box[2] = Math.max(box[2], x); box[3] = Math.max(box[3], y);
          }
        }
      }
    }
    return { geom, box };
  });
}

function boxDistance(a, b) {
  const dx = Math.max(0, a[0] - b[2], b[0] - a[2]);
  const dy = Math.max(0, a[1] - b[3], b[1] - a[3]);
  return Math.hypot(dx, dy);
}

function geomName(geom) {
  const p = geom.properties || {};
  return String(p.NAME || p.SUBJECTO || p.PARTOF || '').trim();
}

function setName(geom, name, subject) {
  const p = geom.properties || {};
  p.NAME = name;
  p.SUBJECTO = subject || name;
  if ('PARTOF' in p || p.PARTOF === undefined) p.PARTOF = p.PARTOF || name;
  geom.properties = p;
}

function patchEpoch(epoch) {
  const file = path.join(DIR, epoch.file);
  const topo = JSON.parse(fs.readFileSync(file, 'utf8'));
  const entries = decodeBoxes(topo);
  if (epoch.file.startsWith('1400')) {
    const obj = topo.objects[Object.keys(topo.objects)[0]];
    console.log('RAWJSON', obj.geometries.filter((g) => JSON.stringify(g).includes('Great Khanate')).length);
    console.log('NAMEFIELD', obj.geometries.filter((g) => (g.properties || {}).NAME === 'Great Khanate').length);
    console.log('ENTRYNAMES', entries.filter((e) => (e.geom.properties || {}).NAME === 'Great Khanate').length);
    console.log('SAMPLEENTRY', JSON.stringify(entries.find((e) => (e.geom.properties || {}).NAME === 'Great Khanate').geom.properties));
  }
  const named = entries
    .filter((e) => {
      const n = geomName(e.geom);
      return n && !NUMERIC.test(n);
    })
    .map((e) => ({ ...e, name: geomName(e.geom) }));

  let changed = 0;
  if (epoch.file.startsWith('1400')) {
    console.log('ENTRIES', entries.length, 'OBJGEOMS', topo.objects[Object.keys(topo.objects)[0]].geometries.length, 'KEYS', Object.keys(topo.objects));
    console.log('GK in entries', entries.filter((e) => geomName(e.geom) === 'Great Khanate').length);
  }
  for (const { geom, box } of entries) {
    const raw = geomName(geom);
    const p = geom.properties || {};

    if (raw && NUMERIC.test(raw)) {
      p.NAME = null; p.SUBJECTO = null; p.PARTOF = null;
      geom.properties = p;
      changed += 1;
      continue;
    }

    if (!raw) {
      const w = box[2] - box[0];
      const h = box[3] - box[1];
      if (inBox(box, TAIWAN)) {
        setName(geom, 'Taiwan', 'China');
        changed += 1;
      } else if (inBox(box, HAINAN)) {
        setName(geom, 'Hainan', 'China');
        changed += 1;
      } else if (w < 1.2 && h < 1.2) {
        let best = null;
        let bestD = Infinity;
        for (const cand of named) {
          const d = boxDistance(box, cand.box);
          if (d < bestD) { bestD = d; best = cand; }
        }
        if (best && bestD <= 2) {
          const sub = best.geom.properties && best.geom.properties.SUBJECTO;
          setName(geom, best.name, sub && !NUMERIC.test(String(sub)) ? String(sub) : best.name);
          changed += 1;
        }
      }
      continue;
    }

    let name = raw;
    if (name === 'Zhoa') name = 'Zhou';
    if (epoch.file.startsWith('1400') && name === 'Great Khanate') name = 'Ming Empire';
    if (name !== raw) {
      setName(geom, name, name);
      changed += 1;
    }

    if (TAIWAN_SUBJECTS.has(name) || CHINA_SUBJECTS.has(name)) {
      p.SUBJECTO = 'China';
      p.PARTOF = name;
      geom.properties = p;
      changed += 1;
    }
  }

  fs.writeFileSync(file, JSON.stringify(topo));
  if (epoch.file.startsWith('1400')) {
    const back = JSON.parse(fs.readFileSync(file, 'utf8'));
    const gs = back.objects[Object.keys(back.objects)[0]].geometries;
    const names = gs.map((g) => (g.properties || {}).NAME).filter((n) => n === 'Ming Empire' || n === 'Great Khanate');
    console.log('READBACK', names.length, names[0]);
  }
  return changed;
}

const index = JSON.parse(fs.readFileSync(path.join(DIR, 'index.json'), 'utf8'));
let total = 0;
for (const epoch of index.epochs) {
  const n = patchEpoch(epoch);
  total += n;
  if (n) console.log(epoch.year, n);
}
console.log('patched geometries:', total);
