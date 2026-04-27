// =====================================================
// Hwatu Card Data + HwatuCard Component
// CDN version — images served from Wikimedia Commons
// =====================================================

function img(path, size = 120) {
  const file = path.split('/').pop();
  return `https://upload.wikimedia.org/wikipedia/commons/thumb/${path}/${size}px-${file}.png`;
}

const MONTHS = [
  {
    num: 1, name: 'January', ko: '1월', plant: 'Pine', plantKo: '소나무',
    desc: 'The pine tree symbolises longevity and constancy through winter.',
    cards: [
      { id: 'jan-bright', type: 'bright',  name: 'Crane & Pine',      ko: '송학',
        url: img('9/9d/Hwatu_January_Hikari.svg'),
        note: 'One of five Bright cards — the rarest and most valuable type.' },
      { id: 'jan-ribbon', type: 'ribbon',  name: 'Red Poem Ribbon',   ko: '홍단',
        ribbonSet: 'hong-dan',
        url: img('d/da/Hwatu_January_Tanzaku.svg'),
        note: 'Part of the Hong-dan set (Jan + Feb + Mar red poem ribbons = 3 pts).' },
      { id: 'jan-junk1',  type: 'junk',   name: 'Pine Junk',          ko: '피',
        url: img('e/e1/Hwatu_January_Kasu_1.svg'), note: '' },
      { id: 'jan-junk2',  type: 'junk',   name: 'Pine Junk',          ko: '피',
        url: img('f/fe/Hwatu_January_Kasu_2.svg'), note: '' },
    ],
  },
  {
    num: 2, name: 'February', ko: '2월', plant: 'Plum', plantKo: '매화',
    desc: 'Plum blossoms emerge in late winter, heralding spring; the warbler is their companion.',
    cards: [
      { id: 'feb-animal', type: 'animal', name: 'Warbler (Godori)',   ko: '꾀꼬리',
        godori: true,
        url: img('0/03/Hwatu_February_Tane.svg'),
        note: 'One of the three Godori birds (Feb + Apr + Aug). Together = 5 pts.' },
      { id: 'feb-ribbon', type: 'ribbon', name: 'Red Poem Ribbon',   ko: '홍단',
        ribbonSet: 'hong-dan',
        url: img('b/bd/Hwatu_February_Tanzaku.svg'),
        note: 'Part of the Hong-dan set (Jan + Feb + Mar = 3 pts).' },
      { id: 'feb-junk1',  type: 'junk',  name: 'Plum Junk',          ko: '피',
        url: img('e/e4/Hwatu_February_Kasu_1.svg'), note: '' },
      { id: 'feb-junk2',  type: 'junk',  name: 'Plum Junk',          ko: '피',
        url: img('3/31/Hwatu_February_Kasu_2.svg'), note: '' },
    ],
  },
  {
    num: 3, name: 'March', ko: '3월', plant: 'Cherry Blossom', plantKo: '벚꽃',
    desc: 'Cherry blossoms represent the fleeting beauty of spring.',
    cards: [
      { id: 'mar-bright', type: 'bright', name: 'Cherry Curtain',     ko: '벚꽃 휘장',
        url: img('9/93/Hwatu_March_Hikari.svg'),
        note: 'A Bright card. The curtain (만막) represents a banquet under the blossoms.' },
      { id: 'mar-ribbon', type: 'ribbon', name: 'Red Poem Ribbon',   ko: '홍단',
        ribbonSet: 'hong-dan',
        url: img('f/f3/Hwatu_March_Tanzaku.svg'),
        note: 'Part of the Hong-dan set (Jan + Feb + Mar = 3 pts).' },
      { id: 'mar-junk1',  type: 'junk',  name: 'Cherry Junk',        ko: '피',
        url: img('b/b1/Hwatu_March_Kasu_1.svg'), note: '' },
      { id: 'mar-junk2',  type: 'junk',  name: 'Cherry Junk',        ko: '피',
        url: img('1/12/Hwatu_March_Kasu_2.svg'), note: '' },
    ],
  },
  {
    num: 4, name: 'April', ko: '4월', plant: 'Wisteria', plantKo: '등꽃',
    desc: 'Wisteria cascades in purple clusters; the cuckoo signals the season.',
    cards: [
      { id: 'apr-animal', type: 'animal', name: 'Cuckoo (Godori)',    ko: '두견새',
        godori: true,
        url: img('e/e6/Hwatu_April_Tane.svg'),
        note: 'One of the three Godori birds (Feb + Apr + Aug). Together = 5 pts.' },
      { id: 'apr-ribbon', type: 'ribbon', name: 'Plain Red Ribbon',  ko: '초단',
        ribbonSet: 'cho-dan',
        url: img('7/75/Hwatu_April_Tanzaku.svg'),
        note: 'Part of the Cho-dan set (Apr + May + Jul = 3 pts).' },
      { id: 'apr-junk1',  type: 'junk',  name: 'Wisteria Junk',      ko: '피',
        url: img('0/00/Hwatu_April_Kasu_1.svg'), note: '' },
      { id: 'apr-junk2',  type: 'junk',  name: 'Wisteria Junk',      ko: '피',
        url: img('7/7c/Hwatu_April_Kasu_2.svg'), note: '' },
    ],
  },
  {
    num: 5, name: 'May', ko: '5월', plant: 'Iris', plantKo: '난초',
    desc: 'The iris grows along streams; the bridge crosses seasonal waters.',
    cards: [
      { id: 'may-animal', type: 'animal', name: 'Eight-Plank Bridge',  ko: '팔교',
        special: true,
        url: img('7/7e/Hwatu_May_Tane.svg'),
        note: '⭐ Variant rule: in many Korean households this card can be counted as 1 Animal or 2 Junk — like the September Sake Cup. Whichever benefits you more at scoring.' },
      { id: 'may-ribbon', type: 'ribbon', name: 'Plain Red Ribbon',   ko: '초단',
        ribbonSet: 'cho-dan',
        url: img('0/0f/Hwatu_May_Tanzaku.svg'),
        note: 'Part of the Cho-dan set (Apr + May + Jul = 3 pts).' },
      { id: 'may-junk1',  type: 'junk',  name: 'Iris Junk',           ko: '피',
        url: img('0/0e/Hwatu_May_Kasu_1.svg'), note: '' },
      { id: 'may-junk2',  type: 'junk',  name: 'Iris Junk',           ko: '피',
        url: img('4/4b/Hwatu_May_Kasu_2.svg'), note: '' },
    ],
  },
  {
    num: 6, name: 'June', ko: '6월', plant: 'Peony', plantKo: '모란',
    desc: 'The peony, king of flowers, blooms in early summer.',
    cards: [
      { id: 'jun-animal', type: 'animal', name: 'Butterfly',          ko: '나비',
        url: img('e/e1/Hwatu_June_Tane.svg'),
        note: 'An Animal card.' },
      { id: 'jun-ribbon', type: 'ribbon', name: 'Blue Ribbon',        ko: '청단',
        ribbonSet: 'cheong-dan',
        url: img('f/fc/Hwatu_June_Tanzaku.svg'),
        note: 'Part of the Cheong-dan set (Jun + Sep + Oct = 3 pts).' },
      { id: 'jun-junk1',  type: 'junk',  name: 'Peony Junk',         ko: '피',
        url: img('2/22/Hwatu_June_Kasu_1.svg'), note: '' },
      { id: 'jun-junk2',  type: 'junk',  name: 'Peony Junk',         ko: '피',
        url: img('9/93/Hwatu_June_Kasu_2.svg'), note: '' },
    ],
  },
  {
    num: 7, name: 'July', ko: '7월', plant: 'Bush Clover', plantKo: '흑싸리',
    desc: 'The bush clover blooms purple in late summer; the boar roams freely.',
    cards: [
      { id: 'jul-animal', type: 'animal', name: 'Boar',               ko: '멧돼지',
        url: img('d/d5/Hwatu_July_Tane.svg'),
        note: 'An Animal card.' },
      { id: 'jul-ribbon', type: 'ribbon', name: 'Plain Red Ribbon',   ko: '초단',
        ribbonSet: 'cho-dan',
        url: img('3/31/Hwatu_July_Tanzaku.svg'),
        note: 'Part of the Cho-dan set (Apr + May + Jul = 3 pts).' },
      { id: 'jul-junk1',  type: 'junk',  name: 'Bush Clover Junk',   ko: '피',
        url: img('d/d9/Hwatu_July_Kasu_1.svg'), note: '' },
      { id: 'jul-junk2',  type: 'junk',  name: 'Bush Clover Junk',   ko: '피',
        url: img('d/d4/Hwatu_July_Kasu_2.svg'), note: '' },
    ],
  },
  {
    num: 8, name: 'August', ko: '8월', plant: 'Pampas Grass', plantKo: '공산',
    desc: 'Pampas grass sways under the full moon — the most iconic Hwatu image.',
    cards: [
      { id: 'aug-bright', type: 'bright', name: 'Full Moon',          ko: '공산 명월',
        url: img('c/c6/Hwatu_August_Hikari.svg'),
        note: 'A Bright card. The full moon over pampas grass is one of the deck\'s signature images.' },
      { id: 'aug-animal', type: 'animal', name: 'Geese (Godori)',     ko: '기러기',
        godori: true,
        url: img('c/c7/Hwatu_August_Tane.svg'),
        note: 'One of the three Godori birds (Feb + Apr + Aug). Together = 5 pts.' },
      { id: 'aug-junk1',  type: 'junk',  name: 'Pampas Junk',        ko: '피',
        url: img('f/f4/Hwatu_August_Kasu_1.svg'), note: '' },
      { id: 'aug-junk2',  type: 'junk',  name: 'Pampas Junk',        ko: '피',
        url: img('6/68/Hwatu_August_Kasu_2.svg'), note: '' },
    ],
  },
  {
    num: 9, name: 'September', ko: '9월', plant: 'Chrysanthemum', plantKo: '국화',
    desc: 'The chrysanthemum is associated with longevity; the sake cup recalls harvest feasts.',
    cards: [
      { id: 'sep-animal', type: 'animal', name: 'Sake Cup',           ko: '국화주',
        special: 'can be 1 Animal or 2 Junk (player chooses at scoring)',
        url: img('c/c5/Hwatu_September_Tane.svg'),
        note: '⭐ Special card — counts as 1 Animal or 2 Junk. The owner decides when scoring.' },
      { id: 'sep-ribbon', type: 'ribbon', name: 'Blue Ribbon',        ko: '청단',
        ribbonSet: 'cheong-dan',
        url: img('4/4c/Hwatu_September_Tanzaku.svg'),
        note: 'Part of the Cheong-dan set (Jun + Sep + Oct = 3 pts).' },
      { id: 'sep-junk1',  type: 'junk',  name: 'Chrysanthemum Junk', ko: '피',
        url: img('a/a9/Hwatu_September_Kasu_1.svg'), note: '' },
      { id: 'sep-junk2',  type: 'junk',  name: 'Chrysanthemum Junk', ko: '피',
        url: img('d/dd/Hwatu_September_Kasu_2.svg'), note: '' },
    ],
  },
  {
    num: 10, name: 'October', ko: '10월', plant: 'Maple', plantKo: '단풍',
    desc: 'Autumn maple leaves glow red and gold; the deer represents grace.',
    cards: [
      { id: 'oct-animal', type: 'animal', name: 'Deer',               ko: '사슴',
        url: img('f/f0/Hwatu_October_Tane.svg'),
        note: 'An Animal card.' },
      { id: 'oct-ribbon', type: 'ribbon', name: 'Blue Ribbon',        ko: '청단',
        ribbonSet: 'cheong-dan',
        url: img('c/c0/Hwatu_October_Tanzaku.svg'),
        note: 'Part of the Cheong-dan set (Jun + Sep + Oct = 3 pts).' },
      { id: 'oct-junk1',  type: 'junk',  name: 'Maple Junk',         ko: '피',
        url: img('0/08/Hwatu_October_Kasu_1.svg'), note: '' },
      { id: 'oct-junk2',  type: 'junk',  name: 'Maple Junk',         ko: '피',
        url: img('5/59/Hwatu_October_Kasu_2.svg'), note: '' },
    ],
  },
  {
    num: 11, name: 'November', ko: '11월', plant: 'Paulownia', plantKo: '오동',
    desc: 'The paulownia tree hosts the mythical phoenix, a symbol of imperial power.',
    cards: [
      { id: 'nov-bright', type: 'bright', name: 'Phoenix',            ko: '봉황',
        url: img('d/d1/Hwatu_November_Hikari.svg'),
        note: 'A Bright card. The phoenix in the paulownia tree.' },
      { id: 'nov-junk1',  type: 'junk',  name: 'Paulownia Junk',     ko: '피',
        url: img('e/e6/Hwatu_November_Kasu_1.svg'), note: '' },
      { id: 'nov-junk2',  type: 'junk',  name: 'Paulownia Junk',     ko: '피',
        url: img('8/89/Hwatu_November_Kasu_3.svg'), note: '' },
      { id: 'nov-junk3',  type: 'junk',  name: 'Paulownia Double Junk', ko: '쌍피',
        double: true,
        url: img('0/0f/Hwatu_November_Kasu_2.svg'),
        note: '⭐ Double Junk — counts as 2 junk cards toward the junk scoring total.' },
    ],
  },
  {
    num: 12, name: 'December', ko: '12월', plant: 'Rain', plantKo: '비',
    desc: 'The rain month: a figure walks in the rain under a willow tree.',
    cards: [
      { id: 'dec-bright', type: 'bright', name: 'Rain Man',           ko: '비',
        url: img('6/6b/Hwatu_December_Hikari.svg'),
        note: 'A Bright card — but counts as the "rain bright". Three brights including this card score only 2 pts (not 3).' },
      { id: 'dec-animal', type: 'animal', name: 'Swallow',            ko: '제비',
        url: img('1/17/Hwatu_December_Tane.svg'),
        note: 'An Animal card. December also completes the optional Yukdori (4-bird) combo.' },
      { id: 'dec-ribbon', type: 'ribbon', name: 'Poem Ribbon',        ko: '단',
        url: img('1/19/Hwatu_December_Tanzaku.svg'),
        note: 'A ribbon card. Counts toward the base 5+ ribbon scoring total, but does not belong to any named ribbon set (Hong-dan, Cheong-dan, or Cho-dan).' },
      { id: 'dec-junk',   type: 'junk',  name: 'Rain Double Junk',   ko: '쌍피',
        double: true,
        url: img('6/61/Hwatu_December_Kasu.svg'),
        note: '⭐ Double Junk — counts as 2 junk cards toward the junk scoring total.' },
    ],
  },
];

const TYPE_META = {
  bright: { label: 'Bright',  ko: '광',  count: 5,  color: 'bright', desc: 'The rarest and most valuable cards. Five exist, one per selected month.' },
  animal: { label: 'Animal',  ko: '끗',  count: 9,  color: 'animal', desc: 'Mid-value cards depicting animals, objects, or scenes. Nine exist.' },
  ribbon: { label: 'Ribbon',  ko: '띠',  count: 9,  color: 'ribbon', desc: 'Cards featuring decorative ribbons. Several form named ribbon sets.' },
  junk:   { label: 'Junk',    ko: '피',  count: 24, color: 'junk',   desc: 'Low-value filler cards. Two special double-junk cards count as two each.' },
};

// Flat lookup by card id
const CARD_BY_ID = {};
MONTHS.forEach(m => m.cards.forEach(c => { CARD_BY_ID[c.id] = { ...c, month: m }; }));

// ---- HwatuCard Component ----

function HwatuCard({ cardId, size = 'md', selected, dimmed, onClick, onMouseEnter, onMouseLeave }) {
  const card = CARD_BY_ID[cardId];
  if (!card) return null;

  // Map size label to pixel width — aspect ratio ~53:79
  const widths = { xs: 28, sm: 38, md: 52, lg: 68, xl: 90 };
  const w = widths[size] || widths.md;

  const h = Math.round(w * 1.49);

  return (
    <div
      className={`gs-card gs-card-${size}${selected ? ' is-selected' : ''}${dimmed ? ' is-dimmed' : ''}${onClick ? ' is-clickable' : ''}`}
      style={{ '--cw': w + 'px', width: w + 'px', height: (h + 4) + 'px', position: 'relative', display: 'inline-block', flexShrink: 0 }}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      {/* shadow layer — sits 4px below, creating card thickness illusion */}
      <div className="gs-card-shadow" style={{
        position: 'absolute', left: 0, right: 0,
        top: 4, height: h + 'px',
      }} />
      {/* face — sits on top */}
      <div className="gs-card-face" style={{
        position: 'absolute', left: 0, top: 0,
        width: w + 'px', height: h + 'px',
      }}>
        <img
          src={card.url}
          alt={card.name}
          width={w}
          height={h}
          loading="lazy"
          style={{ display: 'block', width: '100%', height: '100%' }}
        />
      </div>
    </div>
  );
}

// Inline card: shows image + type badge below
function HwatuCardWithLabel({ cardId, size = 'md', selected, dimmed, onClick, onMouseEnter, onMouseLeave }) {
  const card = CARD_BY_ID[cardId];
  if (!card) return null;
  return (
    <div className="gs-card-wrap">
      <HwatuCard
        cardId={cardId} size={size}
        selected={selected} dimmed={dimmed}
        onClick={onClick} onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave}
      />
      <div className={`gs-card-type-pip ${card.type}`} />
    </div>
  );
}

Object.assign(window, { MONTHS, TYPE_META, CARD_BY_ID, HwatuCard, HwatuCardWithLabel });
