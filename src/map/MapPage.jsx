import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { geoEqualEarth, geoPath, geoGraticule10, geoArea } from 'd3-geo';
import { feature } from 'topojson-client';
import { translateName } from './names-zh';

const BASE_W = 1000;
const BASE_H = 520;
const START_YEAR = 1500;
const DATA_DIR = '/data/history-map/';
const MAX_ZOOM = 14;

const PALETTE = [
  '#c9a227', '#4f9d8b', '#b1544e', '#5b7db1', '#8f6bb3', '#7d9a4f',
  '#c07f3e', '#3f8fa8', '#a85d7d', '#6f7f8f', '#b7a24a', '#4d8f5c',
  '#9b5f8f', '#58759c', '#a06a4a', '#7a8b3f', '#b26f6f', '#3e7f74',
];

const TICK_YEARS = [-8000, -5000, -3000, -1000, 1, 500, 1000, 1500, 1800, 1900, 2010];

const projection = geoEqualEarth().fitExtent(
  [[8, 8], [BASE_W - 8, BASE_H - 8]],
  { type: 'Sphere' }
);
const pathGen = geoPath(projection);
const spherePath = pathGen({ type: 'Sphere' });
const graticulePath = pathGen(geoGraticule10());

function epochLabel(year) {
  return year < 0 ? `前${-year}` : `${year}`;
}

function polityName(props) {
  const name = props && (props.NAME || props.SUBJECTO || props.PARTOF);
  return name && String(name).trim() ? String(name).trim() : '';
}

const CHINA_MAIN = /^(china|republic of china|people's republic of china|ming empire|ming chinese empire|qing empire|manchu empire|great khanate|yuan empire|han|han empire|tang empire|song empire|sui empire|jin|liao|zhou|shang|xia)$/i;

function drawRank(name, area) {
  if (!name) return 0;
  if (CHINA_MAIN.test(name)) return 2;
  return 1;
}

function colorFor(name) {
  let hash = 0;
  for (let i = 0; i < name.length; i += 1) hash = (hash * 31 + name.charCodeAt(i)) % 9973;
  return PALETTE[hash % PALETTE.length];
}

function clampView(cx, cy, k) {
  const halfW = BASE_W / (2 * k);
  const halfH = BASE_H / (2 * k);
  return {
    k,
    cx: Math.min(BASE_W - halfW, Math.max(halfW, cx)),
    cy: Math.min(BASE_H - halfH, Math.max(halfH, cy)),
  };
}

const geometryCache = new Map();

function loadEpoch(epoch) {
  if (!geometryCache.has(epoch.key)) {
    const promise = fetch(DATA_DIR + epoch.file)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((topo) => {
        const object = topo.objects[Object.keys(topo.objects)[0]];
        return feature(topo, object).features.filter((f) => f.geometry);
      })
      .catch((err) => {
        geometryCache.delete(epoch.key);
        throw err;
      });
    geometryCache.set(epoch.key, promise);
  }
  return geometryCache.get(epoch.key);
}

function MapPage() {
  const [index, setIndex] = useState(null);
  const [idx, setIdx] = useState(0);
  const [features, setFeatures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [tip, setTip] = useState(null);
  const [lang, setLang] = useState('zh');
  const [view, setView] = useState({ cx: BASE_W / 2, cy: BASE_H / 2, k: 1 });
  const svgRef = useRef(null);
  const dragRef = useRef(null);

  useEffect(() => {
    let alive = true;
    fetch(DATA_DIR + 'index.json')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (!alive) return;
        setIndex(data);
        const start = data.epochs.reduce(
          (best, epoch, i) =>
            Math.abs(epoch.year - START_YEAR) < Math.abs(data.epochs[best].year - START_YEAR) ? i : best,
          0
        );
        setIdx(start);
      })
      .catch(() => alive && setFailed(true));
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    if (!index) return undefined;
    const epoch = index.epochs[idx];
    let alive = true;
    setLoading(true);
    loadEpoch(epoch)
      .then((feats) => {
        if (!alive) return;
        setFeatures(feats);
        setLoading(false);
        setFailed(false);
      })
      .catch(() => {
        if (!alive) return;
        setLoading(false);
        setFailed(true);
      });
    const timer = setTimeout(() => {
      [idx - 1, idx + 1].forEach((i) => {
        const neighbor = index.epochs[i];
        if (neighbor) loadEpoch(neighbor).catch(() => {});
      });
    }, 500);
    return () => {
      alive = false;
      clearTimeout(timer);
    };
  }, [index, idx]);

  const shapes = useMemo(() => {
    const built = features
      .map((feat, i) => {
        const name = polityName(feat.properties);
        const d = pathGen(feat);
        if (!d) return null;
        const subject = feat.properties && feat.properties.SUBJECTO;
        const subjectRaw = subject && String(subject) !== name ? String(subject) : '';
        const area = Math.abs(pathGen.area(feat) || 0);
        return {
          key: `${name || 'blank'}-${i}`,
          rawName: name,
          name: name ? translateName(name, lang) : '',
          subject: name && subjectRaw ? translateName(subjectRaw, lang) : '',
          d,
          area,
          rank: drawRank(name, area),
          fill: name ? colorFor(name) : '#222831',
        };
      })
      .filter(Boolean);
    built.sort((a, b) => a.rank - b.rank || b.area - a.area);
    return built;
  }, [features, lang]);

  const legend = useMemo(() => {
    const byName = new Map();
    features.forEach((feat) => {
      const name = polityName(feat.properties);
      if (!name) return;
      const area = geoArea(feat);
      if (!byName.has(name) || byName.get(name) < area) byName.set(name, area);
    });
    return [...byName.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([name]) => ({ name, label: translateName(name, lang), color: colorFor(name) }));
  }, [features, lang]);

  const epoch = index ? index.epochs[idx] : null;

  const toBase = useCallback(
    (clientX, clientY) => {
      const el = svgRef.current;
      if (!el) return null;
      const rect = el.getBoundingClientRect();
      const vbW = BASE_W / view.k;
      const vbH = BASE_H / view.k;
      const scale = Math.min(rect.width / vbW, rect.height / vbH);
      const offsetX = (rect.width - vbW * scale) / 2;
      const offsetY = (rect.height - vbH * scale) / 2;
      return {
        x: (clientX - rect.left - offsetX) / scale + (view.cx - vbW / 2),
        y: (clientY - rect.top - offsetY) / scale + (view.cy - vbH / 2),
        scale,
      };
    },
    [view]
  );

  useEffect(() => {
    const el = svgRef.current;
    if (!el) return undefined;
    const onWheel = (event) => {
      event.preventDefault();
      const point = toBase(event.clientX, event.clientY);
      if (!point) return;
      setView((prev) => {
        const nextK = Math.min(MAX_ZOOM, Math.max(1, prev.k * Math.exp(-event.deltaY * 0.0015)));
        const ratio = prev.k / nextK;
        return clampView(
          point.x + (prev.cx - point.x) * ratio,
          point.y + (prev.cy - point.y) * ratio,
          nextK
        );
      });
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [toBase]);

  useEffect(() => {
    const onKey = (event) => {
      if (!index) return;
      if (event.target instanceof HTMLInputElement) return;
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        setIdx((i) => Math.max(0, i - 1));
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        setIdx((i) => Math.min(index.epochs.length - 1, i + 1));
      } else if (event.key === 'Home') {
        event.preventDefault();
        setIdx(0);
      } else if (event.key === 'End') {
        event.preventDefault();
        setIdx(index.epochs.length - 1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index]);

  const handlePointerDown = (event) => {
    if (event.button !== 0) return;
    dragRef.current = { x: event.clientX, y: event.clientY, cx: view.cx, cy: view.cy };
    event.currentTarget.setPointerCapture(event.pointerId);
    setTip(null);
  };

  const handlePointerMove = (event) => {
    const drag = dragRef.current;
    if (!drag) return;
    const el = svgRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const scale = Math.min(rect.width / (BASE_W / view.k), rect.height / (BASE_H / view.k));
    const dx = (event.clientX - drag.x) / scale;
    const dy = (event.clientY - drag.y) / scale;
    setView((prev) => clampView(drag.cx - dx, drag.cy - dy, prev.k));
  };

  const handlePointerUp = (event) => {
    if (dragRef.current) {
      dragRef.current = null;
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
    }
  };

  const resetView = () => {
    setView({ cx: BASE_W / 2, cy: BASE_H / 2, k: 1 });
    setTip(null);
  };

  const showTip = (event, shape) => {
    if (dragRef.current) return;
    setTip({ x: event.clientX, y: event.clientY, name: shape.name, subject: shape.subject });
  };

  const progress = index && index.epochs.length > 1 ? (idx / (index.epochs.length - 1)) * 100 : 0;
  const viewBox = `${view.cx - BASE_W / (2 * view.k)} ${view.cy - BASE_H / (2 * view.k)} ${BASE_W / view.k} ${BASE_H / view.k}`;

  const ticks = useMemo(() => {
    if (!index) return [];
    const seen = new Set();
    return TICK_YEARS.map((year) => {
      let best = 0;
      index.epochs.forEach((epochItem, i) => {
        if (Math.abs(epochItem.year - year) < Math.abs(index.epochs[best].year - year)) best = i;
      });
      return { i: best, year: index.epochs[best].year };
    })
      .filter((tick) => {
        if (seen.has(tick.i)) return false;
        seen.add(tick.i);
        return true;
      })
      .map((tick) => ({
        ...tick,
        left: index.epochs.length > 1 ? (tick.i / (index.epochs.length - 1)) * 100 : 0,
      }));
  }, [index]);

  return (
    <div className="map-app">
      <header className="map-header">
        <div className="map-header-left">
          <a className="map-back" href="/">← 时间轴</a>
          <span className="map-divider" />
          <h1 className="map-title">历史世界地图</h1>
        </div>
        <div className="map-header-right">
          <span className="map-hint">拖动时间轴 · 滚轮缩放 · 拖动平移</span>
          <button
            type="button"
            className="map-lang"
            onClick={() => setLang((prev) => (prev === 'zh' ? 'en' : 'zh'))}
            aria-label={lang === 'zh' ? 'Switch place names to English' : '切换为中文地名'}
          >
            {lang === 'zh' ? 'EN' : '中文'}
          </button>
          <button type="button" className="map-reset" onClick={resetView}>重置视角</button>
        </div>
      </header>

      <div className="map-stage">
        <svg
          ref={svgRef}
          className="map-svg"
          viewBox={viewBox}
          role="img"
          aria-label={epoch ? `${epochLabel(epoch.year)} 年前后的世界政体版图` : '历史世界地图'}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onDoubleClick={resetView}
        >
          <defs>
            <radialGradient id="ocean" cx="50%" cy="42%" r="72%">
              <stop offset="0%" stopColor="#152238" />
              <stop offset="62%" stopColor="#0d1526" />
              <stop offset="100%" stopColor="#080c15" />
            </radialGradient>
          </defs>
          <path d={spherePath} fill="url(#ocean)" className="map-sphere" />
          <path d={graticulePath} className="map-graticule" />
          <g key={epoch ? epoch.key : 'empty'} className="map-layer">
            {shapes.map((shape) => (
              <path
                key={shape.key}
                d={shape.d}
                fill={shape.fill}
                className={shape.name ? 'map-polity' : 'map-polity map-polity--empty'}
                onPointerMove={shape.name ? (event) => showTip(event, shape) : undefined}
                onPointerLeave={shape.name ? () => setTip(null) : undefined}
              />
            ))}
          </g>
        </svg>

        {legend.length > 0 && (
          <aside className="map-legend" aria-label="主要政体">
            <h2 className="map-legend-title">主要政体</h2>
            <ul>
              {legend.map((item) => (
                <li key={item.name}>
                  <span className="map-swatch" style={{ backgroundColor: item.color }} />
                  <span className="map-legend-name">{item.label}</span>
                </li>
              ))}
            </ul>
          </aside>
        )}

        {loading && (
          <div className="map-loading" role="status">正在载入该时期版图…</div>
        )}
        {failed && !loading && (
          <div className="map-loading map-error">版图数据载入失败，请刷新重试</div>
        )}

        {epoch && (
          <section className="map-timeline" aria-label="时间轴">
            <div className="map-year">
              <span className="map-year-value">{epochLabel(epoch.year)}</span>
              <span className="map-year-unit">{epoch.year < 0 ? '年前' : '年'}</span>
              <span className="map-year-meta">
                第 {idx + 1} / {index.epochs.length} 期 · {epoch.count} 个政体
              </span>
            </div>
            <div className="map-slider">
              <div className="map-track" aria-hidden="true">
                <div className="map-track-fill" style={{ width: `${progress}%` }} />
              </div>
              <input
                type="range"
                min={0}
                max={index.epochs.length - 1}
                step={1}
                value={idx}
                onChange={(event) => setIdx(Number(event.target.value))}
                aria-label="选择历史时期"
                aria-valuetext={`${epochLabel(epoch.year)}年，共 ${index.epochs.length} 期中的第 ${idx + 1} 期`}
              />
              <div className="map-ticks" aria-hidden="true">
                {ticks.map((tick) => (
                  <span key={tick.i} className="map-tick" style={{ left: `${tick.left}%` }}>
                    <span className="map-tick-mark" />
                    <span className="map-tick-label">{epochLabel(tick.year)}</span>
                  </span>
                ))}
              </div>
            </div>
            <p className="map-note">
              各时期政体版图据 Historical Basemaps 近似复原，按已有年份快照呈现，非连续边界；部分地区精度有限 · GPL-3.0
            </p>
          </section>
        )}

        {tip && (
          <div className="map-tooltip" style={{ left: tip.x + 14, top: tip.y + 14 }}>
            <span className="map-tooltip-name">{tip.name}</span>
            {tip.subject && <span className="map-tooltip-sub">所属：{tip.subject}</span>}
          </div>
        )}
      </div>
    </div>
  );
}

export default MapPage;
