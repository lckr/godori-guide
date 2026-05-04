// =====================================================
// Section 02 — How to Play
// Deal setup + turn structure + capture outcomes
// =====================================================

function SectionGameplay() {
  const [activeOutcome, setActiveOutcome] = React.useState(null);

  const OUTCOMES_PHASE1 = [
    { situation: 'No matching month on table',            tag: 'stays',   result: 'Your card is added to the table layout. Nothing is captured yet.' },
    { situation: 'One matching card on the table',        tag: 'wait',    result: 'Lay your card on top of it, forming a pair. Wait for the stock card to resolve.' },
    { situation: 'Two matching cards on table (you play the 3rd)', tag: 'wait', result: 'A three-card stack (Ppuk 뻑) forms. You cannot capture yet — wait for the 4th card.' },
    { situation: 'Three cards already on table (you play the 4th)', tag: 'capture', result: 'Capture all four — Ttadak! Also earn 1 junk card from each opponent.' },
  ];

  const OUTCOMES_PHASE2 = [
    { situation: 'No match on table',                     tag: 'stays',   result: 'Stock card stays on the table.' },
    { situation: 'Matches a lone table card',             tag: 'capture', result: 'Capture both — the stock card and the lone table card.' },
    { situation: 'Matches a different lone card (two separate pairs now)', tag: 'capture', result: 'Capture both pairs — all four cards go to you.' },
    { situation: 'Matches the pair you just made in Phase 1', tag: 'wait', result: 'Three-card stack (Ppuk) forms on the table. Cannot be captured until the 4th card arrives.' },
    { situation: 'Completes a Ppuk — plays the 4th card', tag: 'capture', result: 'Capture all four cards. Also earn 1 junk card from each opponent.' },
  ];

  return (
    <section id="section-gameplay" className="gs-section">
      <div className="gs-section-head">
        <div className="gs-kicker">Section 02 · A turn</div>
        <h2 className="gs-h2">How does a turn work?</h2>
        <p className="gs-lede">
          You capture cards by <strong>matching months</strong> — lay a card that shares a month
          with a card on the table to claim the pair. Each turn has exactly two phases.
          After the stock runs out and no one has scored enough to call Stop, see
          the <em>Nagari</em> rule.
        </p>
      </div>

      {/* Deal info */}
      <h3 className="gs-h3" style={{ marginBottom: 14 }}>Setup — the deal</h3>
      <table className="gs-deal-table">
        <thead>
          <tr>
            <th>Players</th>
            <th>Hand cards each</th>
            <th>Table cards (face-up)</th>
            <th>Deal pattern</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>2 players</strong></td>
            <td><strong>10</strong></td>
            <td><strong>8</strong></td>
            <td>Deal in batches: 5 hand / 5 hand / 4 table, then repeat</td>
          </tr>
          <tr>
            <td><strong>3 players</strong></td>
            <td><strong>7</strong></td>
            <td><strong>6</strong></td>
            <td>Counter-clockwise batches: 4-4-3 to hands, 3-3-3 to table</td>
          </tr>
        </tbody>
      </table>

      <div className="gs-callout" style={{ marginBottom: 40 }}>
        Remaining cards form the <strong>draw stock</strong>. To determine the first dealer, each
        player draws one card at random. <strong>During the day</strong> the player with the
        latest (highest) month goes first; <strong>at night</strong> the earliest (lowest) month
        goes first. Ties are broken by card value: Bright {'>'} Animal {'>'} Ribbon {'>'} Junk.
        A new dealer is chosen the same way at the start of each hand.
      </div>

      {/* Phase cards */}
      <h3 className="gs-h3" style={{ marginBottom: 14 }}>The two phases of every turn</h3>
      <div className="gs-phases">
        <div className="gs-phase">
          <div className="gs-phase-num">Phase 01</div>
          <div className="gs-phase-title">Play from hand</div>
          <div className="gs-phase-body">
            Choose one card from your hand and play it to the table. If it <strong>matches a card
            already on the table</strong> by month, lay it on top to begin a capture. If no match
            exists, it simply joins the table layout.
          </div>
        </div>
        <div className="gs-phase">
          <div className="gs-phase-num">Phase 02</div>
          <div className="gs-phase-title">Draw from stock</div>
          <div className="gs-phase-body">
            Flip the top card of the draw stock face-up. It plays exactly like a hand card — if
            it matches something on the table, it captures. If it matches the pair you just created
            in Phase 1, a three-card stack (Ppuk) forms instead.
          </div>
        </div>
      </div>

      {/* Capture outcomes — Phase 1 */}
      <div style={{ marginBottom: 32 }}>
        <div style={{
          fontFamily: 'var(--mono)',
          fontSize: 10.5,
          letterSpacing: 1.5,
          textTransform: 'uppercase',
          color: 'var(--accent)',
          marginBottom: 10,
        }}>Phase 1 outcomes — playing from hand</div>
        <div className="gs-outcome-list">
          {OUTCOMES_PHASE1.map((row, i) => (
            <div key={i} className="gs-outcome-row">
              <div className="gs-outcome-situation">
                {row.situation}
              </div>
              <div className="gs-outcome-result">
                <span className={`gs-tag gs-tag-${row.tag}`} style={{ marginRight: 8 }}>
                  {row.tag === 'capture' ? '✓ Capture' : row.tag === 'wait' ? '⏳ Wait' : '→ Stays'}
                </span>
                {row.result}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Phase 2 */}
      <div>
        <div style={{
          fontFamily: 'var(--mono)',
          fontSize: 10.5,
          letterSpacing: 1.5,
          textTransform: 'uppercase',
          color: 'var(--accent)',
          marginBottom: 10,
        }}>Phase 2 outcomes — drawing from stock</div>
        <div className="gs-outcome-list">
          {OUTCOMES_PHASE2.map((row, i) => (
            <div key={i} className="gs-outcome-row">
              <div className="gs-outcome-situation">{row.situation}</div>
              <div className="gs-outcome-result">
                <span className={`gs-tag gs-tag-${row.tag}`} style={{ marginRight: 8 }}>
                  {row.tag === 'capture' ? '✓ Capture' : row.tag === 'wait' ? '⏳ Wait' : '→ Stays'}
                </span>
                {row.result}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Key terms */}
      <div style={{ marginTop: 40 }}>
        <h3 className="gs-h3" style={{ marginBottom: 14 }}>Key terms</h3>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 12,
        }}>
          {[
            { term: 'Ppuk (뻑)',     ko: 'Three-card stack',        desc: 'Three same-month cards on the table at once. No one can capture them until the fourth card of that month arrives.' },
            { term: 'Ttadak (따닥)', ko: 'Four-card sweep',         desc: 'Capturing all four cards of a month in a single play. Earns an instant junk-card payment from each opponent.' },
            { term: 'Chok / Jjok (쪽)', ko: 'Lucky draw',           desc: 'You play an unmatched card, then the stock card matches it — you collect both and receive 1 junk per opponent.' },
            { term: 'Nagari (나가리)', ko: 'No winner — restart',    desc: 'If no one reaches the minimum score before the stock runs out, there is no payout. The same dealer reshuffles and deals again with doubled stakes.' },
          ].map(t => (
            <div key={t.term} style={{
              padding: '16px 18px',
              border: '1px solid var(--rule)',
              borderRadius: 10,
              background: 'var(--paper-raised)',
            }}>
              <div style={{
                fontFamily: 'var(--serif)',
                fontWeight: 700,
                fontSize: 16,
                color: 'var(--ink)',
                marginBottom: 2,
              }}>{t.term}</div>
              <div style={{ fontSize: 11.5, color: 'var(--accent)', fontFamily: 'var(--mono)', marginBottom: 8 }}>{t.ko}</div>
              <div style={{ fontSize: 13.5, color: 'var(--ink-soft)', lineHeight: 1.6 }}>{t.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { SectionGameplay });
