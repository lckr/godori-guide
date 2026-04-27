// =====================================================
// Section 01 — The Cards
// Interactive month grid with type filter + info panel
// =====================================================

function SectionDeck() {
  const [filter, setFilter] = React.useState('all');
  const [hovered, setHovered] = React.useState(null);
  const [selected, setSelected] = React.useState(null);
  const [isTouch, setIsTouch] = React.useState(false);

  React.useEffect(() => {
    setIsTouch(window.matchMedia('(hover: none) and (pointer: coarse)').matches);
  }, []);

  const activeId  = hovered || selected;
  const activeCard = activeId ? CARD_BY_ID[activeId] : null;

  // Filter to months that have at least one matching card
  const visibleMonths = MONTHS.map(m => ({
    ...m,
    cards: filter === 'all' ? m.cards : m.cards.filter(c => c.type === filter),
  })).filter(m => m.cards.length > 0);

  const FILTERS = [
    { id: 'all',    label: 'All 48',   dot: 'all' },
    { id: 'bright', label: 'Bright 광', dot: 'bright' },
    { id: 'animal', label: 'Animal 끗', dot: 'animal' },
    { id: 'ribbon', label: 'Ribbon 띠', dot: 'ribbon' },
    { id: 'junk',   label: 'Junk 피',   dot: 'junk'   },
  ];

  return (
    <section id="section-deck" className="gs-section">
      <div className="gs-section-head">
        <div className="gs-kicker">Section 01 · The deck</div>
        <h2 className="gs-h2">What are the cards?</h2>
        <p className="gs-lede">
          The Hwatu (화투) deck contains <strong>48 cards</strong> representing 12 months —
          four cards per month. Each card belongs to one of four types. The art depicts
          seasonal plants and their companion animals or objects.
        </p>
        <div className="gs-callout">
          Hover or tap any card to learn its name. Filter by type to see how each category
          is distributed across the months.
        </div>
      </div>

      {/* Type legend / filter */}
      <div className="gs-type-legend">
        {FILTERS.map(f => {
          const meta = f.id !== 'all' ? TYPE_META[f.id] : null;
          return (
            <button
              key={f.id}
              className={`gs-legend-btn${filter === f.id ? ' is-active ' + f.id : ''}`}
              onClick={() => { setFilter(f.id); setSelected(null); }}
            >
              <span className={`gs-legend-dot ${f.dot}`} />
              <span className="gs-legend-name">{f.label}</span>
              {meta && <span className="gs-legend-count">{meta.count} cards</span>}
            </button>
          );
        })}
      </div>

      {filter !== 'all' && (
        <p style={{ fontSize: 14, color: 'var(--ink-soft)', marginBottom: 28, lineHeight: 1.6, maxWidth: 600 }}>
          {TYPE_META[filter].desc}
        </p>
      )}

      {/* Two-column body: month grid left, sticky info panel right */}
      <div className="gs-deck-body">
        <div className="gs-deck-left">
          <div className="gs-month-grid" onClick={() => setSelected(null)}>
            {visibleMonths.map(month => (
              <div key={month.num} className="gs-month-row">
                <div className="gs-month-label">
                  <div className="gs-month-num">Month {String(month.num).padStart(2, '0')}</div>
                  <div className="gs-month-name">{month.name}</div>
                  <div className="gs-month-plant">{month.plant} · {month.plantKo}</div>
                </div>
                <div className="gs-month-cards">
                  {month.cards.map(card => (
                    <HwatuCardWithLabel
                      key={card.id}
                      cardId={card.id}
                      size="md"
                      selected={activeId === card.id}
                      dimmed={activeId && activeId !== card.id}
                      onMouseEnter={isTouch ? undefined : () => setHovered(card.id)}
                      onMouseLeave={isTouch ? undefined : () => setHovered(h => h === card.id ? null : h)}
                      onClick={e => {
                        e.stopPropagation();
                        setSelected(s => s === card.id ? null : card.id);
                      }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="gs-deck-right">
          <div className="gs-info-panel">
            {activeCard ? (
              <>
                <div className="gs-info-card-img">
                  <HwatuCard cardId={activeCard.id} size="lg" />
                </div>
                <div className="gs-info-body">
                  <div className="gs-info-type">
                    <span className={`gs-badge ${activeCard.type}`}>
                      {TYPE_META[activeCard.type].label} · {TYPE_META[activeCard.type].ko}
                    </span>
                    {activeCard.double && (
                      <span className="gs-badge junk" style={{ marginLeft: 6 }}>Double Junk · 쌍피</span>
                    )}
                    {activeCard.godori && (
                      <span className="gs-badge animal" style={{ marginLeft: 6 }}>Godori bird</span>
                    )}
                  </div>
                  <div className="gs-info-name">{activeCard.name}</div>
                  <div className="gs-info-month">
                    {activeCard.month.name} · {activeCard.month.plant} ({activeCard.month.plantKo})
                  </div>
                  {activeCard.note && (
                    <div className="gs-info-note">{activeCard.note}</div>
                  )}
                  {!activeCard.note && (
                    <div className="gs-info-note" style={{ color: 'var(--ink-muted)', fontStyle: 'italic' }}>
                      A plain junk card — counts as 1 junk toward the 10-junk scoring threshold.
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="gs-info-empty">
                ← Click any card to see its details
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Type summary table */}
      <div style={{ marginTop: 40 }}>
        <h3 className="gs-h3">Card types at a glance</h3>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: 12,
          marginTop: 16,
        }}>
          {Object.entries(TYPE_META).map(([type, meta]) => (
            <div key={type} style={{
              padding: '16px 18px',
              border: '1px solid var(--rule)',
              borderRadius: 10,
              background: 'var(--paper-raised)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                <span className={`gs-badge ${type}`}>{meta.label} {meta.ko}</span>
              </div>
              <div style={{
                fontFamily: 'var(--serif)',
                fontSize: 28,
                fontWeight: 700,
                color: `var(--${meta.color}-color)`,
                lineHeight: 1,
                marginBottom: 4,
              }}>{meta.count}</div>
              <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>cards in deck</div>
            </div>
          ))}
        </div>
      </div>

      {/* Special card callouts */}
      <div style={{ marginTop: 36 }}>
        <h3 className="gs-h3">Special cards to remember</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 14 }}>
          {[
            {
              ids: ['nov-junk3', 'dec-junk'],
              title: 'Double Junk cards (쌍피)',
              desc: 'November\'s third junk and December\'s junk each count as two junk cards toward your junk total. Worth collecting for faster junk scoring.',
            },
            {
              ids: ['sep-animal'],
              title: 'September Sake Cup (국화주)',
              desc: 'This Animal card is flexible: when scoring, you may count it as 1 Animal or 2 Junk — whichever benefits you more. You cannot use it as both.',
            },
            {
              ids: ['may-animal'],
              title: 'May Eight-Plank Bridge (팔교) — variant rule',
              desc: 'In many Korean households, this card shares the same flexibility as the Sake Cup: count it as 1 Animal or 2 Junk at scoring time. Not universal — confirm with your group before play.',
            },
            {
              ids: ['dec-bright'],
              title: 'December Rain Bright (비)',
              desc: 'The December Bright is the "rain" card. If you have exactly 3 Brights and one of them is this card, you score only 2 pts instead of the usual 3.',
            },
          ].map((item, i) => (
            <div key={i} style={{
              padding: '18px 20px',
              border: '1px solid var(--rule)',
              borderRadius: 10,
              background: 'var(--paper-raised)',
              display: 'flex',
              gap: 18,
              alignItems: 'center',
            }}>
              <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
                {item.ids.map(id => <HwatuCard key={id} cardId={id} size="sm" />)}
              </div>
              <div>
                <div style={{
                  fontFamily: 'var(--serif)',
                  fontWeight: 600,
                  fontSize: 15,
                  color: 'var(--ink)',
                  marginBottom: 4,
                }}>{item.title}</div>
                <div style={{ fontSize: 13.5, color: 'var(--ink-soft)', lineHeight: 1.6 }}>
                  {item.desc}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { SectionDeck });
