import { HISTORICAL_ERAS, HEROES_DATA, BATTLES_DATA, DECLARATIONS_DATA, TREASURES_DATA } from '../data/historyData';

/**
 * Remove Vietnamese diacritics for flexible fuzzy searching
 * e.g. "quang trung" matches "Quang Trung", "dien bien phu" matches "Điện Biên Phủ"
 */
export function removeDiacritics(str) {
  if (!str) return '';
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase();
}

/**
 * Global search across all historical datasets with smart token and phrase matching
 */
export function searchAllHistory(query) {
  if (!query || !query.trim()) {
    return {
      heroes: [],
      milestones: [],
      battles: [],
      treasures: [],
      declarations: [],
      totalCount: 0
    };
  }

  const rawQuery = query.trim();
  const q = rawQuery.toLowerCase();
  const qNorm = removeDiacritics(rawQuery);

  // Stopwords in Vietnamese query phrases to ignore for keyword matching
  const stopWords = new Set([
    'la', 'ai', 'la ai', 'ke', 've', 'ke ve', 'nhu', 'the', 'nao', 'the nao', 
    'nhu the nao', 'gi', 'la gi', 'co', 'gi', 'sao', 'tai sao', 'vi sao', 'khi nao',
    'nam', 'cua', 'va', 'trong', 'o', 'tai', 'duoc', 'nhung', 'cac', 'mot', 'cho', 'toi', 'biet'
  ]);

  // Extract meaningful search tokens
  const words = qNorm.split(/\s+/).filter(w => w.length > 1 && !stopWords.has(w));

  const scoreText = (text, boost = 1) => {
    if (!text) return 0;
    const t = String(text).toLowerCase();
    const tNorm = removeDiacritics(String(text));

    let score = 0;
    // Exact substring match
    if (t.includes(q) || tNorm.includes(qNorm)) {
      score += 100 * boost;
    }

    // Token match
    for (const w of words) {
      if (tNorm.includes(w)) {
        score += 15 * boost;
      }
    }
    return score;
  };

  // 1. Search Legendary Heroes
  const matchedHeroes = HEROES_DATA.map(h => {
    let score = 0;
    score += scoreText(h.name, 3.0);
    score += scoreText(h.title, 2.0);
    score += scoreText(h.era, 1.5);
    score += scoreText(h.feats, 1.5);
    score += scoreText(h.badge, 1.2);
    score += scoreText(h.weapon, 1.0);
    score += scoreText(h.quote, 1.0);
    score += scoreText(h.longDesc, 0.8);
    return { ...h, type: 'hero', typeLabel: 'Anh Hùng Tiêu Biểu', sectionId: 'heroes', _score: score };
  }).filter(h => h._score > 0)
    .sort((a, b) => b._score - a._score);

  // 2. Search Battles
  const matchedBattles = BATTLES_DATA.map(b => {
    let score = 0;
    score += scoreText(b.name, 3.0);
    score += scoreText(b.period, 2.0);
    score += scoreText(b.commander, 2.5);
    score += scoreText(b.tactic, 1.5);
    score += scoreText(b.result, 1.5);
    score += scoreText(b.description, 1.0);
    return {
      ...b,
      title: b.name,
      desc: b.description,
      badge: "Chiến Công Hiển Hách",
      type: 'battle',
      typeLabel: 'Chiến Công Hiển Hách',
      sectionId: 'battles',
      _score: score
    };
  }).filter(b => b._score > 0)
    .sort((a, b) => b._score - a._score);

  // 3. Search Timeline Milestones
  const matchedMilestones = [];
  HISTORICAL_ERAS.forEach(era => {
    era.details.forEach(m => {
      let score = 0;
      score += scoreText(m.title, 3.0);
      score += scoreText(m.year, 2.0);
      score += scoreText(m.location, 1.5);
      score += scoreText(m.desc, 1.0);
      score += scoreText(m.significance, 1.2);
      score += scoreText(era.name, 1.5);

      if (score > 0) {
        matchedMilestones.push({
          ...m,
          name: m.title,
          eraName: era.name,
          eraPeriod: era.period,
          badge: era.badge || "Mốc Lịch Sử",
          type: 'milestone',
          typeLabel: 'Cột Mốc Lịch Sử',
          sectionId: 'timeline',
          _score: score
        });
      }
    });
  });
  matchedMilestones.sort((a, b) => b._score - a._score);

  // 4. Search UNESCO Treasures & Heritages
  const matchedTreasures = TREASURES_DATA.map(t => {
    let score = 0;
    score += scoreText(t.name, 3.0);
    score += scoreText(t.period, 1.5);
    score += scoreText(t.category, 1.5);
    score += scoreText(t.location, 1.5);
    score += scoreText(t.desc, 1.0);
    score += scoreText(t.badge, 1.2);
    return {
      ...t,
      title: t.name,
      type: 'treasure',
      typeLabel: 'Di Sản UNESCO',
      sectionId: 'treasures',
      _score: score
    };
  }).filter(t => t._score > 0)
    .sort((a, b) => b._score - a._score);

  // 5. Search Declarations of Independence
  const matchedDeclarations = DECLARATIONS_DATA.map(d => {
    let score = 0;
    score += scoreText(d.title, 3.0);
    score += scoreText(d.author, 2.5);
    score += scoreText(d.year, 2.0);
    score += scoreText(d.excerpt, 1.5);
    score += scoreText(d.translation, 1.2);
    score += scoreText(d.context, 1.0);
    return {
      ...d,
      name: d.title,
      desc: d.excerpt,
      type: 'declaration',
      typeLabel: 'Tuyên Ngôn Độc Lập',
      sectionId: 'declarations',
      _score: score
    };
  }).filter(d => d._score > 0)
    .sort((a, b) => b._score - a._score);

  const totalCount = matchedHeroes.length + 
                     matchedMilestones.length + 
                     matchedBattles.length + 
                     matchedTreasures.length + 
                     matchedDeclarations.length;

  return {
    heroes: matchedHeroes,
    milestones: matchedMilestones,
    battles: matchedBattles,
    treasures: matchedTreasures,
    declarations: matchedDeclarations,
    totalCount
  };
}
