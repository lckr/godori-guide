// =====================================================
// Section 04 — Scoring Combinations (족보)
// Tabs for Bright / Animal / Ribbon / Junk
// =====================================================

const BRIGHT_COMBOS = [
  {
    name: '5 Brights',        ko: '오광',
    pts: 15, ptsNote: 'pts',
    cardIds: ['jan-bright', 'mar-bright', 'aug-bright', 'nov-bright', 'dec-bright'],
    desc: 'Capture all five Bright cards. The rarest and highest-scoring single combination in the game. Some house rules score this even higher (up to 50).',
  },
  {
    name: '4 Brights',        ko: '사광',
    pts: 4, ptsNote: 'pts',
    cardIds: ['jan-bright', 'mar-bright', 'aug-bright', 'nov-bright'],
    desc: 'Any four Bright cards. You may include December\'s rain Bright without penalty at four brights.',
  },
  {
    name: '3 Brights (no rain)', ko: '삼광',
    pts: 3, ptsNote: 'pts',
    cardIds: ['jan-bright', 'mar-bright', 'aug-bright'],
    desc: 'Three Bright cards, none of which is the December rain card.',
  },
  {
    name: '3 Brights (with rain)', ko: '비삼광',
    pts: 2, ptsNote: 'pts',
    cardIds: ['jan-bright', 'mar-bright', 'dec-bright'],
    desc: 'Three Bright cards including the December rain card. Scores 2 instead of 3 — the rain Bright is worth less in a three-bright hand.',
  },
];

const ANIMAL_COMBOS = [
  {
    name: 'Godori',           ko: '고도리',
    pts: 5, ptsNote: 'pts',
    cardIds: ['feb-animal', 'apr-animal', 'aug-animal'],
    desc: 'The three "bird" Animal cards — February (Warbler), April (Cuckoo), and August (Geese). Collecting all three is the signature combo of Go-Stop.',
    highlight: true,
  },
  {
    name: '5 Animals',        ko: '오끗',
    pts: 1, ptsNote: 'pt',
    cardIds: ['feb-animal', 'apr-animal', 'may-animal', 'jun-animal', 'jul-animal'],
    desc: 'Any five Animal cards. Scores 1 point. Each additional animal beyond five adds 1 more point.',
  },
  {
    name: '+1 per extra animal', ko: '끗 추가',
    pts: '+1', ptsNote: 'each',
    cardIds: ['sep-animal', 'oct-animal'],
    desc: 'Beyond the base 5-animal threshold, each additional animal you hold adds 1 point. Maximum possible: 9 animals = 5 pts (1 base + 4 extra).',
  },
];

const RIBBON_COMBOS = [
  {
    name: 'Hong-dan',         ko: '홍단',
    pts: 3, ptsNote: 'pts',
    cardIds: ['jan-ribbon', 'feb-ribbon', 'mar-ribbon'],
    desc: 'The three red poem ribbons: January (Pine), February (Plum), and March (Cherry Blossom). The ribbons with writing on them.',
    highlight: true,
  },
  {
    name: 'Cheong-dan',       ko: '청단',
    pts: 3, ptsNote: 'pts',
    cardIds: ['jun-ribbon', 'sep-ribbon', 'oct-ribbon'],
    desc: 'The three blue ribbons: June (Peony), September (Chrysanthemum), and October (Maple).',
    highlight: true,
  },
  {
    name: 'Cho-dan',          ko: '초단',
    pts: 3, ptsNote: 'pts',
    cardIds: ['apr-ribbon', 'may-ribbon', 'jul-ribbon'],
    desc: 'The three plain red ribbons: April (Wisteria), May (Iris), and July (Bush Clover). No writing on them.',
    highlight: true,
  },
  {
    name: '5 Ribbons',        ko: '오띠',
    pts: 1, ptsNote: 'pt',
    cardIds: ['jan-ribbon', 'feb-ribbon', 'mar-ribbon', 'apr-ribbon', 'may-ribbon'],
    desc: 'Any five ribbon cards scores 1 point — including December\'s ribbon, which counts here even though it belongs to no named set. Each extra ribbon beyond five adds 1 more. Named ribbon sets (above) stack on top of this base count.',
  },
];

const JUNK_COMBOS = [
  {
    name: '10 Junk',          ko: '열 피',
    pts: 1, ptsNote: 'pt',
    cardIds: ['jan-junk1', 'jan-junk2', 'feb-junk1', 'feb-junk2', 'mar-junk1', 'mar-junk2', 'apr-junk1', 'apr-junk2', 'may-junk1', 'may-junk2'],
    desc: 'Accumulate 10 junk cards (counting double-junk cards as 2 each) to score 1 point. Each additional junk beyond ten adds 1 more point.',
  },
  {
    name: '+1 per extra junk', ko: '피 추가',
    pts: '+1', ptsNote: 'each',
    cardIds: ['nov-junk3', 'dec-junk'],
    desc: 'Beyond the base 10-junk threshold, every additional junk adds a point. Double-junk cards (November and December) each count as two — great accelerators.',
  },
];

const SCORE_TABS = [
  { id: 'bright', label: 'Bright 광', combos: BRIGHT_COMBOS, note: 'Bright cards score on quantity alone — 3 Brights minimum. You must collect them; they cannot be earned through instant payments.' },
  { id: 'animal', label: 'Animal 끗', combos: ANIMAL_COMBOS, note: 'The Godori (고도리) bird trio is the standout animal combo. Sep\'s Sake Cup can be played as an animal or as 2 junk — your choice at scoring.' },
  { id: 'ribbon', label: 'Ribbon 띠', combos: RIBBON_COMBOS, note: 'Three named ribbon sets give 3 pts each and stack with the base ribbon count. December\'s ribbon counts toward the 5-ribbon base threshold even though it\'s not part of any named set. You can score from multiple ribbon sets simultaneously.' },
  { id: 'junk',   label: 'Junk 피',   combos: JUNK_COMBOS,  note: 'Junk scoring is cumulative — once you pass 10, every extra card is worth a point. Double-junk cards (Nov + Dec) count as 2, so they\'re valuable.' },
];

function SectionScoring() {
  const [tab, setTab] = React.useState('bright');

  const current = SCORE_TABS.find(s => s.id === tab);

  return (
    <section id="section-scoring" className="gs-section">
      <div className="gs-section-head">
        <div className="gs-kicker">Section 04 · Scoring</div>
        <h2 className="gs-h2">Scoring combinations</h2>
        <p className="gs-lede">
          At the end of a hand, check your captured pile for each category. Combinations
          are called <em>Jokbo</em> (족보). Your total score is the sum of all combinations
          — they stack independently.
        </p>
      </div>

      {/* Tabs */}
      <div className="gs-score-tabs">
        {SCORE_TABS.map(s => (
          <button
            key={s.id}
            className={`gs-score-tab${tab === s.id ? ' is-active ' + s.id : ''}`}
            onClick={() => setTab(s.id)}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* Category note */}
      <p style={{ fontSize: 14, color: 'var(--ink-soft)', marginBottom: 24, lineHeight: 1.6, maxWidth: 640 }}>
        {current.note}
      </p>

      {/* Combos */}
      <div className="gs-combos">
        {current.combos.map((combo, i) => (
          <div
            key={i}
            className="gs-combo"
            style={combo.highlight ? { borderColor: `var(--${tab}-color)` } : {}}
          >
            <div className="gs-combo-top">
              <div>
                <div className="gs-combo-name">
                  {combo.name}
                  {combo.highlight && (
                    <span className={`gs-badge ${tab}`} style={{ marginLeft: 10, verticalAlign: 'middle', fontSize: 11 }}>
                      Named set
                    </span>
                  )}
                </div>
                <div className="gs-combo-ko">{combo.ko}</div>
              </div>
              <div className="gs-combo-pts-wrap">
                <div className="gs-combo-pts">{combo.pts}</div>
                <div className="gs-combo-pts-unit">{combo.ptsNote}</div>
              </div>
            </div>
            <div className="gs-combo-cards">
              {combo.cardIds.map(id => (
                <HwatuCard key={id} cardId={id} size="md" />
              ))}
            </div>
            <div className="gs-combo-desc">{combo.desc}</div>
          </div>
        ))}
      </div>

      {/* Quick-reference table */}
      <div style={{ marginTop: 44 }}>
        <h3 className="gs-h3" style={{ marginBottom: 14 }}>Quick reference — all categories</h3>
        <table className="gs-deal-table">
          <thead>
            <tr>
              <th>Category</th>
              <th>Threshold</th>
              <th>Base pts</th>
              <th>Notable bonus</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span className="gs-badge bright">Bright</span></td>
              <td>3 – 5 Brights</td>
              <td><strong>2 – 15 pts</strong></td>
              <td>Rain bright lowers 3-bright to 2 pts</td>
            </tr>
            <tr>
              <td><span className="gs-badge animal">Animal</span></td>
              <td>5+ Animals</td>
              <td><strong>1 pt / 5, +1 each</strong></td>
              <td>Godori (Feb + Apr + Aug) = +5 pts</td>
            </tr>
            <tr>
              <td><span className="gs-badge ribbon">Ribbon</span></td>
              <td>5+ Ribbons</td>
              <td><strong>1 pt / 5, +1 each</strong></td>
              <td>Hong/Cheong/Cho-dan = +3 pts each</td>
            </tr>
            <tr>
              <td><span className="gs-badge junk">Junk</span></td>
              <td>10+ Junk</td>
              <td><strong>1 pt / 10, +1 each</strong></td>
              <td>Double-junk cards count as 2</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}

Object.assign(window, { SectionScoring });
