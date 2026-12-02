/* Bibliography. The Guide is the primary source for every note; page
   numbers are the printed page numbers of the 2010 edition. */

export const BOOK = {
  author: 'Lilly, S.J.',
  year: 2010,
  title: 'Arborists’ Certification Study Guide',
  publisher: 'International Society of Arboriculture, Champaign, IL',
  isbn: '978-1-881956-69-3',
  url: 'https://www.isa-arbor.com',
};

export function bookRef() {
  return `${BOOK.author} ${BOOK.year}. ${BOOK.title}. ${BOOK.publisher}. ISBN ${BOOK.isbn}.`;
}

/* Printed pages that were blank in the scan this release was built from.
   Notes on these pages were written from the Guide's table of contents
   and index; the app marks them "verify". */
const GAPS = [[20, 21], [34, 35], [52, 53], [67, 67], [80, 81], [94, 95], [99, 110], [114, 115], [127, 136],
  [142, 157], [176, 177], [196, 197], [214, 215], [220, 225], [231, 231], [249, 249], [270, 271], [296, 298]];
export function isGap(p) { return GAPS.some(([a, b]) => p >= a && p <= b); }

/* "Other Recommended Resources", Guide pp. v–vii, plus the per-chapter
   "Other Sources of Information" lists. */
export const REFS = {
  harris: 'Harris, R.W., J.R. Clark, and N.P. Matheny. 2004. Arboriculture: Integrated Management of Landscape Trees, Shrubs, and Vines. 4th ed. Prentice Hall, Upper Saddle River, NJ.',
  shigo: 'Shigo, A.L. 1986. A New Tree Biology. Shigo and Trees, Associates, Durham, NH.',
  isaBio: 'International Society of Arboriculture. 2003. Introduction to Arboriculture: Tree Biology (CD). ISA, Champaign, IL.',
  dirr: 'Dirr, M.A. 2009. Manual of Woody Landscape Plants. 6th ed. Stipes Publishing, Champaign, IL.',
  isaId: 'International Society of Arboriculture. 2005. Introduction to Arboriculture: Tree Identification & Selection (CD). ISA, Champaign, IL.',
  isaSoil: 'International Society of Arboriculture. 2008. Introduction to Arboriculture: Soil & Water (CD). ISA, Champaign, IL.',
  urban: 'Urban, J. 2008. Up By Roots: Healthy Soils and Trees in the Built Environment. ISA, Champaign, IL.',
  costello03: 'Costello, L.R., E.J. Perry, N.P. Matheny, J.M. Henry, and P.M. Geisel. 2003. Abiotic Disorders of Landscape Plants: A Diagnostic Guide. University of California, Davis, CA.',
  a300p2: 'Tree Care Industry Association. 2004. ANSI A300 (Part 2) — Fertilization. TCIA, Londonderry, NH.',
  isaMaint: 'International Society of Arboriculture. 2006. Introduction to Arboriculture: Tree Maintenance (CD). ISA, Champaign, IL.',
  bmpFert: 'International Society of Arboriculture. 2007. Best Management Practices: Tree and Shrub Fertilization. ISA, Champaign, IL.',
  z60: 'American Nursery & Landscape Association. 2004. American National Standard for Nursery Stock (ANSI Z60.1-2004). ANLA, Washington, DC.',
  a300p6: 'Tree Care Industry Association. 2005. ANSI A300 (Part 6) — Transplanting. TCIA, Londonderry, NH.',
  bmpPlant: 'International Society of Arboriculture. 2006. Best Management Practices: Tree Planting. ISA, Champaign, IL.',
  isaPlant: 'International Society of Arboriculture. 2006. Introduction to Arboriculture: Planting & Early Care (CD). ISA, Champaign, IL.',
  watson97: 'Watson, G.W., and E.B. Himelick. 1997. Principles and Practice of Planting Trees and Shrubs. ISA, Champaign, IL.',
  a300p1: 'Tree Care Industry Association. 2008. ANSI A300 (Part 1) — Pruning. TCIA, Londonderry, NH.',
  bmpPrune: 'International Society of Arboriculture. 2008. Best Management Practices: Tree Pruning. Rev. ed. ISA, Champaign, IL.',
  gilman: 'Gilman, E.F. 2002. An Illustrated Guide to Pruning. 2nd ed. Delmar Publishers, Albany, NY.',
  costello00: 'Costello, L.R. 2000. Training Young Trees for Structure and Form (DVD and booklet). University of California Cooperative Extension, Davis, CA.',
  isaPrune: 'International Society of Arboriculture. 2005. Introduction to Arboriculture: Tree Pruning (CD). ISA, Champaign, IL.',
  bmpUtil: 'International Society of Arboriculture. 2004. Best Management Practices: Utility Pruning of Trees. ISA, Champaign, IL.',
  a300p3: 'Tree Care Industry Association. 2006. ANSI A300 (Part 3) — Supplemental Support Systems. TCIA, Londonderry, NH.',
  a300p4: 'Tree Care Industry Association. 2008. ANSI A300 (Part 4) — Lightning Protection Systems. TCIA, Londonderry, NH.',
  bmpSupport: 'International Society of Arboriculture. 2007. Best Management Practices: Tree Support Systems. ISA, Champaign, IL.',
  bmpLight: 'International Society of Arboriculture. 2008. Best Management Practices: Tree Lightning Protection Systems. ISA, Champaign, IL.',
  isaDiag: 'International Society of Arboriculture. 2005. Introduction to Arboriculture: Diagnosis & Disorders (CD). ISA, Champaign, IL.',
  johnson: 'Johnson, W.T., and H.H. Lyon. 1991. Insects That Feed on Trees and Shrubs. 2nd ed. Comstock Publishing Associates, Ithaca, NY.',
  lloyd: 'Lloyd, J. (Editor). 1997. Plant Health Care for Woody Ornamentals. University of Illinois and ISA, Urbana and Champaign, IL.',
  sinclair: 'Sinclair, W.A., H.H. Lyon, and W.T. Johnson. 2005. Diseases of Trees and Shrubs. 2nd ed. Comstock Publishing Associates, Ithaca, NY.',
  bmpIpm: 'International Society of Arboriculture. 2007. Best Management Practices: Integrated Pest Management. ISA, Champaign, IL.',
  isaPhc: 'International Society of Arboriculture. 2007. Introduction to Arboriculture: Plant Health Care (CD). ISA, Champaign, IL.',
  isaRisk: 'International Society of Arboriculture. 2008. Introduction to Arboriculture: Risk Assessment & Tree Protection (CD). ISA, Champaign, IL.',
  luley: 'Luley, C.J. 2005. Wood Decay Fungi Common to Urban Living Trees in the Northeast and Central United States. Urban Forestry LLC, Naples, NY.',
  matheny94: 'Matheny, N.P., and J.R. Clark. 1994. A Photographic Guide to the Evaluation of Hazard Trees in Urban Areas. 2nd ed. ISA, Champaign, IL.',
  merullo: 'Merullo, V.D., and M.J. Valentine. 1992. Arboriculture and the Law. ISA, Champaign, IL.',
  schwarze: 'Schwarze, F.W.M.R. 2008. Diagnosis and Prognosis of the Development of Wood Decay in Urban Trees. ENSPEC, Rowville, VIC, Australia.',
  a300p5: 'Tree Care Industry Association. 2005. ANSI A300 (Part 5) — Management of Trees and Shrubs During Site Planning, Site Development, and Construction. TCIA, Londonderry, NH.',
  bmpConst: 'International Society of Arboriculture. 2008. Best Management Practices: Managing Trees During Construction. ISA, Champaign, IL.',
  matheny98: 'Matheny, N.P., and J.R. Clark. 1998. Trees and Development: A Technical Guide to Preservation of Trees During Land Development. ISA, Champaign, IL.',
  bmpInv: 'International Society of Arboriculture. 2006. Best Management Practices: Tree Inventories. ISA, Champaign, IL.',
  matheny08: 'Matheny, N.P., and J.R. Clark. 2008. Municipal Specialist Certification Study Guide. ISA, Champaign, IL.',
  schwab: 'Schwab, J.C. (General Editor). 2009. Planning the Urban Forest: Ecology, Economy, and Community Development. American Planning Association, Chicago, IL.',
  z133: 'International Society of Arboriculture. 2006. American National Standard for Arboricultural Operations — Safety Requirements (ANSI Z133). ISA, Champaign, IL.',
  amChain: 'International Society of Arboriculture. 1997. ArborMaster Training Series III: Chainsaw Safety, Maintenance, and Cutting Techniques (DVD and workbook). ISA, Champaign, IL.',
  isaSafety: 'International Society of Arboriculture. 2004. Introduction to Arboriculture: Tree Worker Safety (CD). ISA, Champaign, IL.',
  ground: 'Tree Care Industry Association and ISA. 2000. Basic Training for Ground Operations in Tree Care (DVD and workbook). TCIA and ISA.',
  tailgate: 'Tree Care Industry Association. 2007. Tailgate Safety. 5th ed. TCIA, Londonderry, NH.',
  amClimb: 'International Society of Arboriculture. 1997. ArborMaster Training Series I: Climbing Techniques (DVD and workbooks). ISA, Champaign, IL.',
  rigging: 'International Society of Arboriculture. 2001. The Art and Science of Practical Rigging (DVD and book). ISA, Champaign, IL.',
  knots: 'International Society of Arboriculture. 2006. Arborists’ Knots for Climbing and Rigging (DVD and workbook). ISA, Champaign, IL.',
  climbers: 'International Society of Arboriculture and Tree Care Industry Association. 1999. Basic Training for Tree Climbers (DVD and workbooks). ISA and TCIA.',
  lilly05: 'Lilly, S. 2005. Tree Climbers’ Guide. 3rd ed. ISA, Champaign, IL.',
  pallardy: 'Pallardy, S.G. 2008. Physiology of Woody Plants. 3rd ed. Academic Press, Burlington, MA.',
  broschat: 'Broschat, T.K., and A.W. Meerow. 2000. Ornamental Palm Horticulture. University of Florida Press, Gainesville, FL.',
  jepson: 'Jepson, J. 2000. The Tree Climber’s Companion. 2nd ed. Beaver Tree Publishing, Longville, MN.',
};

/* Web sources. Used to (1) draw a diagram precisely, (2) fill topics whose
   Guide pages were blank in our scan, and (3) map the app to the current
   ISA exam. Every entry links straight to the source document. Accessed
   2026-12-02. */
export const WEB = {
  outline: { short: 'ISA Exam Outline 2022', text: 'International Society of Arboriculture. 2022. ISA Certified Arborist Examination Outline (based on Job Task Analysis 2022).', url: 'https://www.isa-arbor.com/Portals/0/Assets/PDF/Certification-Applications/Cert-Exam-Outline-CA.pdf' },
  tagPlanting: { short: 'ISA · New Tree Planting', text: 'International Society of Arboriculture. 2021. New Tree Planting (TreesAreGood consumer brochure).', url: 'https://www.treesaregood.org/Portals/0/TreesAreGood_New%20Tree%20Planting_0621.pdf' },
  tagMature: { short: 'ISA · Mature Tree Care', text: 'International Society of Arboriculture. 2021. Mature Tree Care (TreesAreGood consumer brochure).', url: 'https://www.treesaregood.org/Portals/0/TreesAreGood_Mature%20Tree%20Care_0721.pdf' },
  tagPruneMature: { short: 'ISA · Pruning Mature Trees', text: 'International Society of Arboriculture. Pruning Mature Trees (TreesAreGood consumer brochure).', url: 'https://www.treesaregood.org/Portals/0/siteContent/pdf/Web%20TAG%20brochures/TAG_CBweb_Pruning%20Mature%20Trees_v3.pdf' },
  tagPalms: { short: 'ISA · Palms', text: 'International Society of Arboriculture. 2021. Palms (TreesAreGood consumer brochure).', url: 'https://www.treesaregood.org/Portals/0/TreesAreGood_Palms_0321.pdf' },
  tagConstruction: { short: 'ISA · Avoiding Damage During Construction', text: 'International Society of Arboriculture. 2021. Avoiding Tree Damage During Construction (TreesAreGood consumer brochure).', url: 'https://www.treesaregood.org/Portals/0/TreesAreGood_Avoid%20Damage%20During%20Construction_0721.pdf' },
  tagTreatConstr: { short: 'ISA · Treating Construction Damage', text: 'International Society of Arboriculture. Treatment of Trees Damaged by Construction (TreesAreGood consumer brochure).', url: 'https://www.treesaregood.org/Portals/0/siteContent/pdf/Web%20TAG%20brochures/TAG_CBweb_Treat%20Tree%20Damage%20Constr_v3.pdf' },
  tagRisk: { short: 'ISA · Recognizing Tree Risk', text: 'International Society of Arboriculture. 2021. Recognizing Tree Risk (TreesAreGood consumer brochure).', url: 'https://www.treesaregood.org/Portals/0/TreesAreGood_Recognizing%20Tree%20Risk_0721.pdf' },
  psuDiag: { short: 'Penn State Ext. · Plant Diagnostics', text: 'Abbey, T. Overview of Plant Diagnostics. Penn State Extension (updated 2025).', url: 'https://extension.psu.edu/overview-of-plant-diagnostics' },
  purdueSupport: { short: 'Purdue Ext. · Cabling & Bracing', text: 'Purcell, L. Large Tree Cabling and Bracing. FNR-550-W. Purdue University Extension.', url: 'https://www.extension.purdue.edu/extmedia/fnr/fnr-550-w.pdf' },
  clemsonLightning: { short: 'Clemson HGIC · Lightning and Trees', text: 'Polomski, R.F. 2022. Lightning and Trees. Clemson Cooperative Extension, Home & Garden Information Center.', url: 'https://hgic.clemson.edu/lightning-and-trees/' },
  ncsuTPZ: { short: 'NC State Ext. · Construction & Tree Protection', text: 'NC State Extension. Construction and Tree Protection. North Carolina State University.', url: 'https://content.ces.ncsu.edu/construction-and-tree-protection' },
  usdaTexture: { short: 'USDA Soil Survey Manual', text: 'Soil Science Division Staff. 2017. Soil Survey Manual. USDA Handbook 18. U.S. Department of Agriculture, Washington, DC. (Soil texture class boundaries.)', url: 'https://www.nrcs.usda.gov/resources/guides-and-instructions/soil-survey-manual' },
};
/* Kept for older code paths. */
export const EXTRA = WEB;

/* A link that finds any printed reference in library catalogues. */
export const catalogUrl = text => {
  const author = text.split(/[,.]/)[0];
  const m = text.match(/\d{4}\.\s*(.+?)\.(\s|$)/);
  const title = (m ? m[1] : text).replace(/\(.*?\)/g, '').replace(/[—–]/g, ' ').trim();
  return `https://search.worldcat.org/search?q=${encodeURIComponent(`${title} ${author}`)}`;
};
export const BOOK_URL = 'https://search.worldcat.org/search?q=bn%3A9781881956693';

/* Chapter "Other Sources of Information" lists. Chapters 8 and 9 were
   blank in the scan, so their lists are the matching titles from the
   Guide's general resource list (pp. v–vii). */
export const CHAPTER_REFS = {
  1: ['harris', 'isaBio', 'shigo'],
  2: ['dirr', 'isaId'],
  3: ['harris', 'isaSoil', 'urban'],
  4: ['costello03', 'harris', 'isaSoil'],
  5: ['a300p2', 'harris', 'isaMaint', 'bmpFert'],
  6: ['z60', 'dirr', 'isaId'],
  7: ['a300p6', 'harris', 'bmpPlant', 'isaPlant', 'watson97'],
  8: ['a300p1', 'bmpPrune', 'gilman', 'costello00', 'isaPrune', 'bmpUtil'],
  9: ['a300p3', 'a300p4', 'bmpSupport', 'bmpLight'],
  10: ['costello03', 'harris', 'isaDiag', 'johnson', 'lloyd', 'sinclair'],
  11: ['bmpIpm', 'isaPhc', 'lloyd'],
  12: ['isaRisk', 'luley', 'matheny94', 'merullo', 'schwarze'],
  13: ['a300p5', 'bmpConst', 'isaRisk', 'matheny98'],
  14: ['bmpInv', 'matheny08', 'schwab'],
  15: ['z133', 'amChain', 'isaSafety', 'ground', 'tailgate'],
  16: ['z133', 'amClimb', 'rigging', 'isaSafety', 'knots', 'climbers', 'lilly05'],
};
export const CHAPTER_REFS_FROM_LIST = new Set([8, 9]);
