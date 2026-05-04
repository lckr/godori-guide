// =====================================================
// Section 03 — Special Events
// Instant payment events + Poktan + Heundeum
// =====================================================

const EVENTS = [
  {
    id: 'chok',
    name: 'Chok / Jjok',
    ko: '쪽',
    payment: '+1 junk each',
    desc: 'You play a card from your hand that has no match on the table. Then the stock card you flip matches that very card — you collect both, and each opponent gives you 1 junk card immediately.',
    cardIds: ['jan-junk1', 'jan-junk2'],
    visual: 'plays unmatched → stock matches → collect both',
  },
  {
    id: 'ttadak',
    name: 'Ttadak',
    ko: '따닥',
    payment: '+1 junk each',
    desc: 'Capture all four cards of a single month in one turn. This happens when you match a pair from your hand, then the stock card completes all four — or you hold the fourth card when three are already on the table.',
    cardIds: ['jan-bright', 'jan-ribbon', 'jan-junk1', 'jan-junk2'],
    visual: 'capture all 4 of same month',
  },
  {
    id: 'ppuk-capture',
    name: 'Ppuk Capture',
    ko: '뻑 획득',
    payment: '+1 junk each',
    desc: 'When three cards of a month have stacked up on the table (a Ppuk), you play the fourth card to sweep all three. Each opponent immediately gives you 1 junk card.',
    cardIds: ['feb-junk1', 'feb-junk2', 'feb-ribbon', 'feb-animal'],
    visual: 'play 4th card → capture 3-card stack',
  },
  {
    id: 'ja-ppuk',
    name: 'Ja-ppuk',
    ko: '자뻑',
    payment: '+2 junk each',
    desc: 'You capture a Ppuk stack that you yourself created (by playing the 3rd card). Because you benefit from both halves of the stack, the payment is doubled — 2 junk from every opponent.',
    cardIds: ['mar-bright', 'mar-ribbon', 'mar-junk1', 'mar-junk2'],
    visual: 'you created the ppuk AND capture it',
  },
  {
    id: 'sseul',
    name: 'Sseul',
    ko: '쓸',
    payment: '+1 junk each',
    desc: 'You clear the entire table layout in a single turn, capturing cards from two different months. Each opponent gives you 1 junk card.',
    cardIds: ['apr-animal', 'may-animal'],
    visual: 'clear every card off the table',
  },
];

const SPECIAL = [
  {
    id: 'poktan',
    name: 'Bombing (Poktan)',
    ko: '폭탄',
    badge: 'Special move',
    badgeClass: 'bright',
    desc: 'If you hold all three same-month cards in your hand and the fourth is on the table, you may reveal all three and capture all four at once — provided you have not declared Heundeum that turn. As compensation, you skip the hand-play phase on each of your next two turns (you draw stock only).',
    cardIds: ['jun-animal', 'jun-ribbon', 'jun-junk1', 'jun-junk2'],
  },
  {
    id: 'heundeum',
    name: 'Shaking (Heundeum)',
    ko: '흔들기',
    badge: 'Multiplier',
    badgeClass: 'ribbon',
    desc: 'At the start of your turn, if you hold three cards of the same month, you may reveal them. You don\'t have to — but if you do and you win the hand, all payments are doubled (one Heundeum). Revealing two sets quadruples payments. This is irrevocable: once you shake, you\'re committed.',
    cardIds: ['jul-animal', 'jul-ribbon', 'jul-junk1'],
  },
];

function SectionEvents() {
  return (
    <section id="section-events" className="gs-section">
      <div className="gs-section-head">
        <div className="gs-kicker">Section 03 · Special events</div>
        <h2 className="gs-h2">Instant payments and special moves</h2>
        <p className="gs-lede">
          Certain plays trigger <strong>immediate side payments</strong> — each opponent must
          give you a junk card from their capture pile right then, before play continues.
          These are separate from end-of-hand scoring.
        </p>
      </div>

      {/* Instant payment events */}
      <div className="gs-events">
        {EVENTS.map(ev => (
          <div key={ev.id} className="gs-event">
            <div>
              <div className="gs-event-header">
                <span className="gs-event-name">{ev.name}</span>
                <span className="gs-event-ko">{ev.ko}</span>
                <span className="gs-event-pay">{ev.payment}</span>
              </div>
              <div className="gs-event-desc">{ev.desc}</div>
            </div>
            <div className="gs-event-visual">
              {ev.cardIds.map(id => (
                <HwatuCard key={id} cardId={id} size="sm" />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Ppuk first-turn bonus */}
      <div style={{
        margin: '24px 0',
        padding: '18px 20px',
        border: '1.5px solid var(--bright-color)',
        borderRadius: 10,
        background: 'var(--bright-bg)',
        display: 'flex',
        gap: 16,
        alignItems: 'flex-start',
      }}>
        <div style={{ flexShrink: 0, display: 'flex', gap: 5 }}>
          {['aug-bright', 'aug-animal', 'aug-junk1'].map(id => (
            <HwatuCard key={id} cardId={id} size="sm" />
          ))}
        </div>
        <div>
          <div style={{
            display: 'flex', gap: 8, alignItems: 'center', marginBottom: 6, flexWrap: 'wrap',
          }}>
            <span style={{ fontFamily: 'var(--serif)', fontWeight: 700, fontSize: 15, color: 'var(--ink)' }}>
              Ppuk on First Turn
            </span>
            <span className="gs-badge bright">+3 chips per opponent</span>
          </div>
          <div style={{ fontSize: 13.5, color: 'var(--ink-soft)', lineHeight: 1.6 }}>
            Creating a three-card stack on your very first turn of the hand earns
            <strong> 3 chips</strong> from each opponent immediately. If you create
            <strong> three Ppuks</strong> in a single hand, play ends instantly and
            each opponent pays <strong>5 chips</strong>.
          </div>
        </div>
      </div>

      {/* Special moves section */}
      <h3 className="gs-h3" style={{ marginTop: 44, marginBottom: 16 }}>Special moves</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {SPECIAL.map(s => (
          <div key={s.id} style={{
            padding: '22px 24px',
            border: '1px solid var(--rule)',
            borderRadius: 12,
            background: 'var(--paper-raised)',
            display: 'grid',
            gridTemplateColumns: '1fr auto',
            gap: 20,
            alignItems: 'center',
          }}>
            <div>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap', marginBottom: 8 }}>
                <span style={{ fontFamily: 'var(--serif)', fontWeight: 700, fontSize: 18, color: 'var(--ink)' }}>
                  {s.name}
                </span>
                <span style={{ fontFamily: 'var(--mono)', fontSize: 13, color: 'var(--ink-muted)' }}>
                  {s.ko}
                </span>
                <span className={`gs-badge ${s.badgeClass}`}>{s.badge}</span>
              </div>
              <div style={{ fontSize: 13.5, lineHeight: 1.65, color: 'var(--ink-soft)' }}>{s.desc}</div>
            </div>
            <div style={{ display: 'flex', gap: 5, flexShrink: 0, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
              {s.cardIds.map(id => <HwatuCard key={id} cardId={id} size="sm" />)}
            </div>
          </div>
        ))}
      </div>

      {/* Jokers — optional variant */}
      <div style={{ marginTop: 36 }}>
        <h3 className="gs-h3" style={{ marginBottom: 12 }}>Joker cards <span className="gs-badge junk" style={{ verticalAlign: 'middle', marginLeft: 8 }}>Optional</span></h3>
        <div style={{ fontSize: 14, color: 'var(--ink-soft)', lineHeight: 1.65, marginBottom: 16, maxWidth: 600 }}>
          Some decks include joker cards. The game plays fine without them — confirm with your group before shuffling them in.
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {[
            {
              name: 'Playing a joker',
              desc: 'Whenever you draw or play a joker, place it directly into your own capture pile — no matching required. Then immediately draw the top card of the stock and play it as a replacement for your normal turn phase.',
            },
            {
              name: 'Scoring jokers',
              desc: 'Jokers count as junk toward your junk total. The standard setup uses two jokers: one worth 2 junk and one worth 3 junk, making the full deck 50 cards.',
            },
          ].map(r => (
            <div key={r.name} style={{
              padding: '14px 18px',
              border: '1px solid var(--rule)',
              borderRadius: 8,
              background: 'var(--paper-raised)',
              display: 'grid',
              gridTemplateColumns: '160px 1fr',
              gap: 16,
              alignItems: 'start',
            }}>
              <div style={{ fontFamily: 'var(--serif)', fontWeight: 700, fontSize: 15, color: 'var(--ink)', paddingTop: 2 }}>
                {r.name}
              </div>
              <div style={{ fontSize: 13.5, color: 'var(--ink-soft)', lineHeight: 1.6 }}>{r.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Three-player special rules callout */}
      <div style={{ marginTop: 36 }}>
        <h3 className="gs-h3" style={{ marginBottom: 12 }}>Three-player special rules</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {[
            {
              name: 'Go-bak (고박)',
              desc: 'If you declared "Go" and an opponent wins instead, you pay both other players\' shares — you cover the entire payout alone.',
            },
            {
              name: 'Oe-myeon (외면)',
              desc: 'If you play a card and an opponent captures it on their very next turn, you pay double. Exceptions: does not apply to junk-only wins with no prior "Go," or to the final card from your hand.',
            },
            {
              name: 'Syodang (소당)',
              desc: 'To avoid oe-myeon, you may expose your hand and offer a Nagari. Other players accept or refuse in turn; the decisions determine who bears the doubled payment responsibility.',
            },
          ].map(r => (
            <div key={r.name} style={{
              padding: '14px 18px',
              border: '1px solid var(--rule)',
              borderRadius: 8,
              background: 'var(--paper-raised)',
              display: 'grid',
              gridTemplateColumns: '160px 1fr',
              gap: 16,
              alignItems: 'start',
            }}>
              <div style={{ fontFamily: 'var(--serif)', fontWeight: 700, fontSize: 15, color: 'var(--ink)', paddingTop: 2 }}>
                {r.name}
              </div>
              <div style={{ fontSize: 13.5, color: 'var(--ink-soft)', lineHeight: 1.6 }}>{r.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { SectionEvents });
