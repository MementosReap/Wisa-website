import * as THREE from 'three';
// If the page already fell back to the plain site (slow connection), stay out of the way.
if (!document.documentElement.classList.contains('has-intro')) await new Promise(() => {});
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

/* ------------------------------------------------------------------ language */
const LANGS = { en: 'en', id: 'id', zh: 'zh-Hans' };
// The intro sits at the top of each language page; the page tells it its language and the path to the site root.
const INTRO = document.getElementById('intro');
const ROOT = INTRO.dataset.root || '';
const LANG = LANGS[INTRO.dataset.lang] ? INTRO.dataset.lang : 'en';
const failIntro = () => { document.documentElement.classList.remove('has-intro'); window.__introReady = true; };
const Q = LANG === 'en' ? '' : `?lang=${LANG}`;
const PAGE = { en: '', id: 'id/', zh: 'zh/' };
const TXT = {
  en: {
    title: 'Wisa Multi Solusi | Strategic Partnerships & Seafood Supply',
    desc: 'PT. Wisa Multi Solusi is a Jakarta company building strategic partnerships, with a frozen seafood catalogue, import services and project work in textile, VCL protective wrapping and cold storage.',
    nav: ['About', 'Catalogue', 'Services', 'See more'], lang: 'Choose language', logo: 'Wisa Multi Solusi, main website',
    wa: 'WhatsApp', cat: 'View catalogue', s1pill: 'Our services', s2pill: 'Ask for prices', s2pill2: 'See more', s3pill: 'Contact us', full: 'Full website', cue: 'Keep scrolling to see everything we do',
    since: 'SINCE', switchLabel: 'Switch between partners and solutions',
    hero: [{ word: 'PARTNERS', copy: ['PT. Wisa Multi Solusi turns business challenges into high-value', 'partnerships, connecting local businesses with global opportunities.'] },
           { word: 'SOLUTIONS', copy: ['Integrated solutions from sourcing to shelf: import, strategic', 'alliances, growth marketing and retail distribution.'] }],
    s1: { outline: ['PARTNER.', 'SOURCE.', 'SCALE.'], solid: ['Multi', 'Solusi'],
          stats: [['Founded in', 'Jakarta'], ['Core service', 'lines'], ['Project', 'sectors'], ['Retail', 'clients']],
          copy: 'PT. Wisa Multi Solusi, founded on 15 May 2024 in Jakarta, is a trusted bridge between domestic markets and international trade. We turn operational challenges into structured, high-value collaborations and are building a platform that connects local businesses with global opportunities.',
          copyM: 'Founded on 15 May 2024 in Jakarta, we are a trusted bridge between domestic markets and international trade, connecting local businesses with global opportunities.',
          clients: 'CLIENTS', vision: 'OUR VISION', office: 'OFFICE', officeV: 'Citicon Tower, 10th floor, Jakarta',
          visionT: 'To become a key enabler in the regional business ecosystem, creating scalable ventures, strong partnerships and long-term value across industries.' },
    s2: { outline: ['FRESH,', 'FROZEN,', 'READY.'], copy: ['Tuna, tongkol, squid and reef fish, frozen and packed', 'to order. Message us for sizes, stock and prices.'] },
    s3: { outline: ['ONE PARTNER', 'FROM SOURCE', 'TO SHELF.'], solid: ["Let's", 'Talk'],
          blurbs: [['TRADE & IMPORT', 'Sourcing and import', 'from China to Indonesia.'], ['STRATEGIC ALLIANCES', 'Structured partnerships', 'built for shared growth.'],
                   ['GROWTH & MARKETING', 'Brand positioning that', 'delivers measurable growth.'], ['RETAIL & DISTRIBUTION', 'New retail channels and', 'distribution networks.'], ['WEBSITES & DIGITAL', 'Websites, catalogues and', 'digital marketing.']] },
    chips: { office: 'Jakarta office', city: 'Jakarta', team: 'On site', vcl: 'VCL wrap #2', textile: 'Textile', cold: 'Cold storage', web: 'Websites' },
    sr: { hero: 'PT. Wisa Multi Solusi', about: 'About PT. Wisa Multi Solusi', cat: 'Seafood catalogue', svc: 'What we do. Let’s talk.', clients: 'Clients: Indogrosir and Lotte Grosir.', vision: 'Our vision:' },
    rotate: ['Turn your phone upright', 'This page is designed to be viewed in portrait. Or open one of these instead:', 'Main website', 'Photo archive'],
    waGeneral: 'Hello PT. Wisa Multi Solusi, I would like to ask about your services.\n\nName:\nCompany:\nInquiry:',
    waCatalog: 'Hello PT. Wisa Multi Solusi, I would like to ask about your seafood catalogue.\n\nProduct:\nQuantity:\nDelivery location:',
  },
  id: {
    title: 'Wisa Multi Solusi | Kemitraan Strategis & Pasokan Hasil Laut',
    desc: 'PT. Wisa Multi Solusi adalah perusahaan di Jakarta yang membangun kemitraan strategis, dengan katalog hasil laut beku, layanan impor, serta proyek tekstil, pembungkusan VCL, dan gudang beku.',
    nav: ['Tentang', 'Katalog', 'Layanan', 'Selengkapnya'], lang: 'Pilih bahasa', logo: 'Wisa Multi Solusi, situs utama',
    wa: 'WhatsApp', cat: 'Lihat katalog', s1pill: 'Layanan kami', s2pill: 'Tanya harga', s2pill2: 'Selengkapnya', s3pill: 'Hubungi kami', full: 'Situs lengkap', cue: 'Gulir terus untuk melihat semua yang kami kerjakan',
    since: 'SEJAK', switchLabel: 'Ganti antara mitra dan solusi',
    hero: [{ word: 'MITRA', copy: ['PT. Wisa Multi Solusi mengubah tantangan bisnis menjadi kemitraan', 'bernilai tinggi, menghubungkan bisnis lokal dengan peluang global.'] },
           { word: 'SOLUSI', copy: ['Solusi terintegrasi dari sumber hingga rak: impor, aliansi strategis,', 'pemasaran pertumbuhan, dan distribusi ritel.'] }],
    s1: { outline: ['MITRA.', 'PASOK.', 'TUMBUH.'], solid: ['Multi', 'Solusi'],
          stats: [['Berdiri di', 'Jakarta'], ['Lini layanan', 'utama'], ['Sektor', 'proyek'], ['Klien', 'ritel']],
          copy: 'PT. Wisa Multi Solusi, berdiri 15 Mei 2024 di Jakarta, adalah jembatan tepercaya antara pasar domestik dan perdagangan internasional. Kami mengubah tantangan operasional menjadi kolaborasi bernilai tinggi dan menghubungkan bisnis lokal dengan peluang global.',
          copyM: 'Berdiri 15 Mei 2024 di Jakarta, kami adalah jembatan tepercaya antara pasar domestik dan perdagangan internasional, menghubungkan bisnis lokal dengan peluang global.',
          clients: 'KLIEN', vision: 'VISI KAMI', office: 'KANTOR', officeV: 'Citicon Tower lt. 10, Jakarta',
          visionT: 'Menjadi penggerak utama ekosistem bisnis regional, menciptakan usaha yang dapat berkembang, kemitraan yang kuat, dan nilai jangka panjang lintas industri.' },
    s2: { outline: ['SEGAR,', 'BEKU,', 'SIAP.'], copy: ['Tuna, tongkol, cumi, dan ikan karang, dibekukan dan dikemas', 'sesuai pesanan. Hubungi kami untuk ukuran, stok, dan harga.'] },
    s3: { outline: ['SATU MITRA', 'DARI SUMBER', 'KE RAK.'], solid: ['Mari', 'Bicara'],
          blurbs: [['IMPOR & DAGANG', 'Sourcing dan impor', 'dari Tiongkok ke Indonesia.'], ['ALIANSI STRATEGIS', 'Kemitraan terstruktur', 'untuk tumbuh bersama.'],
                   ['PEMASARAN', 'Positioning merek yang', 'memberi hasil terukur.'], ['RITEL & DISTRIBUSI', 'Saluran ritel dan', 'jaringan distribusi baru.'], ['WEBSITE & DIGITAL', 'Website, katalog, dan', 'pemasaran digital.']] },
    chips: { office: 'Kantor Jakarta', city: 'Jakarta', team: 'Di lapangan', vcl: 'Bungkus VCL #2', textile: 'Tekstil', cold: 'Gudang beku', web: 'Website' },
    sr: { hero: 'PT. Wisa Multi Solusi', about: 'Tentang PT. Wisa Multi Solusi', cat: 'Katalog hasil laut', svc: 'Layanan kami. Mari bicara.', clients: 'Klien: Indogrosir dan Lotte Grosir.', vision: 'Visi kami:' },
    rotate: ['Putar ponsel Anda tegak', 'Halaman ini dirancang untuk tampilan potret. Atau buka salah satu halaman ini:', 'Situs utama', 'Arsip foto'],
    waGeneral: 'Halo PT. Wisa Multi Solusi, saya ingin bertanya mengenai layanan Anda.\n\nNama:\nPerusahaan:\nKebutuhan:',
    waCatalog: 'Halo PT. Wisa Multi Solusi, saya ingin bertanya mengenai katalog hasil laut Anda.\n\nProduk:\nJumlah:\nLokasi pengiriman:',
  },
  zh: {
    title: 'Wisa Multi Solusi | 战略合作与海产品供应',
    desc: 'PT. Wisa Multi Solusi 是一家位于雅加达的公司，致力于建立战略合作关系，提供冷冻海产品目录、进口服务，以及纺织、VCL 包装和冷库项目。',
    nav: ['关于', '目录', '服务', '更多'], lang: '选择语言', logo: 'Wisa Multi Solusi，主网站',
    wa: 'WhatsApp', cat: '查看目录', s1pill: '我们的服务', s2pill: '咨询价格', s2pill2: '查看更多', s3pill: '联系我们', full: '完整网站', cue: '继续向下滚动，了解我们的全部业务',
    since: '成立于', switchLabel: '切换合作伙伴与解决方案',
    hero: [{ word: '合作伙伴', copy: ['PT. Wisa Multi Solusi 将商业挑战转化为高价值的合作关系，', '连接本地企业与全球机遇。'] },
           { word: '综合方案', copy: ['从采购到上架的综合解决方案：', '进口、战略联盟、增长营销与零售分销。'] }],
    s1: { outline: ['合作', '采购', '成长'], solid: ['Multi', 'Solusi'],
          stats: [['成立于', '雅加达'], ['核心', '业务线'], ['项目', '领域'], ['零售', '客户']],
          copy: 'PT. Wisa Multi Solusi 于2024年5月15日在雅加达成立，是连接国内市场与国际贸易的可靠桥梁。我们将运营挑战转化为结构化、高价值的合作，并致力于打造连接本地企业与全球机遇的平台。',
          copyM: '2024年5月15日成立于雅加达，我们是连接国内市场与国际贸易的可靠桥梁，帮助本地企业对接全球机遇。',
          clients: '客户', vision: '我们的愿景', office: '办公室', officeV: '雅加达 Citicon Tower 10楼',
          visionT: '成为区域商业生态系统的重要推动者，跨行业创造可扩展的业务、稳固的合作关系和长期价值。' },
    s2: { outline: ['新鲜', '冷冻', '现货'], copy: ['金枪鱼、鲣鱼、鱿鱼和礁鱼，按订单冷冻包装。', '欢迎咨询规格、库存和价格。'] },
    s3: { outline: ['一站式', '从采购', '到上架'], solid: ['联系', '我们'],
          blurbs: [['贸易与进口', '从中国到印度尼西亚的', '采购与进口。'], ['战略联盟', '结构化的合作，', '实现共同成长。'],
                   ['增长与营销', '品牌定位，', '带来可衡量的成果。'], ['零售与分销', '新的零售渠道', '与分销网络。'], ['网站与数字营销', '企业网站、产品目录', '与数字营销。']] },
    chips: { office: '雅加达办公室', city: '雅加达', team: '项目现场', vcl: 'VCL 包装 #2', textile: '纺织', cold: '冷库', web: '网站建设' },
    sr: { hero: 'PT. Wisa Multi Solusi', about: '关于 PT. Wisa Multi Solusi', cat: '海产品目录', svc: '我们的服务。联系我们。', clients: '客户：Indogrosir 和 Lotte Grosir。', vision: '我们的愿景：' },
    rotate: ['请竖屏浏览', '本页面为竖屏设计，或打开以下页面：', '主网站', '照片档案'],
    waGeneral: '您好 PT. Wisa Multi Solusi，我想咨询贵公司的服务。\n\n姓名：\n公司：\n咨询内容：',
    waCatalog: '您好 PT. Wisa Multi Solusi，我想咨询贵公司的海产品目录。\n\n产品：\n数量：\n交货地点：',
  },
}[LANG];
const isC = s => /[　-鿿＀-￯]/.test(s);

/* ------------------------------------------------------------------ content */
const WA_NUMBER = '6287886287572';
const WA = { general: TXT.waGeneral, catalog: TXT.waCatalog };
// photos for the floating chips: who we are, the catalogue, what we do
const CHIP_SRC = { office: ROOT + 'assets/img/archive/office.jpg', city: ROOT + 'assets/img/archive/city.jpg', team: ROOT + 'assets/img/archive/vcl-2.jpg',
                   vcl: ROOT + 'assets/img/archive/vcl-1.jpg', web: ROOT + 'assets/img/archive/web-kaya.jpg', textile: ROOT + 'assets/img/archive/textile-1.jpg', cold: ROOT + 'assets/img/archive/cold-1.jpg' };
const CATALOG = [
  ['cucut-air', 'Cucut Air', 'Shark'], ['baby-tuna', 'Baby Tuna', 'Small tuna'], ['tuna-steak', 'Tuna Steak', 'Vacuum-packed'],
  ['tongkol-batik', 'Tongkol Batik', 'Kawakawa'], ['tongkol-lisong', 'Tongkol Lisong', 'Bullet tuna'], ['kue', 'Kue', 'Trevally'],
  ['cumi-ring', 'Cumi Ring', 'Squid rings'], ['cumi-tube', 'Cumi Tube', 'Squid tubes'], ['ikan-ayam-ayam', 'Ikan Ayam Ayam', 'Fillets'],
];
const IMG = s => `${ROOT}assets/img/catalog/${s}.jpg`;

const COL = { stage: '#0A1530', cyan: '#33D0F2', ink: '#EEF3FB', label: '#8FA3C8', divider: '#24335A' };

// two hero states about who the company is (A = partners, default · B = solutions); the W stays white in both
const FL = [
  { word: TXT.hero[0].word, bg: '#0A1530', wordC: '#33D0F2', copyC: '#EEF3FB', badge: '#1550C4', badgeT: '#FFFFFF',
    copy: TXT.hero[0].copy, glass: { color: '#c4f1ff', att: '#1E8FE6', dist: 1.5, em: '#0a64ff' }, wC: '#ffffff' },
  { word: TXT.hero[1].word, bg: '#33D0F2', wordC: '#0A1530', copyC: '#0A1530', badge: '#0A1530', badgeT: '#33D0F2',
    copy: TXT.hero[1].copy, glass: { color: '#d9e3ff', att: '#1550C4', dist: 1.0, em: '#0b2a9e' }, wC: '#ffffff' },
];
const S1_COPY = [TXT.s1.copy];
const S1_COPY_M = [TXT.s1.copyM];
const S1_STATS = [['2024', ...TXT.s1.stats[0]], ['5', ...TXT.s1.stats[1]], ['5', ...TXT.s1.stats[2]], ['2', ...TXT.s1.stats[3]]];
const S1_CLIENTS = [TXT.s1.clients, 'Indogrosir  ·  Lotte Grosir'];
const S1_VISION = [TXT.s1.vision, TXT.s1.visionT];
const S1_OFFICE = [TXT.s1.office, TXT.s1.officeV];
const S2_COPY = TXT.s2.copy;
const BLURBS = TXT.s3.blurbs;

/* ------------------------------------------------------------------ layouts */
const DESK = {
  W: 1440, H: 900,
  logo: { x: 56, cy: 58, cap: 34 },
  nav: { cy: 58, cap: 17, xs: [490, 586, 722, 846] }, langs: { xr: 1238, cy: 58, cap: 13 },
  wa: { x: 1270, cy: 58, w: 114, h: 48, cap: 14 },
  cat: { x: 1208, cy: 775, w: 176, h: 52, cap: 15 },
  word: { w: 1209, cx: 725, cy: 453 },
  badge: { x: 137, y: 252, r: 70 },
  copy0: { x: 55, size: 21, base: [770, 803] },
  s1: { outline: { cap: 118, x: 55, cys: [160, 302, 444], lines: TXT.s1.outline },
        solid: [{ id: 's1a', xr: 1338, cy: 222, cap: 163 }, { id: 's1b', xr: 1388, cy: 417, cap: 160 }],
        stats: { xs: [55, 200, 300, 400], cy: 560, cap: 46, lab: [604, 621], size: 13 },
        copy: { x: 55, size: 18, base: [704], lead: 29, wrap: 660 },
        clients: { x: 55, y: 848, size: 15 },
        vision: { x: 925, y: 566, size: 18, base: 602, lead: 29, wrap: 455 }, office: { x: 925, y: 724, size: 15 },
        pill: { x: 925, cy: 772, w: 176, h: 52, cap: 15 } },
  s2: { outline: { cap: 124, x: 55, cys: [203, 354, 506], lines: TXT.s2.outline },
        copy: { x: 55, size: 20, base: [686, 721] }, card: { x: 763, cy: 453, w: 622, h: 555, r: 40, label: 17 },
        pill: { x: 55, cy: 800, w: 176, h: 52, cap: 15 }, pill2: { x: 245, cy: 800, w: 176, h: 52, cap: 15 } },
  s3: { outline: { cap: 124, x: 55, cys: [177, 321, 456], lines: TXT.s3.outline },
        solid: [{ id: 's3a', xr: 1384, cy: 244, cap: 132 }, LANG === 'en' ? { id: 's3b', xl: 1036, cy: 401, cap: 139 } : { id: 's3b', xr: 1384, cy: 401, cap: 139 }],
        blurbs: { xs: [55, 305, 912, 1162], title: 587, body: [618, 647], size: 16, tsize: 13, div: [280, 888, 1140], dy: [572, 664], fifth: { x: 912, title: 742, body: [773, 802] } },
        pill: { x: 1226, cy: 760, w: 158, h: 50, cap: 14 }, foot: { x: 55, y: 860 } },
  tile: { side: 330, cx: 720, cy: 450 },
  objs: [
    [0, 'chip', 'office', 880, 220, 205, -0.2, 1],
    [1, 'chip', 'team', 790, 148, 200, 0.12, 1.5],
    [1, 'bead', 0, 668, 92, 40, 0, 1.5], [1, 'bead', 0, 884, 268, 44, 1.2, 1.5], [1, 'bead', 0, 1162, 776, 40, 2, 1.5],
    [1, 'chip', 'city', 1295, 792, 140, 0.1, 1.5],
    [2, 'chip', 'kue', 568, 800, 150, 0.1, 1.5], [2, 'chip', 'cumi-tube', 1290, 92, 130, -0.15, 1.5],
    [2, 'bead', 0, 1208, 772, 44, 0.3, 1.5],
    [3, 'chip', 'vcl', 905, 128, 170, -0.22, 1.5], [3, 'chip', 'textile', 404, 770, 200, 0.18, 1.5], [3, 'chip', 'cold', 700, 772, 150, -0.1, 1.5], [3, 'chip', 'web', 1120, 82, 140, 0.14, 1.5],
    [3, 'bead', 0, 187, 786, 32, 0, 1.5],
  ],
};
// Phones: designed for the visible part of a phone browser (390 x 700). On taller screens the
// vertical positions spread out (SY) while sizes follow the width (S), so nothing shrinks.
const MOB = {
  W: 390, H: 700, mobile: true,
  logo: { x: 20, cy: 30, cap: 20 },
  nav: null, langs: { xr: 266, cy: 30, cap: 11 },
  wa: { x: 280, cy: 30, w: 90, h: 34, cap: 12 },
  cat: { x: 20, cy: 662, w: 160, h: 42, cap: 13 },
  word: { w: 350, cx: 195, cy: 380, maxH: 100 },
  badge: { x: 322, y: 196, r: 34 },
  copy0: { x: 20, size: 15.5, base: [540], lead: 23, wrap: 350 },
  s1: { outline: { cap: 40, x: 20, cys: [70, 118, 166], lines: TXT.s1.outline },
        solid: [{ id: 's1a', xr: 370, cy: 490, cap: 44 }, { id: 's1b', xr: 370, cy: 540, cap: 44 }],
        stats: { xs: [20, 112, 204, 296], cy: 222, cap: 26, lab: [250, 263], size: 10.5 },
        copy: { x: 20, size: 13.5, base: [586], lead: 18.5, wrap: 350, mob: true }, pill: { x: 20, cy: 680, w: 150, h: 32, cap: 12 } },
  s2: { outline: { cap: 42, x: 20, cys: [62, 112, 162], lines: TXT.s2.outline },
        copy: { x: 20, size: 14, base: [218], lead: 20, wrap: 350 }, card: { x: 20, cy: 445, w: 350, h: 280, r: 24, label: 11 },
        pill: { x: 20, cy: 632, w: 150, h: 38, cap: 13 }, pill2: { x: 185, cy: 632, w: 150, h: 38, cap: 13 } },
  s3: { outline: { cap: 38, x: 20, cys: [56, 100, 144], lines: TXT.s3.outline },
        solid: [{ id: 's3a', xr: 370, cy: 222, cap: 46 }, { id: 's3b', xr: 370, cy: 272, cap: 46 }],
        blurbs: { xs: [20, 205], titles: [488, 554, 620], size: 12.5, tsize: 10, lead: 16 },
        pill: { x: 20, cy: 642, w: 150, h: 36, cap: 12 } },
  tile: { side: 165, cx: 195, cy: 380 },
  objs: [
    [0, 'chip', 'office', 88, 222, 104, -0.2, 1],
    [1, 'chip', 'team', 318, 62, 92, 0.12, 1.5], [1, 'bead', 0, 40, 300, 20, 0, 1.5], [1, 'bead', 0, 352, 290, 22, 1.2, 1.5],
    [1, 'bead', 0, 48, 455, 22, 2, 1.5], [1, 'chip', 'city', 330, 400, 84, 0.1, 1.5],
    [2, 'bead', 0, 360, 672, 20, 0, 1.5],
    [3, 'chip', 'vcl', 66, 236, 84, -0.2, 1.5], [3, 'chip', 'web', 160, 222, 70, 0.14, 1.5], [3, 'chip', 'textile', 334, 400, 74, 0.12, 1.5],
    [3, 'bead', 0, 44, 440, 20, 0, 1.5],
  ],
};

/* ------------------------------------------------------------------ helpers */
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = s => INTRO.querySelector(s);
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const easeIn = t => t * t * t;
const easeOut = t => 1 - Math.pow(1 - t, 3);
const easeInOut = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const DPR = Math.min(matchMedia('(pointer: coarse)').matches ? 1.75 : 2, window.devicePixelRatio || 1);   // phones: a little lighter
const loadImg = src => new Promise((res, rej) => { const i = new Image(); i.crossOrigin = 'anonymous'; i.onload = () => res(i); i.onerror = rej; i.src = src; });
const waHref = k => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(WA[k])}`;
INTRO.querySelectorAll('[data-wa]').forEach(a => a.href = waHref(a.dataset.wa));
// page text in the chosen language
INTRO.querySelectorAll('.navlink').forEach((a, i) => { a.textContent = TXT.nav[i]; });
$('#nav-arch').href = ROOT + 'archive/' + Q;
$('#langs').setAttribute('aria-label', TXT.lang);
INTRO.querySelectorAll('#langs a').forEach(a => { a.href = (ROOT + PAGE[a.dataset.l]) || './'; if (a.dataset.l === LANG) a.setAttribute('aria-current', 'true'); });
$('#logo').href = '#top'; $('#logo').setAttribute('aria-label', TXT.logo);
const setPill = (id, t) => { $(id).firstElementChild.textContent = t; };
setPill('#pill-wa', TXT.wa); setPill('#pill-cat', TXT.cat); setPill('#pill-s1', TXT.s1pill); setPill('#pill-s2', TXT.s2pill);
setPill('#pill-s2b', TXT.s2pill2); setPill('#pill-s3', TXT.s3pill);
$('#pill-s2b').href = ROOT + 'archive/' + Q;
$('#s1a').textContent = TXT.s1.solid[0]; $('#s1b').textContent = TXT.s1.solid[1];
$('#s3a').textContent = TXT.s3.solid[0]; $('#s3b').textContent = TXT.s3.solid[1];
$('#cue-t').textContent = TXT.cue;
$('#wordbtn').setAttribute('aria-label', TXT.switchLabel);
$('#sr-name').textContent = TXT.sr.hero; $('#sr-word').textContent = FL[0].word;
$('#h-about').textContent = TXT.sr.about; $('#h-cat').textContent = TXT.sr.cat; $('#h-svc').textContent = TXT.sr.svc;
INTRO.querySelectorAll('.pill span, .solid, .navlink').forEach(el => el.classList.toggle('cjk', isC(el.textContent)));

// screen-reader copies
const J = a => a.join(isC(a.join('')) ? '' : ' ');
$('#sr-copy').textContent = J(FL[0].copy);
$('#sr-s1').textContent = [S1_COPY[0], S1_STATS.map(st => `${st[0]}: ${st[1]} ${st[2]}`).join('. ') + '.', TXT.sr.clients, `${TXT.sr.vision} ${S1_VISION[1]}`].join(' ');
$('#sr-s2').textContent = J(S2_COPY);
$('#sr-cat').innerHTML = CATALOG.map(c => `<li>${c[1]} (${c[2]})</li>`).join('');
$('#sr-svc').innerHTML = BLURBS.map(b => `<li>${b[0]}: ${J([b[1], b[2]])}</li>`).join('');

/* ------------------------------------------------------------------ state */
let L, S, SY, OX, OY, vw, vh, HC, CAMZ, KZ, mobile;
let CAPR = 0.735, CAPC = 0.5;          // Anton cap-height ratio; cap-centre from top of a 1em line box
let CJKR = 0.9, CJKA = 0.8, CJKD = 0.1, CJKC = 0.5;   // the same for Chinese (Noto Sans SC 900)
let cur = 0;                            // current hero state
let sw = null, lastSwitch = performance.now();
const X = x => OX + x * S, Y = y => OY + y * SY;

/* ------------------------------------------------------------------ fonts + images */
await Promise.all([
  document.fonts.load('100px Anton'),
  document.fonts.load('500 20px "Plus Jakarta Sans"'),
  document.fonts.load('600 13px "Plus Jakarta Sans"'),
  document.fonts.load('700 20px "Plus Jakarta Sans"'),
  ...(LANG === 'zh' ? [document.fonts.load('900 100px "Noto Sans SC"', '国合作伙伴综合方案'), document.fonts.load('500 20px "Noto Sans SC"', '国'), document.fonts.load('700 20px "Noto Sans SC"', '国')] : []),
]);
{
  const c = document.createElement('canvas').getContext('2d');
  c.font = '100px Anton';
  const m = c.measureText('H');
  CAPR = m.actualBoundingBoxAscent / 100;
  const asc = m.fontBoundingBoxAscent / 100, desc = m.fontBoundingBoxDescent / 100;
  CAPC = (1 - (asc + desc)) / 2 + asc - CAPR / 2;
  c.font = '900 100px "Noto Sans SC"';
  const k = c.measureText('国');
  CJKA = k.actualBoundingBoxAscent / 100; CJKD = k.actualBoundingBoxDescent / 100; CJKR = CJKA + CJKD;
  const ka = k.fontBoundingBoxAscent / 100, kd = k.fontBoundingBoxDescent / 100;
  CJKC = (1 - (ka + kd)) / 2 + ka - (CJKA - CJKD) / 2;
}
const PHOTOS = {};
await Promise.all([...CATALOG.map(async c => { PHOTOS[c[0]] = await loadImg(IMG(c[0])); }),
  ...Object.entries(CHIP_SRC).map(async ([k, src]) => { PHOTOS[k] = await loadImg(src); })]);

/* ------------------------------------------------------------------ three setup */
const canvas = $('#gl');
let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true }); }
catch (e) { failIntro(); throw e; }   // no WebGL: the page simply starts with the full site
renderer.setPixelRatio(DPR);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.NoToneMapping;
renderer.setClearColor(COL.stage);
const scene = new THREE.Scene();
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(renderer), 0.04).texture;
const camera = new THREE.PerspectiveCamera(18, 1, 1, 10000);
const dir = new THREE.DirectionalLight(0xffffff, 2.2);
dir.position.set(-0.6, 1, 0.9).multiplyScalar(1000);
scene.add(dir, new THREE.AmbientLight(0xffffff, 0.35));

const DEEP = -1100;
const unitPlane = new THREE.PlaneGeometry(1, 1);

/* ------------------------------------------------------------------ canvas helpers */
function makeCanvas() {
  const c = document.createElement('canvas');
  c.width = Math.round(vw * DPR); c.height = Math.round(vh * DPR);
  const ctx = c.getContext('2d');
  ctx.scale(DPR, DPR);
  return [c, ctx];
}
const anton = cap => `${cap / CAPR * S}px Anton`;
// display type: Anton for Latin, Noto Sans SC Black for Chinese, sized so both have the same visible height
const big = (cap, text) => isC(text) ? `900 ${cap / CJKR * S}px "Noto Sans SC"` : anton(cap);
const bigBase = (cap, text, cy) => isC(text) ? Y(cy) + (CJKA - CJKD) / 2 * cap / CJKR * S : Y(cy) + cap / 2 * S;
const jakarta = (w, size) => `${w} ${size * S}px "Plus Jakarta Sans", "Noto Sans SC"`;
function wrapLines(ctx, text, maxW) {
  if (isC(text)) {   // Chinese wraps between characters; punctuation never starts a line
    const out = []; let line = '';
    for (const ch of text) {
      if (ctx.measureText(line + ch).width > maxW && line && !/[，。、：；！？）》」]/.test(ch)) { out.push(line); line = ch; } else line += ch;
    }
    if (line) out.push(line);
    return out;
  }
  const words = text.split(' '), out = []; let line = '';
  for (const w of words) {
    const t = line ? line + ' ' + w : w;
    if (ctx.measureText(t).width > maxW && line) { out.push(line); line = w; } else line = t;
  }
  if (line) out.push(line);
  return out;
}
function drawCopy(ctx, lines, spec, color) {
  ctx.fillStyle = color; ctx.font = jakarta(500, spec.size); ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
  const list = spec.wrap ? wrapLines(ctx, J(lines), spec.wrap * S) : lines;
  list.forEach((l, i) => ctx.fillText(l, X(spec.x), Y(spec.wrap ? spec.base[0] + i * spec.lead : spec.base[i])));
}
function drawOutline(ctx, o) {
  ctx.strokeStyle = COL.ink; ctx.lineWidth = 1.7 * S; ctx.lineJoin = 'round';
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  o.lines.forEach((t, i) => { ctx.font = big(o.cap, t); ctx.strokeText(t, X(o.x), bigBase(o.cap, t, o.cys[i])); });
}
function roundRect(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function cover(ctx, img, x, y, w, h) {
  const s = Math.max(w / img.width, h / img.height), iw = w / s, ih = h / s;
  ctx.drawImage(img, (img.width - iw) / 2, (img.height - ih) / 2, iw, ih, x, y, w, h);
}
function tex(c) { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.minFilter = THREE.LinearFilter; t.generateMipmaps = false; return t; }

/* ------------------------------------------------------------------ hero layers */
let wordMetrics = { base: 0, cap: 0 };
function heroLayers(f) {
  const F = FL[f];
  // 1 · static
  const [c1, x1] = makeCanvas();
  x1.fillStyle = F.bg; x1.fillRect(0, 0, vw, vh);
  drawCopy(x1, F.copy, L.copy0, F.copyC);
  // 2 · word mask, ink width fitted exactly
  const [c2, x2] = makeCanvas();
  const fam = isC(F.word) ? '900 {}px "Noto Sans SC"' : '{}px Anton';
  x2.font = fam.replace('{}', 100);
  const m = x2.measureText(F.word);
  const inkW = m.actualBoundingBoxLeft + m.actualBoundingBoxRight;
  let size = 100 * (L.word.w * S) / inkW;
  size = Math.min(size, 100 * (L.word.maxH || 330) * S / (m.actualBoundingBoxAscent + m.actualBoundingBoxDescent));   // short words: cap the height
  x2.font = fam.replace('{}', size);
  const m2 = x2.measureText(F.word);
  const x = X(L.word.cx) - (m2.actualBoundingBoxRight - m2.actualBoundingBoxLeft) / 2;
  const cap = m2.actualBoundingBoxAscent + m2.actualBoundingBoxDescent;
  const base = Y(L.word.cy) + (m2.actualBoundingBoxAscent - m2.actualBoundingBoxDescent) / 2;
  x2.fillStyle = '#fff'; x2.textBaseline = 'alphabetic'; x2.fillText(F.word, x, base);
  if (f === 0) wordMetrics = { base, cap };
  // 3 · overlay: starburst badge
  const [c3, x3] = makeCanvas();
  const b = L.badge, cx = X(b.x), cy = Y(b.y), r = b.r * S, n = 22, depth = 0.14;
  x3.beginPath();
  for (let i = 0; i < n * 2; i++) {
    const a = (i / (n * 2)) * Math.PI * 2 - Math.PI / 2, rr = i % 2 ? r * (1 - depth) : r;
    x3.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr);
  }
  x3.closePath(); x3.fillStyle = F.badge; x3.fill();
  x3.fillStyle = F.badgeT; x3.textAlign = 'center'; x3.textBaseline = 'alphabetic';
  x3.font = isC(TXT.since) ? `900 ${0.2 * r / CJKR * 0.9}px "Noto Sans SC"` : `${0.2 * r / CAPR * 0.9}px Anton`;
  if (x3.letterSpacing !== undefined) x3.letterSpacing = `${0.06 * r}px`;
  x3.fillText(TXT.since, cx, cy - 0.16 * r);
  if (x3.letterSpacing !== undefined) x3.letterSpacing = '0px';
  x3.font = `${0.52 * r}px Anton`;
  x3.fillText('2024', cx, cy + 0.36 * r);
  return { t: tex(c1), w: tex(c2), o: tex(c3) };
}

/* ------------------------------------------------------------------ sections 1–3 */
function section1() {
  const [c, ctx] = makeCanvas();
  ctx.fillStyle = COL.stage; ctx.fillRect(0, 0, vw, vh);
  const k = L.s1;
  drawOutline(ctx, k.outline);
  // stats: big cyan numbers with two-line labels
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  S1_STATS.forEach(([n, a, b], i) => {
    ctx.font = anton(k.stats.cap); ctx.fillStyle = COL.cyan;
    ctx.fillText(n, X(k.stats.xs[i]), Y(k.stats.cy) + k.stats.cap / 2 * S);
    ctx.font = jakarta(600, k.stats.size); ctx.fillStyle = COL.label;
    ctx.fillText(a, X(k.stats.xs[i]), Y(k.stats.lab[0])); ctx.fillText(b, X(k.stats.xs[i]), Y(k.stats.lab[1]));
  });
  drawCopy(ctx, k.copy.mob ? S1_COPY_M : S1_COPY, k.copy, COL.ink);
  const label = (t, x, y, size) => {
    ctx.font = jakarta(600, size); ctx.fillStyle = COL.label;
    if (ctx.letterSpacing !== undefined) ctx.letterSpacing = `${1.4 * S}px`;
    ctx.fillText(t, x, y);
    const w = ctx.measureText(t).width;
    if (ctx.letterSpacing !== undefined) ctx.letterSpacing = '0px';
    return w;
  };
  if (k.clients) {
    const w = label(S1_CLIENTS[0], X(k.clients.x), Y(k.clients.y), 13);
    ctx.font = jakarta(600, k.clients.size); ctx.fillStyle = COL.ink;
    ctx.fillText(S1_CLIENTS[1], X(k.clients.x) + w + 16 * S, Y(k.clients.y));
  }
  if (k.vision) {
    label(S1_VISION[0], X(k.vision.x), Y(k.vision.y), 13);
    ctx.font = jakarta(500, k.vision.size); ctx.fillStyle = COL.ink;
    wrapLines(ctx, S1_VISION[1], k.vision.wrap * S).forEach((l, i) => ctx.fillText(l, X(k.vision.x), Y(k.vision.base + i * k.vision.lead)));
  }
  if (k.office) {
    const w = label(S1_OFFICE[0], X(k.office.x), Y(k.office.y), 13);
    ctx.font = jakarta(600, k.office.size); ctx.fillStyle = COL.ink;
    ctx.fillText(S1_OFFICE[1], X(k.office.x) + w + 16 * S, Y(k.office.y));
  }
  return tex(c);
}
function section2() {
  const [c, ctx] = makeCanvas();
  ctx.fillStyle = COL.stage; ctx.fillRect(0, 0, vw, vh);
  drawOutline(ctx, L.s2.outline);
  drawCopy(ctx, S2_COPY, L.s2.copy, COL.ink);
  // catalogue mosaic card
  const k = L.s2.card, x = X(k.x), w = k.w * S, h = k.h * S, y = Y(k.cy) - h / 2, gap = 6 * S;
  ctx.save(); roundRect(ctx, x, y, w, h, k.r * S); ctx.clip();
  ctx.fillStyle = '#06102a'; ctx.fillRect(x, y, w, h);
  const cw = (w - gap * 2) / 3, ch = (h - gap * 2) / 3;
  CATALOG.forEach((p, i) => {
    const cx = x + (i % 3) * (cw + gap), cy = y + Math.floor(i / 3) * (ch + gap);
    cover(ctx, PHOTOS[p[0]], cx, cy, cw, ch);
    const g = ctx.createLinearGradient(0, cy + ch * .45, 0, cy + ch);
    g.addColorStop(0, 'rgba(6,16,42,0)'); g.addColorStop(1, 'rgba(6,16,42,.85)');
    ctx.fillStyle = g; ctx.fillRect(cx, cy, cw, ch);
    ctx.fillStyle = '#fff'; ctx.font = jakarta(700, k.label); ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    ctx.fillText(p[1], cx + 12 * S, cy + ch - 12 * S);
    ctx.fillStyle = COL.cyan; ctx.font = `${k.label * 0.7 / CAPR * S}px Anton`;
    ctx.fillText(String(i + 1).padStart(2, '0'), cx + 12 * S, cy + 12 * S + k.label * 0.7 * S);
  });
  ctx.restore();
  return tex(c);
}
function section3() {
  const [c, ctx] = makeCanvas();
  ctx.fillStyle = COL.stage; ctx.fillRect(0, 0, vw, vh);
  drawOutline(ctx, L.s3.outline);
  const b = L.s3.blurbs;
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  const title = (t, x, y) => {
    ctx.font = jakarta(600, b.tsize); ctx.fillStyle = COL.label;
    if (ctx.letterSpacing !== undefined) ctx.letterSpacing = `${1.4 * S}px`;
    ctx.fillText(t, x, y);
    if (ctx.letterSpacing !== undefined) ctx.letterSpacing = '0px';
  };
  if (!mobile) {
    BLURBS.forEach((bl, i) => {
      if (i === 4) {   // fifth service sits under the third column
        const f = b.fifth; title(bl[0], X(f.x), Y(f.title));
        ctx.font = jakarta(500, b.size); ctx.fillStyle = COL.ink;
        ctx.fillText(bl[1], X(f.x), Y(f.body[0])); ctx.fillText(bl[2], X(f.x), Y(f.body[1]));
        return;
      }
      title(bl[0], X(b.xs[i]), Y(b.title));
      ctx.font = jakarta(500, b.size); ctx.fillStyle = COL.ink;
      ctx.fillText(bl[1], X(b.xs[i]), Y(b.body[0])); ctx.fillText(bl[2], X(b.xs[i]), Y(b.body[1]));
    });
    ctx.fillStyle = COL.divider;
    b.div.forEach(dx => ctx.fillRect(Math.round(X(dx)), Y(b.dy[0]), 1, (b.dy[1] - b.dy[0]) * S));
  } else {
    BLURBS.forEach((bl, i) => {   // 2 × 2 grid
      const x = X(b.xs[i === 4 ? 1 : i % 2]), ty = b.titles[Math.floor(i / 2)];
      title(bl[0], x, Y(ty));
      ctx.font = jakarta(500, b.size); ctx.fillStyle = COL.ink;
      ctx.fillText(bl[1], x, Y(ty + 19)); ctx.fillText(bl[2], x, Y(ty + 19 + b.lead));
    });
  }
  return tex(c);
}

/* ------------------------------------------------------------------ floating objects (opaque, refracted by the glass) */
const chipTex = {}, beadTex = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
  const g = x.createRadialGradient(46, 42, 4, 64, 64, 62);
  g.addColorStop(0, '#e6fbff'); g.addColorStop(.25, '#7fdcff'); g.addColorStop(.7, '#1E8FE6'); g.addColorStop(1, '#0D3FB0');
  x.fillStyle = g; x.beginPath(); x.arc(64, 64, 62, 0, Math.PI * 2); x.fill();
  return tex(c);
})();
function chip(slug) {
  if (chipTex[slug]) return chipTex[slug];
  const W = 480, H = 360, c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d');
  roundRect(x, 0, W, H, 34); x.fillStyle = '#fff'; x.fill();
  x.save(); roundRect(x, 12, 12, W - 24, H - 24, 24); x.clip();
  cover(x, PHOTOS[slug], 12, 12, W - 24, H - 24);
  const g = x.createLinearGradient(0, H * .5, 0, H); g.addColorStop(0, 'rgba(6,16,42,0)'); g.addColorStop(1, 'rgba(6,16,42,.8)');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  x.fillStyle = '#fff'; x.font = '700 30px "Plus Jakarta Sans", "Noto Sans SC"'; x.textBaseline = 'alphabetic';
  x.fillText(TXT.chips[slug] || CATALOG.find(p => p[0] === slug)[1], 34, H - 36);
  x.restore();
  return (chipTex[slug] = tex(c));
}
const objects = [];
function buildObjects() {
  objects.forEach(o => { scene.remove(o.mesh); o.mesh.material.dispose(); });
  objects.length = 0;
  for (const [sec, kind, item, x, y, w, rot, par] of L.objs) {
    const mat = new THREE.MeshBasicMaterial({ map: kind === 'chip' ? chip(item) : beadTex, alphaTest: 0.5 });
    const mesh = new THREE.Mesh(unitPlane, mat);
    const h = kind === 'chip' ? w * 0.75 : w;
    mesh.scale.set(w * S * KZ, h * S * KZ, 1);
    scene.add(mesh);
    objects.push({ mesh, sec, x, y, h, rot, par, idle: sec === 0, phase: Math.random() * Math.PI * 2 });
  }
}

/* ------------------------------------------------------------------ page planes */
const heroUniforms = {
  tA: { value: null }, tB: { value: null }, wA: { value: null }, wB: { value: null }, oA: { value: null }, oB: { value: null },
  cwA: { value: new THREE.Color() }, cwB: { value: new THREE.Color() }, pw: { value: 0 },
  wordBase: { value: 0.5 }, wordCap: { value: 0.3 },
};
const heroMat = new THREE.ShaderMaterial({
  uniforms: heroUniforms,
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,
  fragmentShader: `
    uniform sampler2D tA, tB, wA, wB, oA, oB; uniform vec3 cwA, cwB; uniform float pw, wordBase, wordCap;
    varying vec2 vUv;
    float mask(sampler2D t, vec2 uv){ if (uv.x < 0. || uv.x > 1.) return 0.; return texture2D(t, uv).a; }
    void main(){
      vec2 uv = vUv;
      float wave = 0.045 * sin(uv.y * 7. + pw * 6.2831853) + 0.025 * sin(uv.y * 15. - pw * 9.);
      float edge = mix(1.12, -0.12, pw) + wave * smoothstep(0., .15, pw) * smoothstep(1., .85, pw);
      float onNew = step(edge, uv.x);
      float nearE = exp(-pow((uv.x - edge) / 0.16, 2.));
      float s = sin((uv.y - wordBase) / wordCap * 6.2831853 + 1.2);
      float bend = 0.07 * nearE * s * smoothstep(0., .12, pw) * smoothstep(1., .88, pw);
      vec3 col = mix(texture2D(tA, uv).rgb, texture2D(tB, uv).rgb, onNew);
      col = mix(col, cwA, mask(wA, uv + vec2(pw * 0.30 + bend, 0.)) * (1. - onNew));
      col = mix(col, cwB, mask(wB, uv + vec2(-(1. - pw) * 0.22 + bend, 0.)) * onNew);
      vec4 o = mix(texture2D(oA, uv), texture2D(oB, uv), onNew);
      col = mix(col, o.rgb, o.a);
      gl_FragColor = vec4(col, 1.);
      #include <colorspace_fragment>
    }`,
});
const planes = [new THREE.Mesh(unitPlane, heroMat)];
for (let i = 1; i < 4; i++) planes.push(new THREE.Mesh(unitPlane, new THREE.MeshBasicMaterial()));
planes.forEach(p => scene.add(p));
let heroTex = [];
function setHero(a, b) {
  const A = heroTex[a], B = heroTex[b];
  heroUniforms.tA.value = A.t; heroUniforms.wA.value = A.w; heroUniforms.oA.value = A.o; heroUniforms.cwA.value.set(FL[a].wordC);
  heroUniforms.tB.value = B.t; heroUniforms.wB.value = B.w; heroUniforms.oB.value = B.o; heroUniforms.cwB.value.set(FL[b].wordC);
}

/* ------------------------------------------------------------------ shadow */
const shadow = (() => {
  const c = document.createElement('canvas'); c.width = 256; c.height = 256; const x = c.getContext('2d');
  const g = x.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, 'rgba(0,0,0,.85)'); g.addColorStop(.55, 'rgba(0,0,0,.35)'); g.addColorStop(1, 'rgba(0,0,0,0)');
  x.fillStyle = g; x.fillRect(0, 0, 256, 256);
  const m = new THREE.Mesh(unitPlane, new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, opacity: 0.5, depthWrite: false }));
  scene.add(m); return m;
})();

/* ------------------------------------------------------------------ the glass logo tile */
// Superellipsoid: a rounded square (like the logo box) whose faces bulge into a lens.
function tileGeometry() {
  const g = new THREE.SphereGeometry(1, 192, 144);
  const p = g.attributes.position, v = new THREE.Vector3();
  const a = 0.5, c = 0.2, e = 5, q = 2.6;
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i).normalize();
    const F = Math.pow(Math.pow(Math.abs(v.x / a), e) + Math.pow(Math.abs(v.y / a), e), q / e) + Math.pow(Math.abs(v.z / c), q);
    v.multiplyScalar(Math.pow(F, -1 / q));
    p.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  return g;
}
// The W from the Wisa mark (SVG units, box 116 × 116 centred on 59.5, 38.5)
function wGeometry() {
  const P = (x, y) => [x - 59.5, -(y - 38.5)];
  const poly = pts => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => { const [a, b] = P(x, y); i ? s.lineTo(a, b) : s.moveTo(a, b); }); s.closePath(); return s; };
  const bar = (x1, y1, x2, y2, w) => {
    const dx = x2 - x1, dy = y2 - y1, l = Math.hypot(dx, dy), nx = -dy / l * w / 2, ny = dx / l * w / 2;
    return poly([[x1 + nx, y1 + ny], [x2 + nx, y2 + ny], [x2 - nx, y2 - ny], [x1 - nx, y1 - ny]]);
  };
  const wing = new THREE.Shape();
  wing.moveTo(...P(12, 32)); wing.lineTo(...P(21, 32));
  wing.bezierCurveTo(...P(26.5, 32), ...P(30.6, 37.5), ...P(32, 45));
  wing.lineTo(...P(43.5, 68)); wing.lineTo(...P(30, 68)); wing.closePath();
  const dot = new THREE.Shape(); dot.absarc(...P(83, 31), 1.6, 0, Math.PI * 2, false);
  const shapes = [
    wing,
    poly([[30, 68], [46, 68], [64.4, 22], [48.4, 22]]),
    poly([[48.4, 22], [64.4, 22], [82.8, 68], [66.8, 68]]),
    poly([[66.8, 68], [82.8, 68], [93.6, 41], [77.6, 41]]),
    bar(85.2, 25.5, 91.8, 9.0, 2.8), bar(87.4, 36.5, 95.8, 15.5, 2.8), bar(94.0, 36.5, 103.4, 13.0, 2.8), dot,
  ];
  const g = new THREE.ExtrudeGeometry(shapes, { depth: 3.2, bevelEnabled: true, bevelThickness: 0.9, bevelSize: 0.55, bevelSegments: 3, curveSegments: 16 });
  g.center();
  // centre on the box, not on the W's own bounds: shift by the W's offset from the box centre
  g.translate(61 - 59.5, -(34 - 38.5), 0);
  g.scale(0.8 / 116, 0.8 / 116, 0.8 / 116);
  return g;
}
const glass = new THREE.MeshPhysicalMaterial({
  color: FL[0].glass.color, transmission: 1, roughness: 0.04, metalness: 0, ior: 1.5, thickness: 0.9,
  attenuationColor: new THREE.Color(FL[0].glass.att), attenuationDistance: 400,
  specularIntensity: 1, envMapIntensity: 1.0, clearcoat: 1, clearcoatRoughness: 0.05,
  emissive: new THREE.Color(FL[0].glass.em), emissiveIntensity: 0.35,
});
glass.onBeforeCompile = sh => {
  sh.fragmentShader = sh.fragmentShader.replace('#include <emissivemap_fragment>',
    `#include <emissivemap_fragment>
     totalEmissiveRadiance *= pow(clamp(dot(normal, normalize(vViewPosition)), 0., 1.), 2.6);`);
};
const wMat = new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.1, emissive: '#ffffff', emissiveIntensity: 0.12, envMapIntensity: 1 });
const tileMesh = new THREE.Mesh(tileGeometry(), glass);
const wMesh = new THREE.Mesh(wGeometry(), wMat);
const tile = new THREE.Group(), tiltG = new THREE.Group(), yawG = new THREE.Group(), rollG = new THREE.Group();
rollG.add(tileMesh, wMesh); yawG.add(rollG); tiltG.add(yawG); tile.add(tiltG); scene.add(tile);
let sidePx = 300;
function applyGlass(f) {
  const G = FL[f].glass;
  glass.color.set(G.color); glass.attenuationColor.set(G.att); glass.emissive.set(G.em);
  glass.attenuationDistance = G.dist * sidePx;
  wMat.color.set(FL[f].wC); wMat.emissive.set(FL[f].wC); wMat.emissiveIntensity = 0.12;
}

/* ------------------------------------------------------------------ DOM layout */
const sections = [...INTRO.querySelectorAll('.sec')];
const lvhProbe = document.createElement('div');
lvhProbe.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:100vh;height:100lvh;visibility:hidden;pointer-events:none';
INTRO.appendChild(lvhProbe);
function placeAnton(el, cap, cy, { x, xr } = {}) {
  const c = el.classList.contains('cjk');
  const fs = cap / (c ? CJKR : CAPR) * S;
  el.style.fontSize = fs + 'px';
  el.style.top = (Y(cy) - (c ? CJKC : CAPC) * fs) + 'px';
  if (xr !== undefined) { el.style.left = X(xr) + 'px'; el.style.transform = 'translateX(-100%)'; }
  else { el.style.left = X(x) + 'px'; el.style.transform = ''; }
}
function placePill(el, p) {
  const c = el.firstElementChild.classList.contains('cjk');
  const fs = p.cap / (c ? CJKR : CAPR) * S * (c ? 0.92 : 1);
  Object.assign(el.style, { left: X(p.x) + 'px', top: (Y(p.cy) - p.h * S / 2) + 'px', width: p.w * S + 'px', height: p.h * S + 'px', fontSize: fs + 'px' });
  el.firstElementChild.style.transform = `translateY(${(0.5 - (c ? CJKC : CAPC)) * fs}px)`;
}
function layoutDOM() {
  document.documentElement.classList.toggle('is-mobile', mobile);
  sections.forEach(s => s.style.height = vh + 'px');
  const logo = $('#logo');
  placeAnton(logo, L.logo.cap, L.logo.cy, { x: L.logo.x });
  if (L.nav) INTRO.querySelectorAll('.navlink').forEach((a, i) => placeAnton(a, L.nav.cap, L.nav.cy, { x: L.nav.xs[i] }));
  placePill($('#pill-wa'), L.wa); placePill($('#pill-cat'), L.cat);
  placeAnton($('#langs'), L.langs.cap, L.langs.cy, { xr: L.langs.xr });
  const wb = $('#wordbtn'), ww = L.word.w * S;
  Object.assign(wb.style, { left: X(L.word.cx) - ww / 2 + 'px', top: Y(L.word.cy) - ww * 0.2 + 'px', width: ww + 'px', height: ww * 0.4 + 'px' });
  for (const k of ['s1', 's3']) for (const s of L[k].solid) placeAnton($('#' + s.id), s.cap, s.cy, s.xr !== undefined ? { xr: s.xr } : { x: s.xl });
  placePill($('#pill-s1'), L.s1.pill); placePill($('#pill-s2'), L.s2.pill); placePill($('#pill-s2b'), L.s2.pill2); placePill($('#pill-s3'), L.s3.pill);
  if (L.s3.foot) Object.assign($('#cue').style, { left: X(L.s3.foot.x) + 'px', top: Y(L.s3.foot.y) + 'px', fontSize: Math.max(13, 15 * S) + 'px' });
  // which DOM elements recolour during the hero wipe, and where their centre sits (0–1 across the screen)
  tints = [...INTRO.querySelectorAll('#s0 .tint')].map(el => { const r = el.getBoundingClientRect(); return { el, u: (r.left + r.width / 2) / vw }; });
}
let tints = [];
function setTint(el, f) { el.classList.toggle('alt', f === 1); }

/* ------------------------------------------------------------------ build / resize */
function build() {
  vw = window.innerWidth; vh = window.innerHeight;
  mobile = vw < 820 || vw / vh < 0.9;
  L = mobile ? MOB : DESK;
  S = Math.min(vw / L.W, vh / L.H);
  SY = mobile ? vh / L.H : S;
  OX = (vw - L.W * S) / 2; OY = mobile ? 0 : (vh - L.H * S) / 2;
  // The page is laid out for the visible height (vh). On phones the canvas also covers the strip under the
  // browser toolbars (the largest viewport), so nothing stretches or uncovers while the toolbars slide away.
  HC = Math.max(vh, Math.round(lvhProbe.getBoundingClientRect().height) || 0);
  renderer.setSize(vw, HC, true);
  camera.aspect = vw / HC;
  CAMZ = (HC / 2) / Math.tan(THREE.MathUtils.degToRad(9));
  camera.position.set(0, 0, CAMZ); camera.near = 10; camera.far = CAMZ + 3000; camera.updateProjectionMatrix();
  KZ = (CAMZ - DEEP) / CAMZ;

  heroTex.forEach(h => Object.values(h).forEach(t => t.dispose()));
  heroTex = [heroLayers(0), heroLayers(1)];
  setHero(cur, 1 - cur);
  heroUniforms.wordBase.value = 1 - wordMetrics.base / vh;
  heroUniforms.wordCap.value = wordMetrics.cap / vh;
  [section1, section2, section3].forEach((fn, i) => {
    const m = planes[i + 1].material; if (m.map) m.map.dispose(); m.map = fn(); m.needsUpdate = true;
  });
  planes.forEach(p => { p.scale.set(vw * KZ, vh * KZ, 1); p.position.z = DEEP; });
  buildObjects();
  sidePx = L.tile.side * S;
  applyGlass(sw && sw.swapped ? sw.to : cur);
  layoutDOM();
  INTRO.querySelectorAll('#s0 .tint').forEach(el => setTint(el, cur));
}
build();
let rT;
addEventListener('resize', () => {
  if (innerWidth === vw && Math.abs(innerHeight - vh) < 160) return;   // phone address bar, not a real resize
  clearTimeout(rT); rT = setTimeout(build, 150);
});

/* ------------------------------------------------------------------ scrolling */
let lenis = null;
if (!RM && window.Lenis) lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9, smoothWheel: true, autoRaf: false });
if (lenis) {
  // in-page links glide too, landing below the site's sticky header
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || a.hasAttribute('data-go') || a.classList.contains('skip')) return;
    const id = a.getAttribute('href'); if (id.length < 2) return;
    const el = document.querySelector(id); if (!el) return;
    e.preventDefault();
    lenis.scrollTo(Math.max(0, el.getBoundingClientRect().top + window.scrollY - (id === '#top' ? 0 : 84)));
    history.replaceState(null, '', id);
  });
  // the photo viewer pauses page scrolling while it is open
  const lb = document.getElementById('lightbox');
  if (lb) new MutationObserver(() => (lb.hidden ? lenis.start() : lenis.stop())).observe(lb, { attributes: true, attributeFilter: ['hidden'] });
}
const goTo = i => lenis ? lenis.scrollTo(i * vh) : window.scrollTo({ top: i * vh, behavior: RM ? 'auto' : 'smooth' });
INTRO.querySelectorAll('[data-go]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); goTo(+a.dataset.go); }));

/* ------------------------------------------------------------------ hero switch */
function startSwitch(now) {
  if (sw || RM) return;
  const to = 1 - cur;
  setHero(cur, to);
  sw = { t0: now, to, swapped: false, done: new Set() };
  $('#sr-word').textContent = FL[to].word.toLowerCase().replace(/^./, c => c.toUpperCase());
  $('#sr-copy').textContent = FL[to].copy.join(' ');
}
$('#wordbtn').addEventListener('click', () => startSwitch(performance.now()));
document.addEventListener('visibilitychange', () => { lastSwitch = performance.now(); });

/* ------------------------------------------------------------------ frame loop */
const veil = $('#veil');
let first = true, wasCovered = false;
function frame(now) {
  // the page gave up on the intro (it took too long): hand scrolling back to the browser and stop
  if (!document.documentElement.classList.contains('has-intro')) { if (lenis) { lenis.destroy(); lenis = null; } return; }
  requestAnimationFrame(frame);
  if (lenis) lenis.raf(now);
  const scrollY = lenis ? lenis.animatedScroll : window.scrollY;
  const sc = scrollY / vh;
  const t = now / 1000;

  // autoplay
  if (sc >= 0.25 || document.hidden) lastSwitch = now;
  if (!RM && !sw && now - lastSwitch > 4000) startSwitch(now);

  // switch timeline
  let slide = 0, tileVisible = true;
  if (sw) {
    const st = (now - sw.t0) / 1000;
    const dist = vw * 0.5 + 0.8 * sidePx;
    if (st < 0.43) slide = -dist * easeIn(st / 0.43);
    else if (st < 0.9) tileVisible = false;
    else if (st < 1.35) slide = dist * (1 - easeOut((st - 0.9) / 0.45));
    if (st >= 0.43 && !sw.swapped) { applyGlass(sw.to); sw.swapped = true; }
    const pw = easeInOut(clamp((st - 0.23) / 0.84));
    heroUniforms.pw.value = pw;
    const edge = 1.12 - 1.24 * pw;
    for (const d of tints) if (!sw.done.has(d.el) && edge < d.u) { setTint(d.el, sw.to); sw.done.add(d.el); }
    if (st >= 1.35) {
      cur = sw.to; setHero(cur, 1 - cur); heroUniforms.pw.value = 0;
      tints.forEach(d => setTint(d.el, cur));
      sw = null; lastSwitch = now; slide = 0; tileVisible = true;
    }
  }

  // page planes
  planes.forEach((p, i) => { p.position.y = (HC / 2 - vh / 2 - (i * vh - scrollY)) * KZ; });

  // floating objects
  for (const o of objects) {
    const d = scrollY - o.sec * vh;
    let sy = Y(o.y) + o.sec * vh - scrollY - d * (o.par - 1);
    let rot = o.rot + (o.par > 1 ? d * 0.00045 : 0);
    if (o.idle && !RM) { sy += Math.sin(t * 0.9 + o.phase) * 3 * S; rot += Math.sin(t * 0.6 + o.phase) * 0.02; }
    const sx = X(o.x);
    const hh = o.h * S;
    o.mesh.visible = sy > -300 - hh && sy < vh + 300 + hh;
    o.mesh.position.set((sx - vw / 2) * KZ, (HC / 2 - sy) * KZ, DEEP + 1);
    o.mesh.rotation.z = rot;
  }

  // glass tile pose: a pure function of scroll
  const tilt = -0.087 * (1 - smooth(0, 0.9, sc));
  const roll = 0.45 + sc * Math.PI;
  const yawP = smooth(2.25, 3.0, sc);
  tiltG.rotation.z = tilt;
  yawG.rotation.x = -0.7 * yawP;
  rollG.rotation.y = roll;
  const z = sidePx * 0.75 + 30, mag = CAMZ / (CAMZ - z);
  const cx = X(L.tile.cx) + slide, cy = Y(L.tile.cy);
  tile.position.set((cx - vw / 2) / mag, (HC / 2 - cy) / mag, z);
  tile.scale.setScalar(sidePx / mag);
  tile.visible = tileVisible;

  shadow.visible = tileVisible;
  shadow.position.set((cx + 10 * S - vw / 2) * KZ, (HC / 2 - (cy + sidePx * 0.62)) * KZ, DEEP + 3);
  shadow.scale.set(sidePx * (1.05 - 0.3 * yawP) * KZ, sidePx * 0.32 * KZ, 1);

  // once the site has slid over the intro, stop drawing it
  const covered = scrollY > (sections.length + 0.05) * vh;
  document.documentElement.classList.toggle('past-intro', scrollY > (sections.length - 0.4) * vh);
  if (covered !== wasCovered) { canvas.style.visibility = covered ? 'hidden' : ''; wasCovered = covered; }
  if (!covered || first) renderer.render(scene, camera);
  if (first) { first = false; window.__introReady = true; requestAnimationFrame(() => { veil.style.opacity = '0'; }); }
}
requestAnimationFrame(frame);
