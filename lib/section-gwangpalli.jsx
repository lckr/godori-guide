// =====================================================
// Section 06 — Four Players (Gwangpalli)
// =====================================================

function SectionGwangpalli() {
  return (
    <section id="section-gwangpalli" className="gs-section">
      <div className="gs-section-head">
        <div className="gs-kicker">Section 06 · Four players</div>
        <h2 className="gs-h2">Playing with four: Gwangpalli</h2>
        <p className="gs-lede">
          Go-Stop only seats three active players at a time. With four (or more), the
          variant <strong>Gwangpalli</strong> (광팔기 — literally "bright-selling") determines
          who plays and compensates those who sit out.
        </p>
      </div>

      {/* The deal */}
      <h3 className="gs-h3" style={{ marginBottom: 12 }}>The deal</h3>
      <div style={{ fontSize: 14, color: 'var(--ink-soft)', lineHeight: 1.7, marginBottom: 28, maxWidth: 620 }}>
        Cards are dealt to <strong>all four players</strong> using the same batched pattern as the
        3-player game. The six table cards are dealt face-down and left untouched until the three
        active players have been decided. Only then are they flipped and play begins.
      </div>

      {/* Who plays */}
      <h3 className="gs-h3" style={{ marginBottom: 12 }}>Deciding who plays</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 32, maxWidth: 620 }}>
        {[
          { num: '01', title: 'Dealer always plays', desc: 'The dealer has no choice — they always take a seat. They cannot sit out.' },
          { num: '02', title: 'Others choose in turn', desc: 'Starting from the player to the dealer\'s right and proceeding counter-clockwise, each player looks at their hand and decides whether to play or sit out.' },
          { num: '03', title: 'Three seats, first come first served', desc: 'As soon as two non-dealer players commit to play, the remaining players must sit out — even if they wanted to play.' },
        ].map(s => (
          <div key={s.num} style={{
            display: 'grid',
            gridTemplateColumns: '36px 1fr',
            gap: 14,
            padding: '14px 18px',
            border: '1px solid var(--rule)',
            borderRadius: 10,
            background: 'var(--paper-raised)',
            alignItems: 'start',
          }}>
            <div style={{
              fontFamily: 'var(--mono)',
              fontSize: 11,
              color: 'var(--accent)',
              fontWeight: 700,
              paddingTop: 2,
            }}>{s.num}</div>
            <div>
              <div style={{ fontFamily: 'var(--serif)', fontWeight: 700, fontSize: 15, color: 'var(--ink)', marginBottom: 4 }}>{s.title}</div>
              <div style={{ fontSize: 13.5, color: 'var(--ink-soft)', lineHeight: 1.6 }}>{s.desc}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Sitting out — compensation */}
      <h3 className="gs-h3" style={{ marginBottom: 12 }}>Sitting out: compensation</h3>
      <div style={{ fontSize: 14, color: 'var(--ink-soft)', lineHeight: 1.7, marginBottom: 16, maxWidth: 620 }}>
        A player who is <strong>forced</strong> to sit out (the slots filled before their turn)
        receives chip compensation for each valuable card in their hand — because those cards will
        be shuffled into the draw stock, potentially benefiting the active players who draw them.
        Voluntarily sitting out earns no compensation.
      </div>

      {/* Compensation table */}
      <div style={{
        border: '1px solid var(--rule)',
        borderRadius: 10,
        overflow: 'hidden',
        marginBottom: 12,
        maxWidth: 560,
      }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
          <thead>
            <tr style={{ background: 'var(--paper-sunken)', borderBottom: '1px solid var(--rule)' }}>
              <th style={{ textAlign: 'left', padding: '10px 16px', fontFamily: 'var(--mono)', fontSize: 10, letterSpacing: 1, textTransform: 'uppercase', color: 'var(--ink-muted)' }}>Card held</th>
              <th style={{ textAlign: 'left', padding: '10px 16px', fontFamily: 'var(--mono)', fontSize: 10, letterSpacing: 1, textTransform: 'uppercase', color: 'var(--ink-muted)' }}>Chips received</th>
            </tr>
          </thead>
          <tbody>
            {[
              { card: 'Each Bright card (광)', chips: '2 chips from each non-dealer active player' },
              { card: 'Double Junk (쌍피) — Nov. or Dec.', chips: '2 chips from each non-dealer active player' },
              { card: 'September Sake Cup (국화주)', chips: '2 chips from each non-dealer active player' },
              { card: 'Joker (if used)', chips: '2 chips from each non-dealer active player' },
              { card: 'Rain Bright alone (비광, no other brights)', chips: 'No compensation — 4-player exception' },
            ].map((r, i, arr) => (
              <tr key={i} style={{ borderBottom: i < arr.length - 1 ? '1px solid var(--rule)' : 'none' }}>
                <td style={{ padding: '11px 16px', color: 'var(--ink)', verticalAlign: 'top' }}>{r.card}</td>
                <td style={{ padding: '11px 16px', color: 'var(--ink-soft)', verticalAlign: 'top' }}>{r.chips}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Heundeum bonus callout */}
      <div className="gs-callout" style={{ marginBottom: 32, maxWidth: 560 }}>
        <strong>Heundeum bonus:</strong> if a forced sit-out player holds three cards of the same
        month (Heundeum), they reveal the set and receive <strong>double compensation</strong> —
        4 chips per qualifying card from each non-dealer active player.
      </div>

      {/* What happens to the hand */}
      <h3 className="gs-h3" style={{ marginBottom: 12 }}>What happens to the hand</h3>
      <div style={{ fontSize: 14, color: 'var(--ink-soft)', lineHeight: 1.7, marginBottom: 32, maxWidth: 620 }}>
        After compensation is settled, sitting-out players pass their entire hand face-down to the
        dealer. Those cards are shuffled with any undealt cards to form the draw stock. This means
        the stock in a 4-player game is significantly larger — and richer with potentially bright
        cards — than in a standard 3-player game.
      </div>

      {/* Standard rule */}
      <h3 className="gs-h3" style={{ marginBottom: 12 }}>Also note</h3>
      <div style={{
        padding: '14px 18px',
        border: '1px solid var(--rule)',
        borderRadius: 8,
        background: 'var(--paper-raised)',
        maxWidth: 620,
        marginBottom: 28,
      }}>
        <div style={{ fontFamily: 'var(--serif)', fontWeight: 700, fontSize: 15, color: 'var(--ink)', marginBottom: 6 }}>Sitting-out players still pay</div>
        <div style={{ fontSize: 13.5, color: 'var(--ink-soft)', lineHeight: 1.6 }}>At the end of the hand, sitting-out players are not off the hook. If a winner calls Stop, all sitting-out players must pay their share of the winner's score just like active losers.</div>
      </div>

      {/* House rule */}
      <h3 className="gs-h3" style={{ marginBottom: 12 }}>
        Common house rule
      </h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, maxWidth: 620 }}>
        {[
          {
            name: 'Consecutive sit-out ban (연사금지)',
            desc: 'You cannot voluntarily sit out two rounds in a row. If you sat out last hand, you must play this one. Being forced out (Gwangpalli) does not count as a voluntary sit-out for this rule — though regional variations apply.',
          },
        ].map(r => (
          <div key={r.name} style={{
            padding: '14px 18px',
            border: '1px solid var(--rule)',
            borderRadius: 8,
            background: 'var(--paper-raised)',
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: 6,
          }}>
            <div style={{ fontFamily: 'var(--serif)', fontWeight: 700, fontSize: 15, color: 'var(--ink)' }}>{r.name}</div>
            <div style={{ fontSize: 13.5, color: 'var(--ink-soft)', lineHeight: 1.6 }}>{r.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

Object.assign(window, { SectionGwangpalli });
