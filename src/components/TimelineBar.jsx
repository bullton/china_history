import React, { useState, useRef, useMemo, useCallback, useEffect } from 'react';

// ======================= Constants =======================
const MIN_YEAR = -3200, MAX_YEAR = 2030;
const TOTAL_YEARS = MAX_YEAR - MIN_YEAR;
const LEFT_MARGIN = 80, RIGHT_MARGIN = 30;

const EVENT_H = 72;
const DYN_HDR_H = 26;
const GLOBAL_EMP_H = 44;
const SUB_HDR_H = 15;
const SCALE_H = 36;
const SECT_GAP = 16;
const BAR_PAD = 4;

function yearToX(year, ppy) { return LEFT_MARGIN + (year - MIN_YEAR) * ppy; }
function yearFromX(px, ppy) { return MIN_YEAR + (px - LEFT_MARGIN) / ppy; }

function parseYearNum(v) { return typeof v === 'number' ? v : (parseInt(v, 10) || 0); }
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
  const segs = []; let cursor = dynStart;
  for (let i = 0; i < n; i++) {
    const { ruler, range } = data[i];
    if (range) {
      const s = Math.max(cursor, range[0]);
      const e = Math.min(dynEnd, Math.max(s + 0.5, range[1]));
      if (s > cursor && segs.length > 0) segs[segs.length - 1].end = s;
      segs.push({ ruler, start: s, end: e, color: dynColor }); cursor = e;
    } else {
      let nk = dynEnd, uc = 1;
      for (let j = i + 1; j < n; j++) { if (data[j].range) { nk = data[j].range[0]; break; } else uc++; }
      const gap = Math.max(1, nk - cursor);
      const end = cursor + gap / uc;
      segs.push({ ruler, start: cursor, end: Math.min(dynEnd, end), color: dynColor, estimated: true });
      cursor = Math.min(dynEnd, end);
    }
  }
  if (segs.length > 0 && segs[segs.length - 1].end < dynEnd) segs[segs.length - 1].end = dynEnd;
  for (let i = segs.length - 1; i > 0; i--) {
    if (segs[i].end - segs[i].start < 0.3) { segs[i - 1].end = segs[i].end; segs.splice(i, 1); }
  }
  return segs;
}

// ─── Row assignment ───
function assignRows(periods) {
  if (periods.length <= 1) return { rowAssign: new Array(periods.length).fill(0), nRows: 1 };
  const result = new Array(periods.length).fill(0);
  const indexed = periods.map((p, i) => ({ start: p.start, end: p.end, idx: i }));
  indexed.sort((a, b) => a.start - b.start);
  const rows = [];
  for (const p of indexed) {
    let placed = false;
    for (let r = 0; r < rows.length; r++) {
      if (rows[r] <= p.start) { rows[r] = p.end; result[p.idx] = r; placed = true; break; }
    }
    if (!placed) { rows.push(p.end); result[p.idx] = rows.length - 1; }
  }
  return { rowAssign: result, nRows: rows.length };
}

function buildAllEvents(sections, ppy) {
  const result = [];
  sections.forEach(s => {
    s.civilizations.forEach(civ => {
      const all = [...(civ.events || [])];
      if (civ.periods) {
        civ.periods.forEach(p => {
          (p.events || []).forEach(e => {
            const key = `${e.year || e.startYear}-${e.title}`;
            if (!all.some(x => `${x.year || x.startYear}-${x.title}` === key)) all.push(e);
          });
        });
      }
      all.forEach(e => {
        const startYear = e.startYear != null ? parseYearNum(e.startYear) : parseYearNum(e.year);
        const endYear = e.endYear != null ? parseYearNum(e.endYear) : null;
        const isRange = endYear != null && endYear > startYear;
        const x = yearToX(startYear, ppy);
        const x2 = isRange ? yearToX(endYear, ppy) : x;
        result.push({
          year: startYear, endYear: endYear,
          yearLabel: startYear < 0 ? `前${Math.abs(startYear)}` : `${startYear}`,
          yearLabel2: endYear ? (endYear < 0 ? `前${Math.abs(endYear)}` : `${endYear}`) : '',
          title: e.title, desc: e.desc || '',
          civId: civ.id, civName: civ.name, color: civ.color,
          x, x2, isRange,
        });
      });
    });
  });
  result.sort((a, b) => a.year - b.year);
  return result;
}

function buildTicks(ppy) {
  const ticks = []; const step = 1000;
  for (let y = Math.ceil(MIN_YEAR / step) * step; y <= MAX_YEAR; y += step) {
    ticks.push({ year: y, label: y < 0 ? `前${Math.abs(y)}` : y === 0 ? '公元' : `${y}`, x: yearToX(y, ppy) });
  }
  // Add some 500-year mid-ticks without labels
  const halfStep = 500;
  for (let y = Math.ceil(MIN_YEAR / halfStep) * halfStep; y <= MAX_YEAR; y += halfStep) {
    if (y % step !== 0) {
      ticks.push({ year: y, label: '', x: yearToX(y, ppy), minor: true });
    }
  }
  ticks.sort((a, b) => a.year - b.year);
  return ticks;
}

// Convert a civilization (with periods) to a segment like a Chinese dynasty
function civToSegment(civ) {
  if (civ.periods && civ.periods.length > 0) {
    // Check if periods have their own rulers, or rulers are at civ level
    const periodsHaveRulers = civ.periods.some(p => (p.rulers && p.rulers.length > 0) || (p.leaders && p.leaders.length > 0));

    if (periodsHaveRulers) {
      // Each period has its own rulers → Chinese-style sub-periods
      const periods = civ.periods.map(p => ({
        label: p.name, start: p.startYear || civ.startYear, end: p.endYear || civ.endYear,
        rulers: [...(p.rulers || []), ...(p.leaders || [])],
      }));
      const { rowAssign, nRows } = assignRows(periods.map(p => ({ start: p.start, end: p.end })));
      const subData = periods.map((p, i) => ({
        ...p, rowIdx: rowAssign[i],
        emperorSegs: buildEmperorSegments(p.rulers || [], p.start, p.end, civ.color),
      }));
      return { id: civ.id, name: civ.name, start: civ.startYear, end: civ.endYear,
        color: civ.color, hasSubs: true, subData, nSubRows: nRows };
    } else {
      // Periods are just era labels; rulers are at civilization level
      const rulers = [...(civ.rulers || []), ...(civ.leaders || [])];
      const { rowAssign, nRows } = assignRows(civ.periods.map(p => ({ start: p.startYear || civ.startYear, end: p.endYear || civ.endYear })));
      const subData = civ.periods.map((p, i) => {
        const pStart = p.startYear || civ.startYear;
        const pEnd = p.endYear || civ.endYear;
        // Filter rulers that fall within this period, distribute evenly if no years
        const periodRulers = rulers.filter(r => {
          const rng = parseYearsRange(r.years);
          if (!rng) return true; // no years → include in all periods
          return rng[0] < pEnd && rng[1] > pStart;
        });
        return {
          label: p.name, start: pStart, end: pEnd, rowIdx: rowAssign[i],
          emperorSegs: buildEmperorSegments(periodRulers.length > 0 ? periodRulers : rulers, pStart, pEnd, civ.color),
        };
      });
      return { id: civ.id, name: civ.name, start: civ.startYear, end: civ.endYear,
        color: civ.color, hasSubs: true, subData, nSubRows: nRows };
    }
  } else {
    const rulers = [...(civ.rulers || []), ...(civ.leaders || [])];
    const emperorSegs = buildEmperorSegments(rulers, civ.startYear, civ.endYear, civ.color);
    return { id: civ.id, name: civ.name, start: civ.startYear, end: civ.endYear,
      color: civ.color, hasSubs: false, emperorSegs, nSubRows: 1 };
  }
}

// Process a section: convert civilizations → segs → assign rows
function processSection(section) {
  const segs = section.civilizations.map(civ => civToSegment(civ));
  const { rowAssign, nRows } = assignRows(segs.map(s => ({ start: s.start, end: s.end })));
  const rows = [];
  segs.forEach((seg, idx) => {
    const r = rowAssign[idx];
    while (rows.length <= r) rows.push([]);
    rows[r].push(seg);
  });
  return { rows, nRows };
}

// ======================= Component =======================

function TimelineBar({ sections, onSelect, selectedId, onSectionsChange }) {
  const [pxPerYear, setPxPerYear] = useState(3.5);
  const [hoveredEv, setHoveredEv] = useState(null);
  const [tooltip, setTooltip] = useState({ show: false, x: 0, y: 0, data: null, type: '' });
  const scrollRef = useRef(null);
  const prevPxRef = useRef(pxPerYear);
  const zoomInfoRef = useRef(null);

  const { processedSections, positionedEvents, ticks, totalH } = useMemo(() => {
    const ppy = pxPerYear;
    const ticks = buildTicks(ppy);

    // Process each section
    const ps = sections.map(s => ({
      ...s,
      ...processSection(s),
    }));

    // All sections share the same emperor area height = max of all max subs
    const maxSubAll = Math.max(...ps.map(s =>
      Math.max(...(s.rows.map(row => Math.max(...row.map(seg => seg.nSubRows)))))
    ), 1);
    const rowContentH = GLOBAL_EMP_H * maxSubAll;
    const rowFullH = DYN_HDR_H + rowContentH;

    ps.forEach(s => {
      s.rowFullH = rowFullH;
      s.rowContentH = rowContentH;
    });

    // Calculate layout
    let yCursor = 0;
    const sectionLayouts = ps.map(s => {
      const headerH = 22;
      const bodyH = s.nRows * rowFullH;
      const sectH = headerH + bodyH;
      const y = yCursor;
      yCursor += sectH + SECT_GAP;
      return { ...s, y, headerH, bodyH, sectH };
    });

    const events = buildAllEvents(sections, ppy);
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

    const totalH = EVENT_H + BAR_PAD + yCursor + SCALE_H + 20;
    return { processedSections: sectionLayouts, positionedEvents: positioned, ticks, totalH };
  }, [sections, pxPerYear]);

  const svgW = LEFT_MARGIN + TOTAL_YEARS * pxPerYear + RIGHT_MARGIN;
  const BAR_START_Y = EVENT_H + BAR_PAD;

  const showTip = useCallback((type, data, e) => {
    setTooltip({ show: true, x: e.pageX, y: e.pageY - 10, data, type });
  }, []);
  const hideTip = useCallback(() => setTooltip(s => ({ ...s, show: false })), []);

  const doZoom = useCallback((newPpy, source) => {
    zoomInfoRef.current = source; setPxPerYear(newPpy);
  }, []);

  useEffect(() => {
    const el = scrollRef.current; if (!el) return;
    const oldPpy = prevPxRef.current; if (oldPpy === pxPerYear) return;
    prevPxRef.current = pxPerYear;
    const info = zoomInfoRef.current; if (!info) return;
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
    const el = scrollRef.current; if (!el) return;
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
              ev.isRange ? (
                // Range event: horizontal bar
                <g key={i} className={`ev-g ${hoveredEv === i ? 'hv' : ''}`}
                  onMouseEnter={(e) => { setHoveredEv(i); showTip('event', ev, e); }}
                  onMouseLeave={() => { setHoveredEv(null); hideTip(); }}
                  onClick={() => onSelect && onSelect(ev.civId, 'world')}
                  style={{ cursor: 'pointer' }}>
                  <line x1={ev.x} y1={ev.evRow + 10} x2={ev.x} y2={EVENT_H - 4}
                    stroke={ev.color} strokeWidth="1" strokeOpacity="0.2" strokeDasharray="3 2" />
                  <line x1={ev.x2} y1={ev.evRow + 10} x2={ev.x2} y2={EVENT_H - 4}
                    stroke={ev.color} strokeWidth="1" strokeOpacity="0.2" strokeDasharray="3 2" />
                  <line x1={ev.x} y1={ev.evRow + 4} x2={ev.x2} y2={ev.evRow + 4}
                    stroke={ev.color} strokeWidth="3" strokeOpacity="0.5" rx="2" />
                  <rect x={ev.x} y={ev.evRow + 1} width={ev.x2 - ev.x} height="6"
                    fill={ev.color} fillOpacity="0.2" rx="2" />
                  <circle cx={ev.x} cy={ev.evRow + 4} r="4"
                    fill={ev.color} stroke="var(--bg-secondary)" strokeWidth="2" className="ev-dot" />
                  <circle cx={ev.x2} cy={ev.evRow + 4} r="3"
                    fill={ev.color} stroke="var(--bg-secondary)" strokeWidth="1.5" />
                </g>
              ) : (
                // Single event: dot
                <g key={i} className={`ev-g ${hoveredEv === i ? 'hv' : ''}`}
                  onMouseEnter={(e) => { setHoveredEv(i); showTip('event', ev, e); }}
                  onMouseLeave={() => { setHoveredEv(null); hideTip(); }}
                  onClick={() => onSelect && onSelect(ev.civId, 'world')}
                  style={{ cursor: 'pointer' }}>
                  {ev.evRow < EVENT_H - 16 && (
                    <line x1={ev.x} y1={ev.evRow + 10} x2={ev.x} y2={EVENT_H - 4}
                      stroke={ev.color} strokeWidth="1" strokeOpacity="0.25" strokeDasharray="3 2" />
                  )}
                  <circle cx={ev.x} cy={ev.evRow + 10} r="5"
                    fill={ev.color} stroke="var(--bg-secondary)" strokeWidth="2.5" className="ev-dot" />
                </g>
              )
            ))}
          </g>

          {/* ── SECTIONS ── */}
          {processedSections.map((sect) => (
            <g key={sect.id}>
              {/* Section background */}
              <rect x={LEFT_MARGIN - 2} y={BAR_START_Y + sect.y}
                width={svgW - LEFT_MARGIN - RIGHT_MARGIN + 4} height={sect.sectH}
                fill="var(--bg-secondary)" stroke="var(--border-color)" strokeWidth="0.5" rx="4" opacity="0.4" />

              {/* Section header label */}
              <rect x={LEFT_MARGIN} y={BAR_START_Y + sect.y}
                width={svgW - LEFT_MARGIN - RIGHT_MARGIN} height={sect.headerH}
                fill={sect.color} fillOpacity="0.12" rx="2" />
              <text x={LEFT_MARGIN + 8} y={BAR_START_Y + sect.y + sect.headerH / 2 + 1}
                fill={sect.color} fontSize="13" fontWeight="600"
                fontFamily="var(--font-sans)" dominantBaseline="central">
                {sect.name}
              </text>

              {/* Global rows within section */}
              {sect.rows.map((row, ri) => {
                const rowY = BAR_START_Y + sect.y + sect.headerH + ri * sect.rowFullH;
                const rowH = sect.rowFullH;
                const empAreaH = sect.rowContentH;

                return (
                  <g key={ri}>
                    {row.map((seg, si) => {
                      const xS = yearToX(seg.start, pxPerYear);
                      const xE = yearToX(seg.end, pxPerYear);
                      const segW = Math.max(6, xE - xS);
                      const isSel = selectedId === seg.id;
                      const nSub = seg.nSubRows;
                      const subRowH = seg.hasSubs ? empAreaH / nSub : empAreaH;

                      return (
                        <g key={seg.id} className={`dseg ${isSel ? 'sel' : ''}`}
                          onClick={() => onSelect && onSelect(seg.id, 'world')}
                          style={{ cursor: 'pointer' }}>

                          {/* Dynasty header bar */}
                          <rect x={xS} y={rowY} width={segW} height={DYN_HDR_H}
                            fill={seg.color} fillOpacity={isSel ? 0.88 : 0.6}
                            stroke={isSel ? 'var(--accent-gold)' : 'none'}
                            strokeWidth={isSel ? 1.5 : 0} rx="2" className="dyn-hdr" />
                          {segW > 50 && (
                            <text x={xS + 6} y={rowY + DYN_HDR_H / 2 + 1}
                              fill="rgba(255,255,255,0.93)" fontSize="12" fontWeight="600"
                              fontFamily="var(--font-sans)" dominantBaseline="central">{seg.name}</text>
                          )}
                          {(isSel || segW > 100) && (
                            <text x={xS + segW - 4} y={rowY + DYN_HDR_H / 2 + 1}
                              textAnchor="end" fill="rgba(255,255,255,0.5)" fontSize="9"
                              fontFamily="var(--font-sans)" dominantBaseline="central">
                              {fmtY(seg.start)}–{fmtY(seg.end)}</text>
                          )}

                          {/* Content */}
                          {seg.hasSubs ? (
                            (() => {
                              const srRows = [];
                              for (const sd of seg.subData) {
                                while (srRows.length <= sd.rowIdx) srRows.push([]);
                                srRows[sd.rowIdx].push(sd);
                              }
                              return srRows.map((items, sri) => items.map(sr => {
                                const srx = Math.max(xS, yearToX(sr.start, pxPerYear));
                                const sre = Math.min(xE, yearToX(sr.end, pxPerYear));
                                const srw = Math.max(4, sre - srx);
                                const sy = rowY + DYN_HDR_H + sri * subRowH;
                                const rulerH = subRowH - SUB_HDR_H - 1;
                                return (
                                  <g key={sr.label}>
                                    <rect x={srx} y={sy} width={srw} height={subRowH}
                                      fill={seg.color} fillOpacity="0.06" rx="2" stroke={seg.color} strokeWidth="0.2" />
                                    <text x={srx + 3} y={sy + SUB_HDR_H / 2 + 1}
                                      fill={seg.color} fontSize="9" fontWeight="600"
                                      fontFamily="var(--font-sans)" dominantBaseline="central">{sr.label}</text>
                                    {sr.emperorSegs.map((emp, ei) => {
                                      const ex = yearToX(emp.start, pxPerYear);
                                      const ew = Math.max(2, yearToX(emp.end, pxPerYear) - ex);
                                      if (ew < 2) return null;
                                      const ey = sy + SUB_HDR_H + 1;
                                      const alpha = 0.2 + (ei % 2) * 0.1;
                                      return (
                                        <g key={ei} className="emp-s"
                                          onMouseEnter={(e) => { showTip('ruler', { ruler: emp.ruler, civ: `${seg.name} · ${sr.label}`, color: seg.color }, e); }}
                                          onMouseLeave={hideTip}
                                          onClick={(e) => { e.stopPropagation(); onSelect && onSelect(seg.id, 'world'); }}
                                          style={{ cursor: 'pointer' }}>
                                          <rect x={ex} y={ey} width={ew} height={rulerH}
                                            fill={seg.color} fillOpacity={alpha} stroke={seg.color} strokeWidth="0.2" rx="1" />
                                          {ew > 30 && (
                                            <text x={ex + 2} y={ey + rulerH / 2 + 1}
                                              fill="var(--text-primary)" fontSize="8"
                                              fontFamily="var(--font-sans)" dominantBaseline="central">
                                              {ew > 45 ? emp.ruler.name : (emp.ruler.name.length > 5 ? emp.ruler.name.slice(0, 3) + '…' : emp.ruler.name)}
                                            </text>
                                          )}
                                        </g>
                                      );
                                    })}
                                  </g>
                                );
                              }));
                            })()
                          ) : (
                            seg.emperorSegs.map((emp, ei) => {
                              const ex = yearToX(emp.start, pxPerYear);
                              const ew = Math.max(2, yearToX(emp.end, pxPerYear) - ex);
                              if (ew < 1) return null;
                              const ey = rowY + DYN_HDR_H;
                              const alpha = 0.15 + (ei % 2) * 0.08;
                              return (
                                <g key={ei} className="emp-s"
                                  onMouseEnter={(e) => { showTip('ruler', { ruler: emp.ruler, civ: seg.name, color: seg.color }, e); }}
                                  onMouseLeave={hideTip}
                                  onClick={(e) => { e.stopPropagation(); onSelect && onSelect(seg.id, 'world'); }}
                                  style={{ cursor: 'pointer' }}>
                                  <rect x={ex} y={ey} width={ew} height={empAreaH}
                                    fill={seg.color} fillOpacity={alpha} stroke={seg.color} strokeWidth="0.2" rx="1" />
                                  {ew > 28 && (
                                    <text x={ex + 3} y={ey + empAreaH * 0.4 + 1}
                                      fill="var(--text-primary)" fontSize="10" fontWeight="600"
                                      fontFamily="var(--font-sans)" dominantBaseline="central">
                                      {ew > 55 ? emp.ruler.name : (emp.ruler.name.length > 5 ? emp.ruler.name.slice(0, 4) + '…' : emp.ruler.name)}
                                    </text>
                                  )}
                                  {ew > 45 && (
                                    <text x={ex + 3} y={ey + empAreaH * 0.68 + 1}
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
                  </g>
                );
              })}
            </g>
          ))}

          {/* ── YEAR SCALE ── */}
          <g className="yr-scale">
            <line x1={LEFT_MARGIN} y1={BAR_START_Y + totalH - SCALE_H - 14}
              x2={svgW - RIGHT_MARGIN} y2={BAR_START_Y + totalH - SCALE_H - 14}
              stroke="var(--border-color)" strokeWidth="1" />
            {ticks.map((tick, i) => (
              <g key={i}>
                <line x1={tick.x} y1={BAR_START_Y + totalH - SCALE_H - (tick.minor ? 14 : 18)}
                  x2={tick.x} y2={BAR_START_Y + totalH - SCALE_H - 10}
                  stroke="var(--text-muted)" strokeWidth={tick.minor ? "0.5" : "1"} />
                {!tick.minor && (
                  <text x={tick.x} y={BAR_START_Y + totalH - SCALE_H}
                    textAnchor="middle" fill="var(--text-muted)" fontSize="10"
                    fontFamily="var(--font-sans)">{tick.label}</text>
                )}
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
              <div className="tl-tip-sub">{tooltip.data.civ} · {tooltip.data.ruler.years || tooltip.data.ruler.reign || ''}</div>
              {tooltip.data.ruler.intro && <div className="tl-tip-desc">{tooltip.data.ruler.intro}</div>}
            </>
          )}
          {tooltip.type === 'event' && (
            <>
              <div className="tl-tip-title" style={{ color: tooltip.data.color }}>{tooltip.data.title}</div>
              <div className="tl-tip-sub">{tooltip.data.isRange
                ? `${tooltip.data.yearLabel}–${tooltip.data.yearLabel2}` : tooltip.data.yearLabel} · {tooltip.data.civName}</div>
              {tooltip.data.desc && <div className="tl-tip-desc">{tooltip.data.desc}</div>}
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default TimelineBar;
