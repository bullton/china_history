import React, { useState, useMemo } from 'react';
import chinaHistoryData from './data/chinaHistoryData';
import TimelineBar from './components/TimelineBar';
import DynastyDetail from './components/DynastyDetail';
import './App.css';

// 找到某个朝代（包括其子时期）包含的所有统治者
function findAllLeaders(dynastyId) {
  const dyn = chinaHistoryData.find(d => d.id === dynastyId);
  if (!dyn) return [];

  if (dyn.subPeriods) {
    const all = [...(dyn.rulers || []), ...(dyn.leaders || [])];
    dyn.subPeriods.forEach(sp => {
      all.push(...(sp.rulers || []), ...(sp.leaders || []));
    });
    return all;
  }
  return [...(dyn.rulers || []), ...(dyn.leaders || [])];
}

// 找到某个朝代（包括其子时期）包含的所有事件
function findAllEvents(dynastyId) {
  const dyn = chinaHistoryData.find(d => d.id === dynastyId);
  if (!dyn) return [];

  if (dyn.subPeriods) {
    const all = [...(dyn.events || [])];
    dyn.subPeriods.forEach(sp => {
      all.push(...(sp.events || []));
    });
    // 去重（按year+title去重）
    const seen = new Set();
    return all.filter(e => {
      const key = `${e.year}-${e.title}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }
  return dyn.events || [];
}

function App() {
  const [selectedDynastyId, setSelectedDynastyId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [allEventsExpanded, setAllEventsExpanded] = useState(false);

  const selectedDynasty = useMemo(() => {
    if (!selectedDynastyId) return null;
    return chinaHistoryData.find(d => d.id === selectedDynastyId) || null;
  }, [selectedDynastyId]);

  const selectedLeaders = useMemo(() => {
    if (!selectedDynastyId) return [];
    return findAllLeaders(selectedDynastyId);
  }, [selectedDynastyId]);

  const selectedEvents = useMemo(() => {
    if (!selectedDynastyId) return [];
    return findAllEvents(selectedDynastyId);
  }, [selectedDynastyId]);

  // 搜索功能
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.trim().toLowerCase();
    const results = [];

    chinaHistoryData.forEach(dyn => {
      // 搜索朝代名
      if (dyn.name.toLowerCase().includes(q) || dyn.nameEn.toLowerCase().includes(q)) {
        results.push({ type: 'dynasty', dynId: dyn.id, label: dyn.name, sub: dyn.description?.slice(0, 30) });
      }
      
      // 搜索统治者
      const rulers = findAllLeaders(dyn.id);
      rulers.forEach(r => {
        if (r.name.toLowerCase().includes(q) || (r.intro && r.intro.toLowerCase().includes(q))) {
          results.push({ type: 'ruler', dynId: dyn.id, label: `${dyn.name} · ${r.name}`, sub: r.intro });
        }
      });

      // 搜索事件
      const events = findAllEvents(dyn.id);
      events.forEach(e => {
        if (e.title.toLowerCase().includes(q) || (e.desc && e.desc.toLowerCase().includes(q))) {
          results.push({ type: 'event', dynId: dyn.id, label: `${dyn.name} · ${e.title}`, sub: `${e.desc || ''}` });
        }
      });
    });

    return results.slice(0, 50);
  }, [searchQuery]);

  // 所有事件展开视图
  const allEvents = useMemo(() => {
    const events = [];
    chinaHistoryData.forEach(dyn => {
      findAllEvents(dyn.id).forEach(e => {
        events.push({ ...e, dynasty: dyn.name, dynId: dyn.id, color: dyn.color });
      });
    });
    return events.sort((a, b) => {
      const ay = parseInt(a.year) || 0;
      const by = parseInt(b.year) || 0;
      return ay - by;
    });
  }, []);

  const handleSelectDynasty = (id) => {
    setSelectedDynastyId(id);
    setSearchQuery('');
    setAllEventsExpanded(false);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">中国历史时间轴</h1>
        <p className="app-subtitle">从夏朝到现代 · 五千年文明一揽</p>
      </header>

      {/* Search */}
      <div className="search-bar">
        <input
          type="text"
          placeholder="搜索朝代、皇帝、历史事件..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-input"
        />
        {searchQuery && (
          <div className="search-results">
            {searchResults.length === 0 ? (
              <div className="search-empty">未找到相关结果</div>
            ) : (
              searchResults.map((r, i) => (
                <div
                  key={i}
                  className="search-item"
                  onClick={() => {
                    handleSelectDynasty(r.dynId);
                    setSearchQuery('');
                  }}
                >
                  <span className="search-item-type">{r.type === 'dynasty' ? '🏛' : r.type === 'ruler' ? '👑' : '📜'}</span>
                  <div className="search-item-text">
                    <span className="search-item-label">{r.label}</span>
                    {r.sub && <span className="search-item-sub">{r.sub}</span>}
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* Timeline */}
      <section className="timeline-section">
        <TimelineBar
          historyData={chinaHistoryData}
          selectedId={selectedDynastyId}
          onSelect={handleSelectDynasty}
        />
      </section>

      {/* Main Content */}
      <main className="main-content">
        {selectedDynasty ? (
          <DynastyDetail
            dynasty={{ ...selectedDynasty, rulers: selectedLeaders, events: selectedEvents }}
            onBack={() => setSelectedDynastyId(null)}
          />
        ) : allEventsExpanded ? (
          <section className="all-events-view">
            <h2 className="section-title">全史事件时间轴</h2>
            <div className="events-list">
              {allEvents.map((e, i) => (
                <div
                  key={i}
                  className="event-item clickable"
                  onClick={() => handleSelectDynasty(e.dynId)}
                  style={{ cursor: 'pointer' }}
                >
                  <div className="event-dot" style={{ backgroundColor: e.color }} />
                  <div className="event-year">{formatYear(e.year)}</div>
                  <div className="event-content">
                    <div className="event-title">
                      <span className="event-dynasty-tag" style={{ backgroundColor: e.color + '22', color: e.color }}>
                        {e.dynasty}
                      </span>
                      {e.title}
                    </div>
                    {e.desc && <div className="event-desc">{e.desc}</div>}
                  </div>
                </div>
              ))}
            </div>
          </section>
        ) : (
          <div className="welcome-card">
            <div className="welcome-icon">🏯</div>
            <h2>欢迎探索中国历史</h2>
            <p>在上方时间轴中点击任意朝代，查看详细的统治者信息和重要历史事件。</p>
            <p className="welcome-tip">您也可以使用搜索框查找特定朝代、皇帝或事件。</p>
            <button className="view-all-btn" onClick={() => setAllEventsExpanded(true)}>
              查看全部历史事件时间轴 →
            </button>
            {/* Quick nav grid */}
            <div className="quick-nav">
              <h3>快速导航</h3>
              <div className="quick-grid">
                {chinaHistoryData.map(dyn => (
                  <div
                    key={dyn.id}
                    className="quick-card"
                    style={{ borderLeftColor: dyn.color }}
                    onClick={() => handleSelectDynasty(dyn.id)}
                  >
                    <div className="quick-name">{dyn.name}</div>
                    <div className="quick-years">
                      {typeof dyn.startYear === 'number' && dyn.startYear < 0
                        ? `前${Math.abs(dyn.startYear)}`
                        : dyn.startYear}
                      -{dyn.endYear <= 0 ? `前${Math.abs(dyn.endYear)}` : dyn.endYear}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="app-footer">
        <span>中国历史时间轴 · 涵盖夏朝至今 · 数据仅供参考</span>
      </footer>
    </div>
  );
}

function formatYear(year) {
  if (typeof year === 'string') {
    if (year.startsWith('-')) return `前${year.slice(1)}年`;
    return `${year}年`;
  }
  if (year < 0) return `前${Math.abs(year)}年`;
  return `${year}年`;
}

export default App;
