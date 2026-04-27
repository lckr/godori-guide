// =====================================================
// Section 05 — Go or Stop
// The core decision + multipliers + Nagari
// =====================================================

function SectionGoStop() {
  const [goCount, setGoCount] = React.useState(0);
  const [baseScore, setBaseScore] = React.useState(5);

  const goBonus = goCount === 0 ? 0 : goCount === 1 ? 1 : goCount === 2 ? 2 : 0;
  const goMultiplier = goCount >= 3 ? Math.pow(2, goCount - 2) : 1;
  const finalScore = (baseScore + goBonus) * goMultiplier;

  return (
    <section id="section-gostop" className="gs-section">
      <div className="gs-section-head">
        <div className="gs-kicker">Section 05 · The core decision</div>
        <h2 className="gs-h2">
          Go <span style={{ color: 'var(--animal-color)' }}>고</span> or Stop{' '}
          <span style={{ color: 'var(--ribbon-color)' }}>스톱</span>?
        </h2>
        <p className="gs-lede">
          When your score reaches the minimum threshold at the end of your turn, you must
          make the game's defining choice: collect your winnings now, or press on for more —
          knowing that if someone else wins first, you may owe double.
        </p>
      </div>

      {/* Minimum thresholds */}
      <div className="gs-callout" style={{ marginBottom: 36 }}>
        <strong>Minimum to call Stop:</strong> 3 points in a 3-player game · 7 points in a 2-player game.
        You cannot declare "Stop" below this threshold even if you want to.
      </div>

      {/* Go / Stop cards */}
      <div className="gs-decision">
        <div className="gs-decision-card go">
          <div className="gs-decision-word">Go!</div>
          <div className="gs-decision-ko">고 (go)</div>
          <div className="gs-decision-desc">
            Declare "Go" to <strong>continue the hand</strong>. You must score
            <em> higher than your current total</em> before you can call Stop again.
            Each "Go" adds bonus chips, and three or more Gos multiply your score.
            <br /><br />
            Risk: if another player wins before you call Stop, you may owe double
            payments (Go-bak rule in 3-player).
          </div>
        </div>
        <div className="gs-decision-card stop">
          <div className="gs-decision-word">Stop!</div>
          <div className="gs-decision-ko">스톱 (seutop)</div>
          <div className="gs-decision-desc">
            Call "Stop" to <strong>end the hand immediately</strong> and collect
            chips equal to your score from each opponent.
            <br /><br />
            Safe — but you might leave points on the table. Consider how many Brights,
            Godori pieces, or ribbon sets opponents still hold.
          </div>
        </div>
      </div>

      {/* Interactive Go counter */}
      <div style={{
        padding: '24px',
        border: '1px solid var(--rule)',
        borderRadius: 12,
        background: 'var(--paper-raised)',
        marginBottom: 40,
      }}>
        <div style={{ fontFamily: 'var(--mono)', fontSize: 10.5, letterSpacing: 1.5, textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 12 }}>
          Go multiplier calculator
        </div>
        <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', alignItems: 'flex-start', marginBottom: 18 }}>
          <div>
            <div style={{ fontSize: 12, color: 'var(--ink-muted)', marginBottom: 6 }}>Base score</div>
            <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
              <button
                onClick={() => setBaseScore(s => Math.max(1, s - 1))}
                style={{ width: 28, height: 28, border: '1px solid var(--rule)', borderRadius: 6, cursor: 'pointer', background: 'var(--paper)', color: 'var(--ink)', fontSize: 16, fontFamily: 'var(--sans)' }}
              >−</button>
              <span style={{ fontFamily: 'var(--serif)', fontSize: 24, fontWeight: 700, color: 'var(--ink)', minWidth: 32, textAlign: 'center' }}>{baseScore}</span>
              <button
                onClick={() => setBaseScore(s => Math.min(20, s + 1))}
                style={{ width: 28, height: 28, border: '1px solid var(--rule)', borderRadius: 6, cursor: 'pointer', background: 'var(--paper)', color: 'var(--ink)', fontSize: 16, fontFamily: 'var(--sans)' }}
              >+</button>
            </div>
          </div>
          <div>
            <div style={{ fontSize: 12, color: 'var(--ink-muted)', marginBottom: 6 }}>Times declared "Go"</div>
            <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
              <button
                onClick={() => setGoCount(c => Math.max(0, c - 1))}
                style={{ width: 28, height: 28, border: '1px solid var(--rule)', borderRadius: 6, cursor: 'pointer', background: 'var(--paper)', color: 'var(--ink)', fontSize: 16, fontFamily: 'var(--sans)' }}
              >−</button>
              <span style={{ fontFamily: 'var(--serif)', fontSize: 24, fontWeight: 700, color: goCount >= 3 ? 'var(--animal-color)' : 'var(--ink)', minWidth: 32, textAlign: 'center' }}>{goCount}</span>
              <button
                onClick={() => setGoCount(c => Math.min(6, c + 1))}
                style={{ width: 28, height: 28, border: '1px solid var(--rule)', borderRadius: 6, cursor: 'pointer', background: 'var(--paper)', color: 'var(--ink)', fontSize: 16, fontFamily: 'var(--sans)' }}
              >+</button>
            </div>
          </div>
          <div style={{ marginLeft: 'auto' }}>
            <div style={{ fontSize: 12, color: 'var(--ink-muted)', marginBottom: 6 }}>You collect</div>
            <div style={{ fontFamily: 'var(--serif)', fontSize: 40, fontWeight: 700, color: 'var(--accent)', lineHeight: 1 }}>
              {finalScore}
              <span style={{ fontSize: 16, color: 'var(--ink-muted)', fontFamily: 'var(--sans)', marginLeft: 6 }}>chips each</span>
            </div>
          </div>
        </div>
        <div style={{ fontSize: 13, color: 'var(--ink-soft)', lineHeight: 1.6 }}>
          {goCount === 0 && 'No Go declared — you collect exactly your base score from each opponent.'}
          {goCount === 1 && `1 Go: base score + 1 bonus chip = ${baseScore + 1} chips per opponent.`}
          {goCount === 2 && `2 Gos: base score + 2 bonus chips = ${baseScore + 2} chips per opponent.`}
          {goCount >= 3 && `${goCount} Gos: score multiplied by ${goMultiplier}× (2^${goCount-2}). High risk, high reward.`}
        </div>
      </div>

      {/* Payment multipliers */}
      <h3 className="gs-h3" style={{ marginBottom: 14 }}>Payment multipliers</h3>
      <p style={{ fontSize: 14, color: 'var(--ink-soft)', marginBottom: 18, lineHeight: 1.6 }}>
        These conditions apply on top of the base score and Go bonuses. A player
        can trigger multiple multipliers at once — they stack.
      </p>
      <table className="gs-mult-table">
        <thead>
          <tr>
            <th>Condition</th>
            <th>When it applies</th>
            <th>Effect</th>
          </tr>
        </thead>
        <tbody>
          {[
            { cond: 'Heundeum (1 set)',  ko: '흔듦',  when: 'Winner declared Heundeum — showed 3 same-month cards at start of a turn.',       effect: '×2' },
            { cond: 'Heundeum (2 sets)', ko: '흔듦×2', when: 'Winner declared two separate Heundeum sets.',                                    effect: '×4' },
            { cond: 'Gwang-bak',         ko: '광박',  when: 'Opponent has zero Bright cards when winner scores via Brights.',                  effect: '×2 for that opponent' },
            { cond: 'Pi-bak',            ko: '피박',  when: 'Opponent has fewer than 6 junk cards when winner scores via Junk.',               effect: '×2 for that opponent' },
            { cond: 'Meoung-dda',        ko: '멍따',  when: 'Winner holds 7 or more Animal cards.',                                            effect: '×2 per opponent' },
            { cond: 'Go-bak (3-player)', ko: '고박',  when: 'In 3-player: you declared "Go" but an opponent wins instead.',                    effect: 'You pay both opponents\' shares' },
            { cond: 'Nagari doubles',    ko: '나가리', when: 'Previous hand ended with no winner (Nagari).',                                    effect: 'All payments doubled next hand' },
          ].map((r, i) => (
            <tr key={i}>
              <td>
                {r.cond}
                <div style={{ fontFamily: 'var(--mono)', fontSize: 10.5, color: 'var(--ink-muted)', marginTop: 2 }}>{r.ko}</div>
              </td>
              <td>{r.when}</td>
              <td>{r.effect}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Nagari */}
      <div className="gs-nagari">
        <h3 className="gs-h3">Nagari (나가리) — No winner</h3>
        <p style={{ fontSize: 14, color: 'var(--ink-soft)', marginTop: 8, lineHeight: 1.65, marginBottom: 16 }}>
          If the draw stock runs out before anyone reaches the minimum score to call Stop,
          the hand ends with no payout — a Nagari.
        </p>
        <div className="gs-nagari-steps">
          {[
            'No chips change hands for the current hand.',
            'Cards are reshuffled by the <strong>same dealer</strong>.',
            'All payments in the next hand are <strong>doubled</strong>.',
            'If the next hand is also a Nagari, stakes double again for the hand after that.',
          ].map((step, i) => (
            <div key={i} className="gs-nagari-step">
              <div className="gs-nagari-num">{i + 1}</div>
              <div dangerouslySetInnerHTML={{ __html: step }} />
            </div>
          ))}
        </div>
      </div>

      {/* Variants callout */}
      <div style={{ marginTop: 36 }}>
        <h3 className="gs-h3" style={{ marginBottom: 12 }}>Notable variants</h3>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 10,
        }}>
          {[
            { name: 'Yukdori (육도리)',    desc: 'Add December\'s Swallow to the Godori trio for a 4-bird combo worth 6 points.' },
            { name: 'Palssari (팔싸리)',   desc: 'Capture all April and July cards for an 8-point bonus.' },
            { name: 'Weol-yak (월약)',     desc: 'Capturing all four cards of a designated month quadruples total payment.' },
            { name: '4-card hand win',     desc: 'Some rules: holding all four same-month cards in your dealt hand is an instant win.' },
          ].map(v => (
            <div key={v.name} style={{
              padding: '14px 16px',
              border: '1px solid var(--rule)',
              borderRadius: 8,
              background: 'var(--paper-raised)',
            }}>
              <div style={{ fontFamily: 'var(--serif)', fontWeight: 700, fontSize: 14, color: 'var(--ink)', marginBottom: 4 }}>{v.name}</div>
              <div style={{ fontSize: 13, color: 'var(--ink-soft)', lineHeight: 1.55 }}>{v.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { SectionGoStop });
