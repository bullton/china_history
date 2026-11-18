import React, { useState, useMemo } from 'react';
import chinaHistoryData from './data/chinaHistoryData';
import worldHistoryData from './data/worldHistoryData';
import TimelineBar from './components/TimelineBar';
import DynastyDetail from './components/DynastyDetail';
import './App.css';

// Find a civilization in world data by id
function findCiv(regions, id) {
  for (const reg of regions) {
    for (const civ of reg.civilizations) {
      if (civ.id === id) return civ;
    }
  }
  return null;
}

function findAllLeaders(dynastyId) {
  const dyn = chinaHistoryData.find(d => d.id === dynastyId);
  if (!dyn) return [];
  if (dyn.subPeriods) {
    const all = [...(dyn.rulers || []), ...(dyn.leaders || [])];
    dyn.subPeriods.forEach(sp => { all.push(...(sp.rulers || []), ...(sp.leaders || [])); });
    return all;
  }
  return [...(dyn.rulers || []), ...(dyn.leaders || [])];
}

function findAllEvents(dynastyId) {
  const dyn = chinaHistoryData.find(d => d.id === dynastyId);
  if (!dyn) return [];
  if (dyn.subPeriods) {
    const all = [...(dyn.events || [])];
    dyn.subPeriods.forEach(sp => {
      (sp.events || []).forEach(e => {
        const key = `${e.year}-${e.title}`;
        if (!all.some(x => `${x.year}-${x.title}` === key)) all.push(e);
      });
    });
    return all;
  }
  return dyn.events || [];
}

function findAllPeriods(civ) {
  const all = [...(civ.periods || [])];
  return all;
}

// Build sections for the timeline
function buildSections() {
  const chinaSection = {
    id: 'region-china',
    name: '中国',
    color: '#d4a843',
    civilizations: [...chinaHistoryData].sort((a, b) => a.startYear - b.startYear).map(dyn => ({
      id: dyn.id, name: dyn.name, startYear: dyn.startYear, endYear: dyn.endYear,
      color: dyn.color, description: dyn.description,
      periods: dyn.subPeriods ? dyn.subPeriods.map(sp => ({
        name: sp.name, startYear: sp.startYear || dyn.startYear, endYear: sp.endYear || dyn.endYear,
        rulers: [...(sp.rulers || []), ...(sp.leaders || [])],
      })) : undefined,
      rulers: dyn.subPeriods ? undefined : [...(dyn.rulers || []), ...(dyn.leaders || [])],
      events: (() => {
        const all = [...(dyn.events || [])];
        if (dyn.subPeriods) {
          dyn.subPeriods.forEach(sp => {
            (sp.events || []).forEach(e => {
              const key = `${e.year}-${e.title}`;
              if (!all.some(x => `${x.year}-${x.title}` === key)) all.push(e);
            });
          });
        }
        return all;
      })(),
    })),
  };

  return [chinaSection, ...worldHistoryData];
}

function App() {
  const [selectedId, setSelectedId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('china'); // 'china' or 'world'

  const sections = useMemo(() => buildSections(), []);
  // Filter by view mode
  const activeSections = useMemo(() => {
    if (viewMode === 'china') return sections.slice(0, 1);
    return sections;
  }, [viewMode, sections]);

  const selectedDynasty = useMemo(() => {
    if (!selectedId) return null;
    // Check China data
    const dyn = chinaHistoryData.find(d => d.id === selectedId);
    if (dyn) return dyn;
    // Check world data
    const civ = findCiv(sections, selectedId);
    return civ;
  }, [selectedId, sections]);

  const worldLeadersInView = 'world';

  const handleSelect = (id, source) => {
    setSelectedId(id);
    if (viewMode === 'china' && source === 'world') {
      const isChinaId = sections.slice(0, 1).some(s => s.civilizations.some(c => c.id === id));
      if (!isChinaId) {
        setViewMode('world');
      }
    }
  };

  const handleBack = () => setSelectedId(null);

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">中国历史时间轴</h1>
        <p className="app-subtitle">从夏朝到现代 · 五千年文明一揽</p>

        <div className="view-toggle">
          <button className={`toggle-btn ${viewMode === 'china' ? 'active' : ''}`}
            onClick={() => setViewMode('china')}>仅中国</button>
          <button className={`toggle-btn ${viewMode === 'world' ? 'active' : ''}`}
            onClick={() => setViewMode('world')}>世界历史</button>
        </div>

        <a className="header-link" href="/map.html">历史世界地图 →</a>
      </header>

      {/* Search */}
      <div className="search-bar">
        <input type="text" placeholder={viewMode === 'china' ? "搜索朝代、皇帝、历史事件..." : "搜索国家、文明、历史事件..."}
          value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="search-input" />
      </div>

      {/* Timeline */}
      <section className="timeline-section">
        <TimelineBar
          sections={activeSections}
          selectedId={selectedId}
          onSelect={handleSelect}
        />
      </section>

      {/* Main Content */}
      <main className="main-content">
        {selectedDynasty ? (
          <DynastyDetail
            dynasty={{
              name: selectedDynasty.name,
              nameEn: selectedDynasty.nameEn || '',
              startYear: selectedDynasty.startYear,
              endYear: selectedDynasty.endYear,
              color: selectedDynasty.color,
              description: selectedDynasty.description || '',
              rulers: findAllLeaders(selectedDynasty.id),
              events: findAllEvents(selectedDynasty.id),
            }}
            onBack={handleBack}
          />
        ) : (
          <div className="welcome-card">
            <div className="welcome-icon">🗺️</div>
            <h2>欢迎探索历史</h2>
            <p>在上方时间轴中点击任意朝代或国家，查看详细的统治者和重要历史事件。</p>
            <p className="welcome-tip">点击右上角切换"仅中国"或"世界历史"视图。</p>
          </div>
        )}
      </main>

      <footer className="app-footer">
        <span>中国历史时间轴 · 涵盖夏朝至今 · 世界历史涵盖各大洲主要文明</span>
      </footer>
    </div>
  );
}

export default App;
