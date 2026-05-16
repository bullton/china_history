import React from 'react';

// 格式化年份显示
function formatYear(year) {
  if (typeof year === 'string') {
    if (year.startsWith('-')) return `前${year.slice(1)}年`;
    return `${year}年`;
  }
  if (year < 0) return `前${Math.abs(year)}年`;
  return `${year}年`;
}

function RulerItem({ ruler, color }) {
  return (
    <div className="ruler-item">
      <div className="ruler-marker" style={{ backgroundColor: color }} />
      <div className="ruler-info">
        <div className="ruler-name">{ruler.name}</div>
        <div className="ruler-reign">{ruler.reign || ruler.years}</div>
        <div className="ruler-intro">{ruler.intro}</div>
      </div>
    </div>
  );
}

function EventItem({ event }) {
  return (
    <div className="event-item">
      <div className="event-dot" />
      <div className="event-year">{formatYear(event.year)}</div>
      <div className="event-content">
        <div className="event-title">{event.title}</div>
        {event.desc && <div className="event-desc">{event.desc}</div>}
      </div>
    </div>
  );
}

function DynastyDetail({ dynasty, onBack }) {
  if (!dynasty) return null;

  const rulers = dynasty.rulers || [];
  const leaders = dynasty.leaders || [];
  const events = dynasty.events || [];
  const allLeaders = [...rulers, ...leaders];

  return (
    <div className="dynasty-detail">
      <button className="back-btn" onClick={onBack}>← 返回时间轴</button>
      
      <div className="detail-header" style={{ borderLeftColor: dynasty.color }}>
        <h2 className="detail-title">{dynasty.name}</h2>
        {dynasty.nameEn && <span className="detail-subtitle">{dynasty.nameEn}</span>}
        <div className="detail-years">
          {formatYear(dynasty.startYear)} — {formatYear(dynasty.endYear)}
        </div>
        <p className="detail-desc">{dynasty.description}</p>
      </div>

      {/* 统治者列表 */}
      {allLeaders.length > 0 && (
        <section className="detail-section">
          <h3 className="section-title">
            {dynasty.leaders ? '领导人' : '皇帝 / 统治者'}
            <span className="count-badge">{allLeaders.length}</span>
          </h3>
          <div className="rulers-list">
            {allLeaders.map((ruler, idx) => (
              <RulerItem key={idx} ruler={ruler} color={dynasty.color} />
            ))}
          </div>
        </section>
      )}

      {/* 历史事件时间线 */}
      {events.length > 0 && (
        <section className="detail-section">
          <h3 className="section-title">
            重要历史事件
            <span className="count-badge">{events.length}</span>
          </h3>
          <div className="events-list">
            {events.map((event, idx) => (
              <EventItem key={idx} event={event} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default DynastyDetail;
