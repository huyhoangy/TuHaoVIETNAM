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
 * Global search across all historical datasets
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

  const q = query.trim().toLowerCase();
  const qNorm = removeDiacritics(query.trim());

  const matchText = (text) => {
    if (!text) return false;
    const t = String(text).toLowerCase();
    const tNorm = removeDiacritics(String(text));
    return t.includes(q) || tNorm.includes(qNorm);
  };

  // 1. Search Legendary Heroes
  const matchedHeroes = HEROES_DATA.filter(h => 
    matchText(h.name) ||
    matchText(h.title) ||
    matchText(h.era) ||
    matchText(h.feats) ||
    matchText(h.badge) ||
    matchText(h.weapon) ||
    matchText(h.quote) ||
    matchText(h.longDesc)
  ).map(h => ({ 
    ...h, 
    type: 'hero', 
    typeLabel: 'Anh Hùng Tiêu Biểu',
    sectionId: 'heroes'
  }));

  // 2. Search Timeline Milestones
  const matchedMilestones = [];
  HISTORICAL_ERAS.forEach(era => {
    era.details.forEach(m => {
      if (
        matchText(m.title) ||
        matchText(m.desc) ||
        matchText(m.year) ||
        matchText(m.location) ||
        matchText(m.significance) ||
        matchText(era.name) ||
        matchText(era.badge)
      ) {
        matchedMilestones.push({
          ...m,
          name: m.title,
          eraName: era.name,
          eraPeriod: era.period,
          badge: era.badge || "Mốc Lịch Sử",
          type: 'milestone',
          typeLabel: 'Cột Mốc Lịch Sử',
          sectionId: 'timeline'
        });
      }
    });
  });

  // 3. Search Battles
  const matchedBattles = BATTLES_DATA.filter(b => 
    matchText(b.name) ||
    matchText(b.period) ||
    matchText(b.commander) ||
    matchText(b.tactic) ||
    matchText(b.result) ||
    matchText(b.description)
  ).map(b => ({
    ...b,
    title: b.name,
    desc: b.description,
    badge: "Chiến Công Hiển Hách",
    type: 'battle',
    typeLabel: 'Chiến Công Hiển Hách',
    sectionId: 'battles'
  }));

  // 4. Search UNESCO Treasures & Heritages
  const matchedTreasures = TREASURES_DATA.filter(t => 
    matchText(t.name) ||
    matchText(t.period) ||
    matchText(t.category) ||
    matchText(t.location) ||
    matchText(t.desc) ||
    matchText(t.badge)
  ).map(t => ({
    ...t,
    title: t.name,
    type: 'treasure',
    typeLabel: 'Di Sản UNESCO',
    sectionId: 'treasures'
  }));

  // 5. Search Declarations of Independence
  const matchedDeclarations = DECLARATIONS_DATA.filter(d => 
    matchText(d.title) ||
    matchText(d.author) ||
    matchText(d.year) ||
    matchText(d.excerpt) ||
    matchText(d.translation) ||
    matchText(d.context)
  ).map(d => ({
    ...d,
    name: d.title,
    desc: d.excerpt,
    type: 'declaration',
    typeLabel: 'Tuyên Ngôn Độc Lập',
    sectionId: 'declarations'
  }));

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
