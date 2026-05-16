import React, { useState, useRef, useMemo, useCallback, useEffect } from 'react';

// ======================= Constants =======================
const MIN_YEAR = -2100, MAX_YEAR = 2030;
const TOTAL_YEARS = MAX_YEAR - MIN_YEAR;
const LEFT_MARGIN = 64, RIGHT_MARGIN = 30;

const EVENT_H = 72;
const DYN_HDR_H = 28;      // per-row dynasty header
const GLOBAL_EMP_H = 48;   // emperor content area per global row
const SCALE_H = 36;
const BAR_PAD = 4;
const SUB_HDR_H = 16;      // sub-period name header

function yearToX(year, ppy) { return LEFT_MARGIN + (year - MIN_YEAR) * ppy; }
function yearFromX(px, ppy) { return MIN_YEAR + (px - LEFT_MARGIN) / ppy; }

function parseYearNum(v) {
  if (typeof v === 'number') return v;
  if (typeof v === 'string') return parseInt(v, 10) || 0;
  return 0;
}
function parseYearsRange(s) {
  if (!s) return null;
  const nums = s.match(/-?\d+/g);
  if (!nums || nums.length < 2) return null;
  return [parseInt(nums[0], 10), parseInt(nums[nums.length - 1], 10)];
}
function getRulerRange(r) {
  if (r.years) { const x = parseYearsRange(r.years); if (x) return x; }
  return null;
}
function fmtY(y) { return y < 0 ? `前${Math.abs(y)}` : `${y}`; }

function getDynastyOrder() { return [
  'xia','shang','western-zhou','eastern-zhou','qin','han',
  'three-kingdoms','jin','southern-northern','sui','tang',
  'five-dynasties','liao','northern-song','jin-dynasty','southern-song',
  'yuan','ming','qing','republic','prc',
]; }

// ─── Emperor segments: absolutely NO gaps ───
function buildEmperorSegments(rulers, dynStart, dynEnd, dynColor) {
  const n = rulers.length;
  if (n === 0) return [{ ruler: { name: '—' }, start: dynStart, end: dynEnd, color: dynColor }];
  const data = rulers.map(r => ({ ruler: r, range: getRulerRange(r) }));
  const hasAny = data.some(d => d.range);
  if (!hasAny) {
    const span = Math.max(1, dynEnd - dynStart);
    const step = span / n;
    return data.map((d, i) => ({
      ruler: d.ruler, start: dynStart + i * step,
      end: i === n - 1 ? dynEnd : dynStart + (i + 1) * step, color: dynColor,
    }));
  }
  const segments = [];
  let cursor = dynStart;
  for (let i = 0; i < n; i++) {
    const { ruler, range } = data[i];
    if (range) {
      const s = Math.max(cursor, range[0]);
      const e = Math.min(dynEnd, Math.max(s + 0.5, range[1]));
      if (s > cursor && segments.length > 0) segments[segments.length - 1].end = s;
      segments.push({ ruler, start: s, end: e, color: dynColor });
      cursor = e;
    } else {
      let nextKnown = dynEnd, unknownCount = 1;
      for (let j = i + 1; j < n; j++) {
        if (data[j].range) { nextKnown = data[j].range[0]; break; }
        else unknownCount++;
      }
      const gap = Math.max(1, nextKnown - cursor);
      const end = cursor + gap / unknownCount;
      segments.push({ ruler, start: cursor, end: Math.min(dynEnd, end), color: dynColor, estimated: true });
      cursor = Math.min(dynEnd, end);
    }
  }
  if (segments.length > 0 && segments[segments.length - 1].end < dynEnd)
    segments[segments.length - 1].end = dynEnd;
  for (let i = segments.length - 1; i > 0; i--) {
    if (segments[i].end - segments[i].start < 0.3) {
      segments[i - 1].end = segments[i].end;
      segments.splice(i, 1);
    }
  }
  return segments;
}

// ─── Row assignment: overlapping periods → separate rows ───
function assignRows(periods) {
  const n = periods.length;
  if (n <= 1) return new Array(n).fill(0);
  const result = new Array(n).fill(0);
  const indexed = periods.map((p, i) => ({ start: p.start, end: p.end, idx: i }));
  indexed.sort((a, b) => a.start - b.start);
  const rows = [];
  for (const p of indexed) {
    let placed = false;
    for (let r = 0; r < rows.length; r++) {
      if (rows[r] <= p.start) {
        rows[r] = p.end; result[p.idx] = r; placed = true; break;
      }
    }
    if (!placed) { rows.push(p.end); result[p.idx] = rows.length - 1; }
  }
  return { rowAssign: result, nRows: rows.length };
}

function buildAllEvents(data, ppy) {
  const result = [];
  data.forEach(dyn => {
    const all = [...(dyn.events || [])];
    if (dyn.subPeriods) {
      dyn.subPeriods.forEach(sp => {
        (sp.events || []).forEach(e => {
          const key = `${e.year}-${e.title}`;
          if (!all.some(x => `${x.year}-${x.title}` === key)) all.push(e);
        });
      });
    }
    all.forEach(e => {
      const yr = parseYearNum(e.year);
      result.push({
        year: yr, yearLabel: yr < 0 ? `前${Math.abs(yr)}` : `${yr}`,
        title: e.title, desc: e.desc || '',
        dynId: dyn.id, dynasty: dyn.name, color: dyn.color,
        x: yearToX(yr, ppy),
      });
    });
  });
  result.sort((a, b) => a.year - b.year);
  return result;
}

function buildTicks(ppy) {
  const ticks = [];
  const step = 500;
  for (let y = Math.ceil(MIN_YEAR / step) * step; y <= MAX_YEAR; y += step) {
    ticks.push({ year: y, label: y < 0 ? `前${Math.abs(y)}` : y === 0 ? '公元' : `${y}`, x: yearToX(y, ppy) });
  }
  return ticks;
}

// ======================= Component =======================

function TimelineBar({ historyData, selectedId, onSelect }) {
  const [pxPerYear, setPxPerYear] = useState(3.5);
  const [hoveredEv, setHoveredEv] = useState(null);
  const [tooltip, setTooltip] = useState({ show: false, x: 0, y: 0, data: null, type: '' });
  const scrollRef = useRef(null);
  const prevPxRef = useRef(pxPerYear);
  const zoomInfoRef = useRef(null);

  const dynasties = useMemo(() => {
    const order = getDynastyOrder();
    return order.map(id => historyData.find(d => d.id === id)).filter(Boolean);
  }, [historyData]);

  const layout = useMemo(() => {
    const ppy = pxPerYear;
    const ticks = buildTicks(ppy);
    const events = buildAllEvents(historyData, ppy);

    // Event staggering
    const evRows = [0, 16, 32, 48];
    const positioned = [];
    for (const ev of events) {
      let row = 0;
      for (let r = 0; r < evRows.length; r++) {
        const conflict = positioned.some(p => p.evRow === evRows[r] && Math.abs(p.x - ev.x) < 14);
        if (!conflict) { row = r; break; }
      }
      positioned.push({ ...ev, evRow: evRows[row] });
    }

    // Build all dynasty segments with ruler data
    const allSegs = dynasties.map(dyn => {
      const subPeriods = dyn.subPeriods || null;
      if (subPeriods) {
        const periods = subPeriods.map(sp => ({
          label: sp.name, start: sp.startYear || dyn.startYear, end: sp.endYear || dyn.endYear,
          rulers: [...(sp.rulers || []), ...(sp.leaders || [])],
        }));
        const { rowAssign, nRows } = assignRows(periods.map(p => ({ start: p.start, end: p.end })));
        const subData = periods.map((p, i) => ({
          ...p, rowIdx: rowAssign[i],
          emperorSegs: buildEmperorSegments(p.rulers, p.start, p.end, dyn.color),
        }));
        return { id: dyn.id, name: dyn.name, start: dyn.startYear, end: dyn.endYear,
          color: dyn.color, hasSubs: true, subData, nSubRows: nRows };
      } else {
        const rulers = [...(dyn.rulers || []), ...(dyn.leaders || [])];
        const emperorSegs = buildEmperorSegments(rulers, dyn.startYear, dyn.endYear, dyn.color);
        return { id: dyn.id, name: dyn.name, start: dyn.startYear, end: dyn.endYear,
          color: dyn.color, hasSubs: false, emperorSegs, nSubRows: 1 };
      }
    });

    // Assign global rows based on dynastic overlap
    const { rowAssign: globalRowAssign, nRows: nGlobalRows } =
      assignRows(allSegs.map(s => ({ start: s.start, end: s.end })));

    // Group segments by global row
    const globalRows = [];
    allSegs.forEach((seg, idx) => {
      const r = globalRowAssign[idx];
      while (globalRows.length <= r) globalRows.push([]);
      globalRows[r].push({ ...seg, globalRowIdx: r });
    });

    // All global rows share equal height
    const maxSubAll = Math.max(...globalRows.map(row =>
      Math.max(...row.map(s => s.nSubRows))
    ));
    const rowContentH = Math.max(GLOBAL_EMP_H, maxSubAll * GLOBAL_EMP_H);
    const rowFullH = DYN_HDR_H + rowContentH;
    const rowHeights = globalRows.map(() => rowFullH);
    const BAR_H = rowFullH * globalRows.length;
    const totalH = EVENT_H + BAR_PAD + BAR_H + SCALE_H + 20;

    return { globalRows, rowHeights, positionedEvents: positioned, ticks, BAR_H, totalH };
  }, [dynasties, pxPerYear, historyData]);

  const { globalRows, rowHeights, positionedEvents, ticks, BAR_H, totalH } = layout;
  const svgW = LEFT_MARGIN + TOTAL_YEARS * pxPerYear + RIGHT_MARGIN;

  const showTip = useCallback((type, data, e) => {
    setTooltip({ show: true, x: e.pageX, y: e.pageY - 10, data, type });
  }, []);
  const hideTip = useCallback(() => setTooltip(s => ({ ...s, show: false })), []);

  // ─── Zoom ───
  const doZoom = useCallback((newPpy, source) => {
    zoomInfoRef.current = source;
    setPxPerYear(newPpy);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const oldPpy = prevPxRef.current;
    if (oldPpy === pxPerYear) return;
    prevPxRef.current = pxPerYear;
    const info = zoomInfoRef.current;
    if (!info) return;
    zoomInfoRef.current = null;
    const viewW = el.clientWidth;
    const focusInView = (info.type === 'mouse' && info.focusX != null) ? info.focusX : viewW / 2;
    const focusYear = yearFromX(el.scrollLeft + focusInView, oldPpy);
    el.scrollLeft = Math.max(0, yearToX(focusYear, pxPerYear) - focusInView);
  }, [pxPerYear]);

  const handleWheel = useCallback((e) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      const rect = scrollRef.current?.getBoundingClientRect();
      const mouseX = (e.clientX - (rect?.left || 0)) + (scrollRef.current?.scrollLeft || 0);
      doZoom(Math.max(1, Math.min(40, pxPerYear + (e.deltaY > 0 ? -0.5 : 0.5))), { type: 'mouse', focusX: mouseX });
    }
  }, [pxPerYear, doZoom]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, [handleWheel]);

  // ======================= Render =======================
  return (
    <div className="tl-wrapper">
      <div className="zoom-controls">
        <button className="zoom-btn" onClick={() => doZoom(Math.min(40, pxPerYear + 1), { type: 'button' })}>+</button>
        <span className="zoom-level">{pxPerYear.toFixed(1)}x</span>
        <button className="zoom-btn" onClick={() => doZoom(Math.max(1, pxPerYear - 1), { type: 'button' })}>−</button>
        <button className="zoom-btn zoom-reset" onClick={() => doZoom(3.5, { type: 'button' })}>↺</button>
        <span className="zoom-hint">Ctrl+滚轮缩放</span>
      </div>

      <div className="tl-scroll" ref={scrollRef}>
        <svg width={svgW} height={totalH} viewBox={`0 0 ${svgW} ${totalH}`} className="tl-svg">
          {/* ── EVENTS ── */}
          <g className="ev-layer">
            {positionedEvents.map((ev, i) => (
              <g key={i} className={`ev-g ${hoveredEv === i ? 'hv' : ''}`}
                onMouseEnter={(e) => { setHoveredEv(i); showTip('event', ev, e); }}
                onMouseLeave={() => { setHoveredEv(null); hideTip(); }}
                onClick={() => onSelect(ev.dynId)} style={{ cursor: 'pointer' }}>
                {ev.evRow < EVENT_H - 16 && (
                  <line x1={ev.x} y1={ev.evRow + 10} x2={ev.x} y2={EVENT_H - 4}
                    stroke={ev.color} strokeWidth="1" strokeOpacity="0.25" strokeDasharray="3 2" />
                )}
                <circle cx={ev.x} cy={ev.evRow + 10} r="5"
                  fill={ev.color} stroke="var(--bg-secondary)" strokeWidth="2.5" className="ev-dot" />
              </g>
            ))}
          </g>

          {/* ── GLOBAL ROWS ── */}
          {globalRows.map((row, ri) => {
            // Compute row Y offset
            let rowY = EVENT_H + BAR_PAD;
            for (let i = 0; i < ri; i++) rowY += rowHeights[i];
            const rowH = rowHeights[ri];
            const empAreaH = rowH - DYN_HDR_H;
            const segHeadH = DYN_HDR_H;

            return (
              <g key={ri}>
                {/* Row background */}
                <rect x={LEFT_MARGIN} y={rowY} width={svgW - LEFT_MARGIN - RIGHT_MARGIN}
                  height={rowH} fill="var(--bg-card)" stroke="var(--border-color)" strokeWidth="0.3" rx="3" />

                {row.map((seg, si) => {
                  const xS = yearToX(seg.start, pxPerYear);
                  const xE = yearToX(seg.end, pxPerYear);
                  const segW = Math.max(6, xE - xS);
                  const isSel = selectedId === seg.id;
                  const nSub = seg.nSubRows;
                  const subRowH = seg.hasSubs ? empAreaH / nSub : empAreaH;

                  return (
                    <g key={seg.id} className={`dseg ${isSel ? 'sel' : ''}`}
                      onClick={() => onSelect(seg.id)} style={{ cursor: 'pointer' }}>

                      {/* Dynasty header bar */}
                      <rect x={xS} y={rowY} width={segW} height={segHeadH}
                        fill={seg.color} fillOpacity={isSel ? 0.88 : 0.6}
                        stroke={isSel ? 'var(--accent-gold)' : 'none'}
                        strokeWidth={isSel ? 1.5 : 0} rx="2" className="dyn-hdr" />
                      {segW > 50 && (
                        <text x={xS + 8} y={rowY + segHeadH / 2 + 1}
                          fill="rgba(255,255,255,0.93)" fontSize="13" fontWeight="600"
                          fontFamily="var(--font-sans)" dominantBaseline="central">{seg.name}</text>
                      )}
                      {(isSel || segW > 120) && (
                        <text x={xS + segW - 6} y={rowY + segHeadH / 2 + 1}
                          textAnchor="end" fill="rgba(255,255,255,0.5)" fontSize="10"
                          fontFamily="var(--font-sans)" dominantBaseline="central">
                          {fmtY(seg.start)}–{fmtY(seg.end)}</text>
                      )}

                      {/* Content: sub-periods or direct emperors */}
                      {seg.hasSubs ? (
                        (() => {
                          const rowsBySubRow = [];
                          for (const sd of seg.subData) {
                            while (rowsBySubRow.length <= sd.rowIdx) rowsBySubRow.push([]);
                            rowsBySubRow[sd.rowIdx].push(sd);
                          }
                          return rowsBySubRow.map((items, sri) => (
                            items.map(sr => {
                              const srx = Math.max(xS, yearToX(sr.start, pxPerYear));
                              const sre = Math.min(xE, yearToX(sr.end, pxPerYear));
                              const srw = Math.max(4, sre - srx);
                              const sy = rowY + segHeadH + sri * subRowH;
                              const rulerH = subRowH - SUB_HDR_H - 2;
                              return (
                                <g key={sr.label}>
                                  <rect x={srx} y={sy} width={srw} height={subRowH}
                                    fill={seg.color} fillOpacity="0.06" rx="3" stroke={seg.color} strokeWidth="0.3" />
                                  <text x={srx + 4} y={sy + SUB_HDR_H / 2 + 1}
                                    fill={seg.color} fontSize="10" fontWeight="600"
                                    fontFamily="var(--font-sans)" dominantBaseline="central">{sr.label}</text>
                                  <text x={srx + srw - 4} y={sy + SUB_HDR_H / 2 + 1}
                                    textAnchor="end" fill="var(--text-muted)" fontSize="8"
                                    fontFamily="var(--font-sans)" dominantBaseline="central">{fmtY(sr.start)}–{fmtY(sr.end)}</text>
                                  {sr.emperorSegs.map((emp, ei) => {
                                    const ex = yearToX(emp.start, pxPerYear);
                                    const ew = Math.max(2, yearToX(emp.end, pxPerYear) - ex);
                                    if (ew < 2) return null;
                                    const ey = sy + SUB_HDR_H + 1;
                                    const alpha = 0.2 + (ei % 2) * 0.1;
                                    return (
                                      <g key={ei} className="emp-s"
                                        onMouseEnter={(e) => { showTip('ruler', { ruler: emp.ruler, dynasty: `${seg.name} · ${sr.label}`, color: seg.color }, e); }}
                                        onMouseLeave={hideTip}
                                        onClick={(e) => { e.stopPropagation(); onSelect(seg.id); }}
                                        style={{ cursor: 'pointer' }}>
                                        <rect x={ex} y={ey} width={ew} height={rulerH}
                                          fill={seg.color} fillOpacity={alpha} stroke={seg.color} strokeWidth="0.2" rx="1" />
                                        {ew > 30 && (
                                          <text x={ex + 3} y={ey + rulerH / 2 + 1}
                                            fill="var(--text-primary)" fontSize="9"
                                            fontFamily="var(--font-sans)" dominantBaseline="central">
                                            {ew > 50 ? emp.ruler.name : (emp.ruler.name.length > 5 ? emp.ruler.name.slice(0, 3) + '…' : emp.ruler.name)}
                                          </text>
                                        )}
                                      </g>
                                    );
                                  })}
                                </g>
                              );
                            })
                          ));
                        })()
                      ) : (
                        seg.emperorSegs.map((emp, ei) => {
                          const ex = yearToX(emp.start, pxPerYear);
                          const ew = Math.max(2, yearToX(emp.end, pxPerYear) - ex);
                          if (ew < 1) return null;
                          const ey = rowY + segHeadH;
                          const alpha = 0.15 + (ei % 2) * 0.08;
                          return (
                            <g key={ei} className="emp-s"
                              onMouseEnter={(e) => { showTip('ruler', { ruler: emp.ruler, dynasty: seg.name, color: seg.color }, e); }}
                              onMouseLeave={hideTip}
                              onClick={(e) => { e.stopPropagation(); onSelect(seg.id); }}
                              style={{ cursor: 'pointer' }}>
                              <rect x={ex} y={ey} width={ew} height={empAreaH}
                                fill={seg.color} fillOpacity={alpha} stroke={seg.color} strokeWidth="0.2" rx="1" />
                              {ew > 30 && (
                                <text x={ex + 4} y={ey + empAreaH * 0.38 + 1}
                                  fill="var(--text-primary)" fontSize="10" fontWeight="600"
                                  fontFamily="var(--font-sans)" dominantBaseline="central">
                                  {ew > 60 ? emp.ruler.name : (emp.ruler.name.length > 5 ? emp.ruler.name.slice(0, 4) + '…' : emp.ruler.name)}
                                </text>
                              )}
                              {ew > 50 && (
                                <text x={ex + 4} y={ey + empAreaH * 0.65 + 1}
                                  fill="var(--text-muted)" fontSize="8"
                                  fontFamily="var(--font-sans)" dominantBaseline="central">
                                  {emp.ruler.years || emp.ruler.reign || ''}
                                </text>
                              )}
                              {ei > 0 && (
                                <line x1={ex} y1={ey + 2} x2={ex} y2={ey + empAreaH - 2}
                                  stroke="var(--border-color)" strokeWidth="0.3" />
                              )}
                            </g>
                          );
                        })
                      )}

                      {si > 0 && (
                        <line x1={xS} y1={rowY} x2={xS} y2={rowY + rowH}
                          stroke="var(--border-color)" strokeWidth="0.5" />
                      )}
                    </g>
                  );
                })}

                {/* Row label */}
                <text x={LEFT_MARGIN - 6} y={rowY + rowH / 2 + 1}
                  textAnchor="end" fill="var(--text-muted)" fontSize="9"
                  fontFamily="var(--font-sans)" dominantBaseline="central">
                  {ri === 0 ? '朝代/皇帝' : ''}
                </text>
              </g>
            );
          })}

          {/* ── YEAR SCALE ── */}
          <g className="yr-scale">
            <line x1={LEFT_MARGIN} y1={BAR_PAD + EVENT_H + BAR_H + 10}
              x2={svgW - RIGHT_MARGIN} y2={BAR_PAD + EVENT_H + BAR_H + 10}
              stroke="var(--border-color)" strokeWidth="1" />
            {ticks.map((tick, i) => (
              <g key={i}>
                <line x1={tick.x} y1={BAR_PAD + EVENT_H + BAR_H + 6}
                  x2={tick.x} y2={BAR_PAD + EVENT_H + BAR_H + 14}
                  stroke="var(--text-muted)" strokeWidth="1" />
                <text x={tick.x} y={BAR_PAD + EVENT_H + BAR_H + 26}
                  textAnchor="middle" fill="var(--text-muted)" fontSize="10"
                  fontFamily="var(--font-sans)">{tick.label}</text>
              </g>
            ))}
          </g>

          <text x="4" y={EVENT_H / 2} fill="var(--text-muted)" fontSize="10"
            fontFamily="var(--font-sans)" dominantBaseline="central">事件</text>
        </svg>
      </div>

      {tooltip.show && tooltip.data && (
        <div className="tl-tip" style={{ left: tooltip.x + 'px', top: tooltip.y + 'px' }}>
          {tooltip.type === 'ruler' && (
            <>
              <div className="tl-tip-title" style={{ color: tooltip.data.color }}>{tooltip.data.ruler.name}</div>
              <div className="tl-tip-sub">{tooltip.data.dynasty} · {tooltip.data.ruler.years || tooltip.data.ruler.reign || ''}</div>
              {tooltip.data.ruler.intro && <div className="tl-tip-desc">{tooltip.data.ruler.intro}</div>}
            </>
          )}
          {tooltip.type === 'event' && (
            <>
              <div className="tl-tip-title" style={{ color: tooltip.data.color }}>{tooltip.data.title}</div>
              <div className="tl-tip-sub">{tooltip.data.yearLabel} · {tooltip.data.dynasty}</div>
              {tooltip.data.desc && <div className="tl-tip-desc">{tooltip.data.desc}</div>}
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default TimelineBar;
