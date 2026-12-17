(() => {
  const SB_URL = "https://aedbztuxppynhfcnxqws.supabase.co";
  const SB_KEY = "sb_publishable_1mi-O5wUR5AR8XS7U0Ev2Q_bSKUpyZ8";

  const RANKS = [
    "Crumbs Slave","Dust Bunny Servant","Lint Collector","Floorboard Peasant","Sock Refugee",
    "Lost Whisker","Cracker Beggar","Table-Leg Squatter","Pantry Scavenger","Shoe-Dweller",
    "Baseboard Sneak","Night Nibble","Wall-Crack Scout","Toaster Raider","Cupboard Crawler",
    "Cable Chewer","Fridge Lurker","Trash Bin Diver","Ceiling Runner","Vent Gremlin",
    "Butter Bandit","Midnight Snatcher","Cookie Pickpocket","Snack Hustler","Sink Drifter",
    "Microwave Dodger","Breadbox Burglar","Cheese Skimmer","Kitchen Outlaw","Pantry Thief",
    "Gutter Sprinter","Pigeon Negotiator","Dumpster Tactician","Alleyway Brawler","Backdoor Broker",
    "Moonlight Courier","Street-Corner Mouse","Sidewalk Syndicate","Roofline Phantom","Alley Hustler",
    "Gouda Mule","Brie Runner","Mozzarella Dealer","Parmesan Forger","Dairy Fence",
    "Cheese Laundromat","Cellar Contraband","Black-Market Rodent","Syndicate Whisker","Cheddar Smuggler",
    "Roomba Rival","Cat Intimidator","Dog-Bowl Conqueror","Sofa Warlord","Countertop Bruiser",
    "Freezer Guard","Stove-Top Menace","Appliance Tyrant","Landlord Nightmare","Kitchen Enforcer",
    "Fondue Squire","Gruyere Knight","Ricotta Viscount","Stilton Noble","Roquefort Duke",
    "Camembert Tycoon","Golden-Rind Magnate","Vault-of-Cheddar Heir","Grand Dairy Lord","Cheese Baron",
    "Cage Breaker","Maze Destroyer","Clipboard Shredder","Test-Tube Menace","Centrifuge Hijacker",
    "Bio-Lab Renegade","Scientist Dread","Containment Breach","Apex Lab Specimen","Lab Warlord",
    "Gravity Nibbler","Time-Slip Rodent","Whisker Prophet","Void Chewer","Starlight Scavenger",
    "Astral Mousetrap","Dimension Hopper","Sovereign of Gouda","Reality Nibbler","Unstable Demigod",
    "Sky-Cracking Mouse","Moon-Cheese Eater","Cosmic Squeak","Timeline Glitch","Celestial Whisker",
    "Fate Unraveler","Astral Cheese Titan","Herald of the Rind","One Crumb From Divinity","GOD MODE"
  ];

  const ACCESSORIES = [
    ["Bottle-Cap Helmet","cap","#DC2626","#E5E7EB"],["Thimble Backpack","pack","#CBD5E1","#64748B"],
    ["Paperclip Sword","blade","#E2E8F0","#FFB703"],["Button Shield","shield","#EF4444","#991B1B"],
    ["Shoelace Cape","cape","#F8FAFC","#EF4444"],["Soda-Tab Crown","crown","#CBD5E1","#FFB703"],
    ["Stolen AirPod","earpod","#FFFFFF","#94A3B8"],["Lego Brick Boots","boots","#FACC15","#CA8A04"],
    ["Rubber-Band Belt","belt","#F59E0B","#B45309"],["Tiny Foil Hat","cone","#CBD5E1","#F8FAFC"],
    ["Toothpick Spear","spear","#E7C496","#FEF3C7"],["Earring Monocle","monocle","#FACC15","#BAE6FD"],
    ["Bread-Clip Badge","badge","#F8FAFC","#38BDF8"],["Sticky-Note Poncho","poncho","#FDE047","#CA8A04"],
    ["Penny Medallion","medal","#D97706","#FBBF24"],["Acorn Beret","beret","#92400E","#451A03"],
    ["Safety-Pin Grapple","hook","#E2E8F0","#94A3B8"],["Bendy-Straw Jetpack","jetpack","#F8FAFC","#EF4444"],
    ["Zip-Tie Halo","halo","#FEF08A","#D97706"],["Golden Crumb Cloak","cape","#FFB703","#FFE066"],
    ["Butter-Knife Cutlass","blade","#F1F5F9","#FDE047"],["Tea-Bag Scarf","poncho","#E7D3B7","#A16207"],
    ["Spaghetti Lasso","belt","#FDE047","#EAB308"],["Milk-Cap Buckler","shield","#38BDF8","#0369A1"],
    ["Cinnamon-Stick Staff","spear","#9A3412","#FDBA74"],["Matchbox Pack","pack","#EA580C","#FDE047"],
    ["Cork Helmet","cap","#B45309","#FDE68A"],["Pepper-Shaker Pack","pack","#334155","#E2E8F0"],
    ["Pizza-Saver Shield","shield","#F8FAFC","#CBD5E1"],["Sugar-Packet Cape","cape","#F472B6","#FCE7F3"],
    ["Fork Trident","spear","#CBD5E1","#F8FAFC"],["Egg-Carton Helm","beret","#D6C3AA","#78716C"],
    ["Sponge Boots","boots","#FDE047","#22C55E"],["Ketchup-Packet Jet","jetpack","#DC2626","#FCA5A5"],
    ["Alleyway Shades","shades","#111827","#F59E0B"],["Trash-Lid Shield","shield","#94A3B8","#475569"],
    ["Espresso-Cup Helm","cap","#F5F5F4","#78350F"],["Cheddar Bandana","badge","#FFB703","#FB8500"],
    ["Hooked Wire-Hanger","hook","#60A5FA","#1D4ED8"],["Roofline Cloak","cape","#334155","#94A3B8"],
    ["Gouda Shades","shades","#1E1B4B","#FFE066"],["Syndicate Fedora","fedora","#27272A","#FFB703"],
    ["Parmesan Gold Chain","medal","#FACC15","#FEF08A"],["Brie Briefcase","shield","#78350F","#FBBF24"],
    ["Mozzarella Scarf","poncho","#FFFBEB","#FDE68A"],["Cheese-Grater Pack","pack","#94A3B8","#F8FAFC"],
    ["Boss Monocle","monocle","#FFB703","#FDE68A"],["Swiss-Cheese Shield","shield","#FFB703","#B45309"],
    ["Velvet Syndicate Cape","cape","#7F1D1D","#FACC15"],["Gold Toothpick","blade","#FACC15","#FEF08A"],
    ["Roomba Bumper Shield","shield","#1F2937","#38BDF8"],["Cat-Bell Trophy","medal","#F59E0B","#FEF3C7"],
    ["Dog-Bowl Helmet","cap","#EF4444","#FCA5A5"],["Sofa-Spring Boots","boots","#94A3B8","#E2E8F0"],
    ["Toaster-Lever Blade","blade","#38BDF8","#E0F2FE"],["Freezer Frost Halo","halo","#7DD3FC","#0284C7"],
    ["Stove-Flame Jetpack","jetpack","#F97316","#38BDF8"],["Landlord Keyblade","spear","#FBBF24","#92400E"],
    ["Enforcer Fedora","fedora","#18181B","#EF4444"],["Countertop Crown","crown","#F59E0B","#FEF08A"],
    ["Fondue Squire Helm","cap","#EAB308","#713F12"],["Gruyere Lance","spear","#FDE047","#B45309"],
    ["Ricotta Cape","cape","#F1F5F9","#60A5FA"],["Stilton Crest","badge","#3B82F6","#FDE047"],
    ["Roquefort Crown","crown","#60A5FA","#FFE066"],["Camembert Scepter","spear","#FBBF24","#A855F7"],
    ["Golden-Rind Cloak","cape","#D97706","#FEF08A"],["Vault-Key Medallion","medal","#FFE066","#FB8500"],
    ["Dairy Lord Crown","crown","#FFB703","#EF4444"],["Baron's Royal Cape","cape","#581C87","#FACC15"],
    ["Lab Safety Goggles","goggles","#38BDF8","#E2E8F0"],["Mini Lab Coat","poncho","#FFFFFF","#38BDF8"],
    ["Clipboard Shield","shield","#B45309","#F8FAFC"],["Test-Tube Jetpack","jetpack","#22C55E","#BBF7D0"],
    ["Centrifuge Halo","halo","#34D399","#059669"],["Bio-Hazard Badge","badge","#FACC15","#111827"],
    ["Laser-Pointer Saber","blade","#EF4444","#FCA5A5"],["Containment Visor","shades","#064E3B","#34D399"],
    ["Magnet Boots","boots","#EF4444","#3B82F6"],["Warlord Exo-Pack","jetpack","#475569","#38BDF8"],
    ["Gravity-Orb Halo","orb","#A855F7","#E9D5FF"],["Hourglass Cape","cape","#312E81","#FDE047"],
    ["Prophet's Wizard Hat","cone","#6D28D9","#FDE047"],["Void-Cheese Blade","blade","#9333EA","#F0ABFC"],
    ["Starlight Poncho","poncho","#1E3A8A","#FDE047"],["Astral Shield","shield","#6366F1","#C7D2FE"],
    ["Portal-Ring Halo","halo","#38BDF8","#F472B6"],["Gouda Sovereign Crown","crown","#FFE066","#A855F7"],
    ["Reality-Glitch Cloak","cape","#0F172A","#22D3EE"],["Demigod Spark Aura","aura","#FACC15","#FB923C"],
    ["Sky-Cracker Spear","spear","#38BDF8","#FEF08A"],["Orbiting Moon Cheese","orb","#FFB703","#FEF08A"],
    ["Cosmic Squeak Wings","wings","#A78BFA","#FDE047"],["Glitch-Frame Visor","shades","#020617","#22D3EE"],
    ["Celestial Halo","halo","#FFE066","#FFFFFF"],["Fate-Thread Cloak","cape","#4C1D95","#F472B6"],
    ["Titan Cheese Wings","wings","#FFB703","#FFF8EB"],["Herald's Golden Crown","crown","#FEF08A","#FB8500"],
    ["Divinity Crumb Orb","orb","#FFF8EB","#FFB703"],["Ascended God Wings","wings","#FFE066","#38BDF8"]
  ];

  const FESTIVALS = {
    newyear:      { key:"newyear",      tag:"NEW YEAR",       bg:"#0a0e1f", g1:"rgba(250,204,21,0.28)", g2:"rgba(56,189,248,0.22)",  gear:{ name:"New Year Party Hat",   kind:"party",     c1:"#3B82F6", c2:"#FDE047" } },
    lunar:        { key:"lunar",        tag:"LUNAR NEW YEAR", bg:"#1c0909", g1:"rgba(239,68,68,0.32)",  g2:"rgba(250,204,21,0.22)",  gear:{ name:"Golden Lantern Crown", kind:"lantern",   c1:"#DC2626", c2:"#FACC15" } },
    carnival:     { key:"carnival",     tag:"CARNIVAL",       bg:"#140921", g1:"rgba(168,85,247,0.30)", g2:"rgba(34,197,94,0.22)",   gear:{ name:"Masquerade Mask",      kind:"carnival",  c1:"#9333EA", c2:"#FACC15" } },
    valentine:    { key:"valentine",    tag:"VALENTINE'S",    bg:"#1c0b16", g1:"rgba(244,114,182,0.28)",g2:"rgba(251,113,133,0.20)", gear:{ name:"Heart Shades",         kind:"valentine", c1:"#EC4899", c2:"#FBCFE8" } },
    stpatrick:    { key:"stpatrick",    tag:"ST. PATRICK'S",  bg:"#071a10", g1:"rgba(34,197,94,0.30)",  g2:"rgba(250,204,21,0.20)",  gear:{ name:"Lucky Top Hat",        kind:"stpatrick", c1:"#16A34A", c2:"#FACC15" } },
    holi:         { key:"holi",         tag:"HOLI",           bg:"#140c1f", g1:"rgba(236,72,153,0.28)", g2:"rgba(34,211,238,0.22)",  gear:{ name:"Holi Splash Bandana",  kind:"holi",      c1:"#EC4899", c2:"#22D3EE" } },
    eid:          { key:"eid",          tag:"EID MUBARAK",    bg:"#081715", g1:"rgba(16,185,129,0.28)", g2:"rgba(250,204,21,0.20)",  gear:{ name:"Crescent Star Cap",    kind:"eid",       c1:"#059669", c2:"#FDE047" } },
    easter:       { key:"easter",       tag:"EASTER",         bg:"#141022", g1:"rgba(192,132,252,0.25)",g2:"rgba(110,231,183,0.22)", gear:{ name:"Easter Bunny Ears",    kind:"bunny",     c1:"#F8FAFC", c2:"#F9A8D4" } },
    songkran:     { key:"songkran",     tag:"SONGKRAN",       bg:"#081726", g1:"rgba(56,189,248,0.30)", g2:"rgba(250,204,21,0.20)",  gear:{ name:"Splash Goggles",       kind:"goggles",   c1:"#0EA5E9", c2:"#FEF08A" } },
    tanabata:     { key:"tanabata",     tag:"TANABATA",       bg:"#090f24", g1:"rgba(99,102,241,0.28)", g2:"rgba(52,211,153,0.20)",  gear:{ name:"Star-Wish Halo",       kind:"halo",      c1:"#FEF08A", c2:"#60A5FA" } },
    midautumn:    { key:"midautumn",    tag:"MOON FESTIVAL",  bg:"#0c1026", g1:"rgba(253,224,71,0.28)", g2:"rgba(251,146,60,0.20)",  gear:{ name:"Moon-Cheese Halo",     kind:"orb",       c1:"#FACC15", c2:"#FEF08A" } },
    oktoberfest:  { key:"oktoberfest",  tag:"OKTOBERFEST",    bg:"#0b1424", g1:"rgba(59,130,246,0.28)", g2:"rgba(245,158,11,0.20)",  gear:{ name:"Alpine Feather Hat",   kind:"alpine",    c1:"#15803D", c2:"#EF4444" } },
    halloween:    { key:"halloween",    tag:"HALLOWEEN",      bg:"#140b1c", g1:"rgba(249,115,22,0.30)", g2:"rgba(147,51,234,0.24)",  gear:{ name:"Spooky Witch Hat",     kind:"witch",     c1:"#581C87", c2:"#F97316" } },
    muertos:      { key:"muertos",      tag:"DIA DE MUERTOS", bg:"#190c1c", g1:"rgba(245,158,11,0.30)", g2:"rgba(236,72,153,0.24)",  gear:{ name:"Marigold Sombrero",    kind:"sombrero",  c1:"#F59E0B", c2:"#EC4899" } },
    diwali:       { key:"diwali",       tag:"DIWALI",         bg:"#1a0e07", g1:"rgba(245,158,11,0.32)", g2:"rgba(236,72,153,0.20)",  gear:{ name:"Diya Glow Crown",      kind:"diya",      c1:"#F59E0B", c2:"#FEF08A" } },
    thanksgiving: { key:"thanksgiving", tag:"THANKSGIVING",   bg:"#1a0f07", g1:"rgba(234,88,12,0.28)",  g2:"rgba(250,204,21,0.22)",  gear:{ name:"Harvest Pilgrim Hat",  kind:"pilgrim",   c1:"#27272A", c2:"#FACC15" } },
    christmas:    { key:"christmas",    tag:"CHRISTMAS",      bg:"#091812", g1:"rgba(220,38,38,0.26)",  g2:"rgba(34,197,94,0.24)",   gear:{ name:"Santa Hat & Scarf",    kind:"santa",     c1:"#DC2626", c2:"#FFFFFF" } }
  };

  const SEASONS = {
    winter: { key:"winter", tag:"WINTER", bg:"#0c1324", g1:"rgba(125,211,252,0.22)", g2:"rgba(255,183,3,0.14)" },
    spring: { key:"spring", tag:"SPRING", bg:"#150e1a", g1:"rgba(244,114,182,0.22)", g2:"rgba(255,183,3,0.16)" },
    summer: { key:"summer", tag:"SUMMER", bg:"#120e0b", g1:"rgba(255,183,3,0.26)",   g2:"rgba(251,133,0,0.18)" },
    autumn: { key:"autumn", tag:"AUTUMN", bg:"#160d0a", g1:"rgba(234,88,12,0.26)",   g2:"rgba(245,158,11,0.18)" }
  };

  const MOOD_THEMES = {
    fainted: { key:"fainted", label:"GROGGY • DIZZY", urgent:true,  bg:"#130c1f", g1:"rgba(168,85,247,0.32)", g2:"rgba(236,72,153,0.18)", accent:"#C084FC", accent2:"#F0ABFC", border:"#A855F7" },
    frozen:  { key:"frozen",  label:"WEAK • FROZEN",  urgent:true,  bg:"#0d1320", g1:"rgba(56,189,248,0.28)", g2:"rgba(239,68,68,0.22)",  accent:"#F87171", accent2:"#7DD3FC", border:"#EF4444" },
    ambush:  { key:"ambush",  label:"BATTLE-TESTED",  urgent:true,  bg:"#190d0a", g1:"rgba(249,115,22,0.32)", g2:"rgba(239,68,68,0.20)",  accent:"#FB923C", accent2:"#FDE047", border:"#F97316" },
    golden:  { key:"golden",  label:"GOLDEN FEAST",   urgent:false, bg:"#171106", g1:"rgba(255,215,0,0.34)",  g2:"rgba(251,146,60,0.22)", accent:"#FFE066", accent2:"#FFF8EB", border:"#FACC15" },
    hungry:  { key:"hungry",  label:"HUNGRY • ROUGH", urgent:false, bg:"#0f141e", g1:"rgba(96,165,250,0.22)", g2:"rgba(148,163,184,0.14)",accent:"#93C5FD", accent2:"#FBBF24", border:"#60A5FA" },
    cozy:    { key:"cozy",    label:"LUCKY • COZY",   urgent:false, bg:"#101024", g1:"rgba(129,140,248,0.26)",g2:"rgba(255,183,3,0.18)",  accent:"#A5B4FC", accent2:"#FFE066", border:"#818CF8" },
    cosmic:  { key:"cosmic",  label:"UNSTABLE POWER", urgent:false, bg:"#0c081a", g1:"rgba(139,92,246,0.32)", g2:"rgba(250,204,21,0.22)", accent:"#FDE047", accent2:"#C084FC", border:"#C084FC" },
    happy:   { key:"happy",   label:"HAPPY • FED",    urgent:false, bg:"#0e132b", g1:"rgba(255,224,102,0.24)",g2:"rgba(129,140,248,0.18)",accent:"#FFB703", accent2:"#FFE066", border:"#FFE066" }
  };

  const MOVABLE = [
    ["carnival",2026,2,15,16],["lunar",2026,2,17,19],["holi",2026,3,3,5],["eid",2026,3,19,21],
    ["easter",2026,4,4,6],["eid",2026,5,26,28],["midautumn",2026,9,24,26],["diwali",2026,11,7,9],
    ["thanksgiving",2026,11,25,27],["lunar",2027,2,5,7],["carnival",2027,2,8,10],["eid",2027,3,9,11],
    ["holi",2027,3,21,23],["easter",2027,3,27,29],["eid",2027,5,16,18],["midautumn",2027,9,14,16],
    ["diwali",2027,10,28,29],["thanksgiving",2027,11,24,26]
  ];

  const WING_SVG = `<svg viewBox="0 0 36 28" fill="none" aria-hidden="true">
    <ellipse cx="18" cy="5.5" rx="7.5" ry="2.6" stroke="#FFE066" stroke-width="2.2"/>
    <path d="M15 15 C10 6 4 8 2 11 C5 15 9 16 12 16 C8 18 10 21 15 18 Z" fill="#FFF7D6"/>
    <path d="M21 15 C26 6 32 8 34 11 C31 15 27 16 24 16 C28 18 26 21 21 18 Z" fill="#FFF7D6"/>
    <circle cx="18" cy="16" r="2.7" fill="#FFE066"/>
  </svg>`;

  const urlParams = new URLSearchParams(location.search);
  let angelActive = false;
  let transitioning = false;
  let angelData = {
    mike: { xp: 0, hp: 100, timeline: 1, streak: 0, best_streak: 0, top_user: "", top_score: 0, last_scene: "Sniffing around under the floorboards." },
    topHelper: null,
    helpers: []
  };

  let bgCanvas, bgCtx, bgW = window.innerWidth, bgH = window.innerHeight;
  let mikeCanvas, mikeCtx;
  let rafId = null;
  let spinAngle = 0, dragVel = 0, isDragging = false, lastDragX = 0, manualSpinUntil = 0;

  function esc(str) {
    return String(str ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;" }[c]));
  }

  function rRect(c, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    c.beginPath();
    c.moveTo(x + rad, y); c.lineTo(x + w - rad, y);
    c.quadraticCurveTo(x + w, y, x + w, y + rad);
    c.lineTo(x + w, y + h - rad);
    c.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    c.lineTo(x + rad, y + h);
    c.quadraticCurveTo(x, y + h, x, y + h - rad);
    c.lineTo(x, y + rad);
    c.quadraticCurveTo(x, y, x + rad, y);
    c.closePath();
  }

  function drawMiniCheese(c, size) {
    const k = size / 64;
    c.scale(k, k); c.translate(-32, -32);
    c.beginPath();
    c.moveTo(6, 34); c.lineTo(48, 12); c.lineTo(58, 28); c.lineTo(58, 49);
    c.quadraticCurveTo(58, 54, 52, 54); c.lineTo(10, 54);
    c.quadraticCurveTo(6, 54, 6, 49); c.closePath();
    c.fillStyle = "#FFB703"; c.fill();
    c.beginPath();
    c.moveTo(6, 34); c.lineTo(48, 12); c.lineTo(58, 28); c.lineTo(10, 36); c.closePath();
    c.fillStyle = "#FFE066"; c.fill();
    c.fillStyle = "#B45309";
    c.beginPath(); c.arc(23, 43, 4.5, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.arc(40, 41, 6, 0, Math.PI * 2); c.fill();
  }

  function getLevelProgress(totalXp) {
    let xp = Math.max(0, Math.floor(Number(totalXp) || 0));
    let level = 1;
    while (level < 100) {
      const xpNeeded = 40 + 3 * (level - 1);
      if (xp < xpNeeded) return { level, xpInLevel: xp, xpNeeded };
      xp -= xpNeeded;
      level++;
    }
    return { level: 100, xpInLevel: 334, xpNeeded: 334 };
  }

  // shift utc by +6h so festivals roll over a bit earlier for most of the server
  function detectWorldEvent() {
    const fOv = (urlParams.get("fest") || "").toLowerCase().trim();
    if (fOv && FESTIVALS[fOv]) return { festival: FESTIVALS[fOv], season: SEASONS.winter };
    const sOv = (urlParams.get("season") || "").toLowerCase().trim();
    if (sOv && SEASONS[sOv]) return { festival: null, season: SEASONS[sOv] };

    const d = new Date(Date.now() + 6 * 3600000);
    const y = d.getUTCFullYear(), m = d.getUTCMonth() + 1, day = d.getUTCDate();
    let festival = null;
    if ((m === 12 && day === 31) || (m === 1 && day <= 2)) festival = FESTIVALS.newyear;
    else if (m === 2 && day >= 13 && day <= 14) festival = FESTIVALS.valentine;
    else if (m === 3 && day >= 16 && day <= 18) festival = FESTIVALS.stpatrick;
    else if (m === 4 && day >= 13 && day <= 15) festival = FESTIVALS.songkran;
    else if (m === 7 && day >= 6 && day <= 8) festival = FESTIVALS.tanabata;
    else if (m === 9 && day >= 19 && day <= 21) festival = FESTIVALS.oktoberfest;
    else if ((m === 10 && day >= 30) || (m === 11 && day === 1)) festival = FESTIVALS.halloween;
    else if (m === 11 && day >= 2 && day <= 3) festival = FESTIVALS.muertos;
    else if (m === 12 && day >= 24 && day <= 26) festival = FESTIVALS.christmas;
    else {
      const mv = MOVABLE.find(e => e[1] === y && e[2] === m && day >= e[3] && day <= e[4]);
      if (mv) festival = FESTIVALS[mv[0]];
    }

    let season = SEASONS.summer;
    if (m === 12 || m <= 2) season = SEASONS.winter;
    else if (m <= 5) season = SEASONS.spring;
    else if (m >= 9 && m <= 11) season = SEASONS.autumn;
    return { festival, season };
  }

  function detectMood(scene, hp, level) {
    const ov = (urlParams.get("mood") || "").toLowerCase().trim();
    if (ov && MOOD_THEMES[ov]) return MOOD_THEMES[ov];
    const s = String(scene || "").toLowerCase();
    if (/faint|passed out|groggy|dizzy|zero hp|0 hp|reviv|sacrific|knocked out/.test(s)) return MOOD_THEMES.fainted;
    if (hp <= 20) return MOOD_THEMES.frozen;
    if (/ambush|cat|roomba|vacuum|broom|trap|rescued|bruised|escaped|disaster|defender|scrape|scrambled/.test(s)) return MOOD_THEMES.ambush;
    if (/golden cheese|glowing wheel|legendary/.test(s)) return MOOD_THEMES.golden;
    if (hp <= 50 || /hungry|starv|rough|nobody showed|waited|missed|rummaged|empty kitchen|stale crumb|worn out|stuck|wedged/.test(s)) return MOOD_THEMES.hungry;
    if (/towel|sock|cozy|rest|lucky|vent|slipper|earbud|nap|bless|shook it off|warm|nudged/.test(s)) return MOOD_THEMES.cozy;
    if (level >= 90) return MOOD_THEMES.cosmic;
    return MOOD_THEMES.happy;
  }

  function getActiveState() {
    const m = angelData.mike || {};
    const xp = Math.max(0, Number(m.xp) || 0);
    const hp = Math.max(0, Math.min(100, Number(m.hp ?? 100)));
    const prog = getLevelProgress(xp);
    const lvOv = parseInt(urlParams.get("lv") || "0", 10);
    const level = lvOv > 0 ? Math.min(100, lvOv) : prog.level;
    const xpNeeded = level >= 100 ? 334 : (40 + 3 * (level - 1));
    const xpInLevel = lvOv > 0 ? Math.floor(xpNeeded * 0.45) : prog.xpInLevel;
    const scene = m.last_scene || "Sniffing around under the floorboards.";
    const mood = detectMood(scene, hp, level);
    const world = detectWorldEvent();
    const activeEvent = world.festival || world.season;
    const accTuple = ACCESSORIES[Math.min(99, level - 1)] || ACCESSORIES[0];
    const levelGear = { name: accTuple[0], kind: accTuple[1], c1: accTuple[2], c2: accTuple[3] };
    const worn = world.festival ? world.festival.gear : levelGear;
    return { m, xp, hp, level, xpInLevel, xpNeeded, scene, mood, world, activeEvent, levelGear, worn };
  }

  function applyDynamicTheme(st) {
    if (!angelActive) {
      document.body.style.backgroundColor = "";
      document.body.style.backgroundImage = "";
      return;
    }
    const { mood, activeEvent } = st;
    const bgBase = mood.urgent ? mood.bg : activeEvent.bg;
    const glow1 = mood.urgent ? mood.g1 : activeEvent.g1;
    const glow2 = mood.urgent ? mood.g2 : activeEvent.g2;

    document.body.style.backgroundColor = bgBase;
    document.body.style.backgroundImage =
      `radial-gradient(ellipse 85% 48% at 50% 0%, ${glow1}, transparent 68%),` +
      `radial-gradient(ellipse 65% 45% at 85% 22%, ${glow2}, transparent 70%),` +
      `linear-gradient(180deg, ${bgBase} 0%, #151428 55%, ${bgBase} 100%)`;

    const mainCard = document.getElementById("angelMainCard");
    if (mainCard) {
      mainCard.style.borderColor = `${mood.border}99`;
      mainCard.style.boxShadow = `0 24px 60px rgba(6,8,22,0.65), 0 0 36px ${mood.g1}`;
    }
    const stage = document.getElementById("angelMikeStage");
    if (stage) {
      stage.style.background =
        `radial-gradient(ellipse 65% 85% at 50% 10%, ${glow1}, transparent 72%),` +
        `radial-gradient(ellipse 55% 35% at 50% 88%, ${mood.g1}, transparent 75%)`;
    }
    const moodPill = document.getElementById("angelMoodPill");
    if (moodPill) {
      moodPill.style.borderColor = mood.border;
      moodPill.style.color = mood.accent2;
    }
    const sceneBox = document.getElementById("angelSceneBox");
    if (sceneBox) sceneBox.style.borderLeftColor = mood.accent;
  }

  function injectUI() {
    if (document.getElementById("angelWrap")) return;

    bgCanvas = document.createElement("canvas");
    bgCanvas.id = "angelBgCanvas";
    document.body.insertBefore(bgCanvas, document.body.firstChild);
    bgCtx = bgCanvas.getContext("2d");

    const veil = document.createElement("div");
    veil.id = "angelFlashVeil";
    veil.className = "angel-flash-veil";
    document.body.appendChild(veil);

    let toggleBtn = document.getElementById("angelToggleBtn");
    if (!toggleBtn) {
      const navBrand = document.querySelector(".nav-brand");
      const brandTitle = navBrand?.querySelector(".brand-title");
      if (navBrand && brandTitle) {
        toggleBtn = document.createElement("button");
        toggleBtn.id = "angelToggleBtn";
        toggleBtn.type = "button";
        toggleBtn.className = "angel-toggle-btn";
        toggleBtn.title = "Open Cheesian Angel Sanctuary";
        toggleBtn.setAttribute("aria-label", "Toggle Cheesian Angel Sanctuary");
        toggleBtn.innerHTML = WING_SVG;
        brandTitle.insertAdjacentElement("afterend", toggleBtn);
      }
    }
    if (toggleBtn && !toggleBtn.dataset.bound) {
      toggleBtn.dataset.bound = "1";
      toggleBtn.addEventListener("click", () => toggleAngelMode());
    }

    let drawerBtn = document.getElementById("drawerAngelBtn");
    if (!drawerBtn) {
      const drawerNav = document.querySelector(".drawer-nav");
      if (drawerNav) {
        const firstSec = drawerNav.querySelector(".drawer-sec-title");
        drawerBtn = document.createElement("button");
        drawerBtn.id = "drawerAngelBtn";
        drawerBtn.type = "button";
        drawerBtn.className = "drawer-item";
        drawerBtn.innerHTML = "🪽 Cheesian Angel Sanctuary";
        if (firstSec) firstSec.insertAdjacentElement("afterend", drawerBtn);
        else drawerNav.prepend(drawerBtn);
      }
    }
    if (drawerBtn && !drawerBtn.dataset.bound) {
      drawerBtn.dataset.bound = "1";
      drawerBtn.addEventListener("click", () => {
        if (typeof window.closeDrawer === "function") window.closeDrawer();
        toggleAngelMode(true);
      });
    }

    // wrap the main drawer tab switcher so picking a normal tab exits angel mode first
    if (typeof window.navDrawerTab === "function" && !window.__angelWrappedDrawer) {
      window.__angelWrappedDrawer = true;
      const origNav = window.navDrawerTab;
      window.navDrawerTab = function (tab) {
        if (angelActive) setAngelState(false, true);
        origNav(tab);
      };
    }

    // check if angel.png exists before swapping out the fallback wing svg
    const probe = new Image();
    probe.onload = () => {
      const tb = document.getElementById("angelToggleBtn");
      if (tb) tb.innerHTML = `<img class="angel-btn-art" src="angel.png" alt="Cheesian Angel" />`;
      const emb = document.getElementById("angelEmblemBox");
      if (emb) emb.innerHTML = `<img src="angel.png" alt="Cheesian Angel" />`;
    };
    probe.src = "angel.png";

    const shell = document.getElementById("siteShell") || document.body;
    const wrap = document.createElement("section");
    wrap.id = "angelWrap";
    wrap.className = "angel-wrap";
    wrap.innerHTML = `
      <div class="angel-card" id="angelMainCard">
        <div class="angel-head">
          <div class="angel-head-left">
            <div class="angel-emblem" id="angelEmblemBox">${WING_SVG}</div>
            <div style="min-width:0;">
              <div class="angel-kicker">Cheesian Angel • Watch Report</div>
              <div class="angel-title">Mike's Sanctuary</div>
            </div>
          </div>
          <div class="angel-pills">
            <span class="angel-pill gold" id="angelTimelinePill" style="display:none;">TIMELINE #2</span>
            <span class="angel-pill" id="angelMoodPill">HAPPY • FED</span>
            <span class="angel-pill"><span class="live-dot"></span>LIVE</span>
          </div>
        </div>

        <div class="angel-mike-stage" id="angelMikeStage">
          <div class="angel-stage-badges">
            <span class="angel-pill gold" id="angelLvPill">LV. 1</span>
            <span class="angel-pill" id="angelEventPill">WINTER</span>
          </div>
          <canvas id="angelMikeCanvas" width="320" height="280"></canvas>
          <div class="angel-plate-row">
            <span class="angel-gear-plate" id="angelGearPlate">BOTTLE-CAP HELMET</span>
          </div>
        </div>

        <div class="angel-stats-body">
          <div class="angel-rank-box">
            <div>
              <div class="angel-sub-lbl">Current Rank</div>
              <div class="angel-rank-name" id="angelRankName">Crumbs Slave</div>
              <div class="angel-acc-line" id="angelAccLine">Accessory: Bottle-Cap Helmet</div>
            </div>
            <div style="text-align:right;">
              <div class="angel-sub-lbl">Total XP</div>
              <div style="font-size:1.05rem;font-weight:900;color:#fff3b0;margin-top:2px;" id="angelTotalXp">0 XP</div>
            </div>
          </div>

          <div class="angel-bars-box">
            <div>
              <div class="angel-bar-head">
                <span style="color:#ffe066;" id="angelXpLabel">ASCENSION</span>
                <span id="angelXpTxt">0 / 40 XP</span>
              </div>
              <div class="angel-bar-track"><div class="angel-bar-fill xp" id="angelXpBar" style="width:3%;"></div></div>
            </div>
            <div>
              <div class="angel-bar-head">
                <span id="angelHpLabel" style="color:#34d399;">VITALITY • HEALTHY</span>
                <span id="angelHpTxt">100 / 100 HP</span>
              </div>
              <div class="angel-bar-track"><div class="angel-bar-fill" id="angelHpBar" style="width:100%;background:#34d399;"></div></div>
            </div>
          </div>

          <div class="angel-split-grid">
            <div class="angel-mini-card">
              <div class="angel-sub-lbl">Blessing Streak</div>
              <div class="angel-streak-num" id="angelStreakNum">0</div>
              <div style="font-size:0.78rem;color:#d6c9b8;font-weight:750;margin-top:4px;" id="angelBestStreak">Best: 0</div>
            </div>
            <div class="angel-mini-card" style="border-color:rgba(255,224,102,0.38);">
              <div class="angel-sub-lbl" style="color:#ffe066;">Archangel On Duty</div>
              <div class="angel-arch-row" id="angelArchBox">
                <div class="angel-helper-fallback">?</div>
                <div>
                  <div style="font-weight:900;font-size:1rem;color:#fffbf0;">Nobody Yet</div>
                  <div style="font-size:0.78rem;color:#ffe066;font-weight:750;">Help Mike out in Discord!</div>
                </div>
              </div>
            </div>
          </div>

          <div class="angel-scene-box" id="angelSceneBox">
            <div class="angel-sub-lbl" style="color:#ffe066;">Observed From Above</div>
            <div class="angel-scene-txt" id="angelSceneTxt">Sniffing around under the floorboards.</div>
          </div>
        </div>
      </div>

      <div class="angel-card">
        <div class="angel-board-head">
          <div style="display:flex;align-items:center;gap:8px;">
            <span style="color:#ffe066;font-size:1.1rem;">✦</span>
            <div>
              <div style="font-weight:950;font-size:1.05rem;color:#fff3c4;">Angel Helpers Board</div>
              <div style="font-size:0.74rem;color:#d6c9b8;font-weight:700;">People helping Mike out in Discord</div>
            </div>
          </div>
          <span class="angel-pill gold" id="angelHelperCount">0 HELPERS</span>
        </div>

        <div class="angel-board-body">
          <div class="angel-search-wrap">
            <svg class="search-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            <input id="angelSearchInput" type="search" placeholder="Search any Angel Helper..." autocomplete="off" />
          </div>
          <div class="angel-helper-list" id="angelHelperList">
            <div class="empty-state" style="background:rgba(14,16,34,0.6);">Loading Angel Helpers...</div>
          </div>
          <button class="angel-back-btn" type="button" id="angelBackBtn">🧀 Back to Mike's Fanclub</button>
        </div>
      </div>
    `;
    shell.appendChild(wrap);

    mikeCanvas = document.getElementById("angelMikeCanvas");
    mikeCtx = mikeCanvas.getContext("2d");

    document.getElementById("angelSearchInput").addEventListener("input", renderHelpersList);
    document.getElementById("angelBackBtn").addEventListener("click", () => toggleAngelMode(false));

    mikeCanvas.addEventListener("pointerdown", e => {
      isDragging = true;
      lastDragX = e.clientX;
      dragVel = 0;
      manualSpinUntil = performance.now() + 3500;
      mikeCanvas.setPointerCapture?.(e.pointerId);
    });
    window.addEventListener("pointermove", e => {
      if (!isDragging) return;
      const dx = e.clientX - lastDragX;
      lastDragX = e.clientX;
      spinAngle += dx * 0.014;
      dragVel = dx * 0.014;
      manualSpinUntil = performance.now() + 3200;
    });
    window.addEventListener("pointerup", () => { isDragging = false; });
    window.addEventListener("pointercancel", () => { isDragging = false; });
  }

  function resizeCanvases() {
    if (!bgCanvas || !mikeCanvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    bgW = window.innerWidth;
    bgH = window.innerHeight;
    bgCanvas.width = Math.floor(bgW * dpr);
    bgCanvas.height = Math.floor(bgH * dpr);
    bgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    mikeCanvas.width = Math.floor(320 * dpr);
    mikeCanvas.height = Math.floor(280 * dpr);
    mikeCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function applyAngelUI() {
    const st = getActiveState();
    const { m, xp, hp, level, xpInLevel, xpNeeded, scene, mood, world, activeEvent, levelGear, worn } = st;
    const tl = Math.max(1, Number(m.timeline) || 1);
    const streak = Math.max(0, Number(m.streak) || 0);
    const bestStreak = Math.max(streak, Number(m.best_streak) || 0);
    const rank = RANKS[level - 1] || RANKS[0];
    const isFrozen = hp <= 20;

    applyDynamicTheme(st);

    document.getElementById("angelLvPill").textContent = `LV. ${level}`;
    const evPill = document.getElementById("angelEventPill");
    evPill.textContent = activeEvent.tag;
    evPill.classList.toggle("gold", Boolean(world.festival));
    document.getElementById("angelMoodPill").textContent = mood.label;

    const tlPill = document.getElementById("angelTimelinePill");
    if (tl > 1) {
      tlPill.style.display = "inline-flex";
      tlPill.textContent = `TIMELINE #${tl}`;
    } else {
      tlPill.style.display = "none";
    }

    const plateTxt = world.festival ? `FESTIVAL: ${worn.name}` : worn.name;
    document.getElementById("angelGearPlate").textContent = plateTxt.toUpperCase();
    document.getElementById("angelRankName").textContent = rank;
    document.getElementById("angelAccLine").textContent = `Accessory: ${levelGear.name}`;
    document.getElementById("angelTotalXp").textContent = `${xp.toLocaleString()} XP`;

    const xpPct = level >= 100 ? 100 : Math.max(3, Math.round((xpInLevel / xpNeeded) * 100));
    document.getElementById("angelXpLabel").textContent = isFrozen ? "ASCENSION (FROZEN!)" : "ASCENSION";
    document.getElementById("angelXpTxt").textContent = level >= 100 ? "MAX LV" : `${xpInLevel} / ${xpNeeded} XP`;
    const xpBar = document.getElementById("angelXpBar");
    xpBar.style.width = `${xpPct}%`;
    xpBar.classList.toggle("frozen", isFrozen);

    const hpState = hp <= 20 ? "WEAK • FROZEN" : (hp <= 50 ? "HUNGRY" : "HEALTHY");
    const hpColor = hp <= 20 ? "#F87171" : (hp <= 50 ? "#FBBF24" : "#34D399");
    const hpLbl = document.getElementById("angelHpLabel");
    hpLbl.textContent = `VITALITY • ${hpState}`;
    hpLbl.style.color = hpColor;
    document.getElementById("angelHpTxt").textContent = `${hp} / 100 HP`;
    const hpBar = document.getElementById("angelHpBar");
    hpBar.style.width = `${Math.max(3, hp)}%`;
    hpBar.style.background = hpColor;

    document.getElementById("angelStreakNum").textContent = streak.toLocaleString();
    document.getElementById("angelBestStreak").textContent = `Best: ${bestStreak.toLocaleString()}`;
    document.getElementById("angelSceneTxt").textContent = scene;

    const top = angelData.topHelper;
    const archBox = document.getElementById("angelArchBox");
    if (top) {
      const init = esc((top.username || "?")[0].toUpperCase());
      const av = top.avatar_url
        ? `<img class="angel-arch-av" src="${esc(top.avatar_url)}" alt="" onerror="this.outerHTML='<div class=\\'angel-helper-fallback\\'>${init}</div>'" />`
        : `<div class="angel-helper-fallback">${init}</div>`;
      archBox.innerHTML = `${av}<div style="min-width:0;"><div style="font-weight:900;font-size:1rem;color:#fffbf0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(top.username)}</div><div style="font-size:0.8rem;color:#ffe066;font-weight:800;">${Number(top.assists || 0).toLocaleString()} assists</div></div>`;
    } else {
      archBox.innerHTML = `<div class="angel-helper-fallback">?</div><div><div style="font-weight:900;font-size:1rem;color:#fffbf0;">Nobody Yet</div><div style="font-size:0.78rem;color:#ffe066;font-weight:750;">Help Mike out in Discord!</div></div>`;
    }

    renderHelpersList();
  }

  function renderHelpersList() {
    const listEl = document.getElementById("angelHelperList");
    const countEl = document.getElementById("angelHelperCount");
    const q = (document.getElementById("angelSearchInput")?.value || "").trim().toLowerCase();
    const helpers = angelData.helpers || [];
    countEl.textContent = `${helpers.length} HELPER${helpers.length === 1 ? "" : "S"}`;

    const filtered = helpers.filter(h => !q || h.username.toLowerCase().includes(q) || String(h.user_id).includes(q));
    if (!helpers.length) {
      listEl.innerHTML = `<div class="empty-state" style="background:rgba(14,16,34,0.6);">Nobody has helped Mike out yet!</div>`;
      return;
    }
    if (!filtered.length) {
      listEl.innerHTML = `<div class="empty-state" style="background:rgba(14,16,34,0.6);">No Angel Helpers match "${esc(q)}".</div>`;
      return;
    }

    const maxScore = Math.max(1, helpers[0]?.assists || 1);
    listEl.innerHTML = filtered.map(h => {
      const topCls = h.rank <= 3 ? `top${h.rank}` : "";
      const pct = Math.max(6, Math.round((h.assists / maxScore) * 100));
      const init = esc((h.username || "H")[0].toUpperCase());
      const av = h.avatar_url
        ? `<img class="angel-helper-av" src="${esc(h.avatar_url)}" alt="" loading="lazy" onerror="this.outerHTML='<div class=\\'angel-helper-fallback\\'>${init}</div>'" />`
        : `<div class="angel-helper-fallback">${init}</div>`;
      const archTag = h.rank === 1 ? `<span class="angel-arch-tag">🪽 ARCHANGEL</span>` : "";
      return `
        <div class="angel-helper-row ${topCls}">
          <div class="angel-rank-badge">#${h.rank}</div>
          ${av}
          <div class="angel-helper-main">
            <span class="angel-helper-name">${esc(h.username)}</span>
            ${archTag}
          </div>
          <div class="angel-assists-pill">${Number(h.assists).toLocaleString()} assists</div>
          <div class="angel-helper-prog" style="width:${pct}%;"></div>
        </div>
      `;
    }).join("");
  }

  async function fetchAngelData() {
    const headers = { apikey: SB_KEY, Accept: "application/json" };
    try {
      const [mikeRes, helpRes, lbRes] = await Promise.all([
        fetch(`${SB_URL}/rest/v1/mike_status?id=eq.1&limit=1`, { headers, cache: "no-store" }),
        fetch(`${SB_URL}/rest/v1/angel_helpers?assists=gt.0&order=assists.desc&limit=200`, { headers, cache: "no-store" }),
        fetch(`${SB_URL}/rest/v1/leaderboard?select=user_id,username,avatar_url&limit=300`, { headers, cache: "no-store" })
      ]);

      const mikeRows = mikeRes.ok ? await mikeRes.json() : [];
      const helpRows = helpRes.ok ? await helpRes.json() : [];
      const lbRows = lbRes.ok ? await lbRes.json() : [];

      const lbMap = new Map(lbRows.map(r => [String(r.user_id), r]));
      const mike = mikeRows?.[0] || angelData.mike;

      const helpers = helpRows.map((r, i) => {
        const uid = String(r.user_id || "");
        const lb = lbMap.get(uid);
        return {
          rank: i + 1,
          user_id: uid,
          username: r.username || lb?.username || `Helper #${uid.slice(-4)}`,
          avatar_url: r.avatar_url || lb?.avatar_url || "",
          assists: Number(r.assists || 0)
        };
      });

      const topId = String(mike.top_user || "").trim();
      const topHelper = helpers.find(h => h.user_id === topId) || helpers[0] || null;

      angelData = { mike, topHelper, helpers };
      applyAngelUI();
    } catch (_) {}
  }

  // background weather particles for whatever season, festival, or mood is active (took out feathers, looked messy)
  function drawAmbientWorldSky(now, st) {
    const t = now * 0.001;
    const fk = st.world.festival?.key || null;
    const sk = st.world.season.key;
    const moodKey = st.mood.key;
    bgCtx.clearRect(0, 0, bgW, bgH);

    // soft light beams from the top
    for (let r = -2; r <= 2; r++) {
      const sway = Math.sin(t * 0.55 + r) * 24;
      const rayG = bgCtx.createLinearGradient(bgW / 2, 0, bgW / 2 + r * 200 + sway, bgH * 0.72);
      rayG.addColorStop(0, st.mood.urgent ? "rgba(255,255,255,0.06)" : "rgba(255,244,194,0.10)");
      rayG.addColorStop(1, "rgba(0,0,0,0)");
      bgCtx.fillStyle = rayG;
      bgCtx.beginPath();
      bgCtx.moveTo(bgW / 2 + r * 34 - 22, 0);
      bgCtx.lineTo(bgW / 2 + r * 34 + 22, 0);
      bgCtx.lineTo(bgW / 2 + r * 220 + 85 + sway, bgH * 0.75);
      bgCtx.lineTo(bgW / 2 + r * 220 - 85 + sway, bgH * 0.75);
      bgCtx.closePath();
      bgCtx.fill();
    }

    // weather particles matching the /mike-status gif
    if (fk === "christmas") {
      const bulbs = ["#EF4444", "#22C55E", "#FACC15", "#38BDF8"];
      const count = Math.max(10, Math.floor(bgW / 48));
      for (let i = 0; i < count; i++) {
        bgCtx.fillStyle = bulbs[i % 4];
        bgCtx.globalAlpha = 0.45 + 0.5 * Math.abs(Math.sin(t * 2 + i));
        bgCtx.beginPath();
        bgCtx.arc(24 + i * (bgW / count), 66 + Math.sin(i * 0.9) * 6, 4.2, 0, Math.PI * 2);
        bgCtx.fill();
      }
      bgCtx.globalAlpha = 1;
      for (let i = 0; i < 32; i++) {
        bgCtx.fillStyle = "rgba(255,255,255,0.52)";
        const sx = ((i * 113 + Math.sin(t * 0.9 + i) * 22) % bgW + bgW) % bgW;
        const sy = ((i * 79 + t * (44 + (i % 4) * 10)) % (bgH + 30)) - 15;
        bgCtx.beginPath(); bgCtx.arc(sx, sy, 2 + (i % 3), 0, Math.PI * 2); bgCtx.fill();
      }
    } else if (fk === "halloween") {
      for (let i = 0; i < 14; i++) {
        const px = ((i * 127 + Math.sin(t + i) * 22) % bgW + bgW) % bgW;
        const py = ((i * 91 + t * 38) % (bgH + 40)) - 20;
        bgCtx.save(); bgCtx.translate(px, py); bgCtx.globalAlpha = 0.36;
        if (i % 2 === 0) {
          bgCtx.fillStyle = "#F97316"; bgCtx.beginPath(); bgCtx.ellipse(0, 0, 9, 7, 0, 0, Math.PI * 2); bgCtx.fill();
          bgCtx.fillStyle = "#22C55E"; bgCtx.fillRect(-1.5, -10, 3, 4);
        } else {
          bgCtx.fillStyle = "#C084FC"; bgCtx.beginPath();
          bgCtx.moveTo(-10, -2); bgCtx.quadraticCurveTo(-4, -8, 0, -2);
          bgCtx.quadraticCurveTo(4, -8, 10, -2); bgCtx.quadraticCurveTo(0, 4, -10, -2); bgCtx.fill();
        }
        bgCtx.restore();
      }
    } else if (fk === "newyear") {
      const cols = ["#FDE047", "#38BDF8", "#F472B6", "#34D399"];
      for (let b = 0; b < 4; b++) {
        const cx = (bgW * (0.18 + b * 0.21)), cy = 110 + (b % 2) * 140;
        const r = ((t * 52 + b * 24) % 72);
        bgCtx.globalAlpha = Math.max(0.04, 0.55 - r / 120);
        for (let k = 0; k < 8; k++) {
          const a = (k / 8) * Math.PI * 2;
          bgCtx.fillStyle = cols[(b + k) % 4];
          bgCtx.beginPath(); bgCtx.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 3, 0, Math.PI * 2); bgCtx.fill();
        }
      }
      bgCtx.globalAlpha = 1;
    } else if (fk === "lunar") {
      for (let i = 0; i < 14; i++) {
        const lx = ((i * 119 + Math.sin(t + i) * 16) % bgW + bgW) % bgW;
        const ly = bgH - ((i * 89 + t * 36) % (bgH + 50));
        bgCtx.save(); bgCtx.globalAlpha = 0.36;
        bgCtx.fillStyle = "#EF4444"; bgCtx.beginPath(); bgCtx.ellipse(lx, ly, 8, 11, 0, 0, Math.PI * 2); bgCtx.fill();
        bgCtx.fillStyle = "#FACC15"; bgCtx.fillRect(lx - 4, ly - 12, 8, 3); bgCtx.fillRect(lx - 4, ly + 9, 8, 3);
        bgCtx.restore();
      }
    } else if (fk === "carnival") {
      const cols = ["#A855F7", "#FACC15", "#22C55E", "#EC4899", "#38BDF8"];
      for (let i = 0; i < 28; i++) {
        const cx = ((i * 97 + Math.sin(t * 1.2 + i) * 20) % bgW + bgW) % bgW;
        const cy = ((i * 73 + t * 48) % (bgH + 40)) - 20;
        bgCtx.save(); bgCtx.translate(cx, cy); bgCtx.rotate(t * 2 + i);
        bgCtx.fillStyle = cols[i % cols.length]; bgCtx.globalAlpha = 0.42; bgCtx.fillRect(-5, -2.5, 10, 5);
        bgCtx.restore();
      }
    } else if (fk === "valentine") {
      for (let i = 0; i < 18; i++) {
        const hx = ((i * 107 + Math.sin(t + i) * 16) % bgW + bgW) % bgW;
        const hy = bgH - ((i * 83 + t * 40) % (bgH + 50));
        bgCtx.save(); bgCtx.translate(hx, hy); bgCtx.globalAlpha = 0.36;
        bgCtx.fillStyle = i % 2 === 0 ? "#F472B6" : "#FB7185";
        bgCtx.beginPath(); bgCtx.arc(-4, -2, 4.5, 0, Math.PI * 2); bgCtx.arc(4, -2, 4.5, 0, Math.PI * 2);
        bgCtx.moveTo(-8.5, -1); bgCtx.lineTo(0, 9); bgCtx.lineTo(8.5, -1); bgCtx.fill();
        bgCtx.restore();
      }
    } else if (fk === "stpatrick") {
      for (let i = 0; i < 18; i++) {
        const cx = ((i * 113 + Math.sin(t + i) * 16) % bgW + bgW) % bgW;
        const cy = ((i * 89 + t * 44) % (bgH + 40)) - 20;
        bgCtx.save(); bgCtx.translate(cx, cy); bgCtx.globalAlpha = 0.38;
        bgCtx.fillStyle = i % 4 === 0 ? "#FACC15" : "#22C55E";
        bgCtx.beginPath(); bgCtx.arc(-3.5, -2, 3.8, 0, Math.PI * 2); bgCtx.arc(3.5, -2, 3.8, 0, Math.PI * 2); bgCtx.arc(0, 3.5, 3.8, 0, Math.PI * 2); bgCtx.fill();
        bgCtx.restore();
      }
    } else if (fk === "holi") {
      const holiCols = ["#EC4899", "#22D3EE", "#FACC15", "#4ADE80", "#A855F7", "#FB923C"];
      for (let i = 0; i < 26; i++) {
        bgCtx.fillStyle = holiCols[i % holiCols.length]; bgCtx.globalAlpha = 0.28;
        const hx = ((i * 101 + Math.sin(t + i) * 18) % bgW + bgW) % bgW;
        const hy = ((i * 79 + t * 42) % (bgH + 40)) - 20;
        bgCtx.beginPath(); bgCtx.arc(hx, hy, 5 + (i % 5) * 2, 0, Math.PI * 2); bgCtx.fill();
      }
      bgCtx.globalAlpha = 1;
    } else if (fk === "easter") {
      const eggCols = ["#F9A8D4", "#A7F3D0", "#FDE68A", "#C4B5FD", "#BAE6FD"];
      for (let i = 0; i < 18; i++) {
        bgCtx.save(); bgCtx.globalAlpha = 0.36; bgCtx.fillStyle = eggCols[i % eggCols.length];
        const ex = ((i * 109 + Math.sin(t + i) * 16) % bgW + bgW) % bgW;
        const ey = ((i * 83 + t * 40) % (bgH + 40)) - 20;
        bgCtx.beginPath(); bgCtx.ellipse(ex, ey, 5.5, 7.5, Math.sin(t + i) * 0.2, 0, Math.PI * 2); bgCtx.fill();
        bgCtx.restore();
      }
    } else if (fk === "songkran") {
      for (let i = 0; i < 26; i++) {
        bgCtx.fillStyle = i % 2 === 0 ? "rgba(56,189,248,0.44)" : "rgba(186,230,253,0.38)";
        const sx = ((i * 97 + Math.sin(t * 1.1 + i) * 16) % bgW + bgW) % bgW;
        const sy = ((i * 73 + t * 56) % (bgH + 40)) - 20;
        bgCtx.beginPath(); bgCtx.arc(sx, sy, 3 + (i % 4), 0, Math.PI * 2); bgCtx.fill();
      }
    } else if (fk === "tanabata" || fk === "eid" || fk === "midautumn") {
      for (let i = 0; i < 24; i++) {
        const sx = ((i * 131 + Math.sin(t + i) * 12) % bgW + bgW) % bgW;
        const sy = ((i * 83 + Math.cos(t + i) * 10) % bgH + bgH) % bgH;
        bgCtx.fillStyle = i % 2 === 0 ? "rgba(253,224,71,0.46)" : (fk === "eid" ? "rgba(52,211,153,0.40)" : "rgba(147,197,253,0.40)");
        bgCtx.beginPath(); bgCtx.arc(sx, sy, 2.4 + Math.abs(Math.sin(t * 1.6 + i)) * 2.4, 0, Math.PI * 2); bgCtx.fill();
      }
    } else if (fk === "oktoberfest") {
      for (let i = 0; i < 18; i++) {
        const ox = ((i * 113 + Math.sin(t + i) * 14) % bgW + bgW) % bgW;
        const oy = ((i * 83 + t * 40) % (bgH + 40)) - 20;
        bgCtx.save(); bgCtx.translate(ox, oy); bgCtx.rotate(Math.PI / 4);
        bgCtx.globalAlpha = 0.32; bgCtx.fillStyle = i % 2 === 0 ? "#38BDF8" : "#F8FAFC";
        bgCtx.fillRect(-5, -5, 10, 10); bgCtx.restore();
      }
    } else if (fk === "muertos" || fk === "diwali") {
      for (let i = 0; i < 26; i++) {
        const dx = ((i * 101 + Math.sin(t + i) * 16) % bgW + bgW) % bgW;
        const dy = bgH - ((i * 79 + t * 44) % (bgH + 40));
        bgCtx.fillStyle = i % 2 === 0 ? "rgba(251,146,60,0.48)" : (fk === "muertos" ? "rgba(236,72,153,0.44)" : "rgba(253,224,71,0.50)");
        bgCtx.beginPath(); bgCtx.arc(dx, dy, 3 + (i % 3), 0, Math.PI * 2); bgCtx.fill();
      }
    } else if (fk === "thanksgiving" || sk === "autumn") {
      const leafCols = ["rgba(249,115,22,0.44)", "rgba(239,68,68,0.36)", "rgba(245,158,11,0.44)"];
      for (let i = 0; i < 22; i++) {
        const lx = ((i * 117 + Math.sin(t * 0.9 + i) * 26) % bgW + bgW) % bgW;
        const ly = ((i * 89 + t * 38) % (bgH + 40)) - 20;
        bgCtx.save(); bgCtx.translate(lx, ly); bgCtx.rotate(t * 0.9 + i);
        bgCtx.fillStyle = leafCols[i % 3]; bgCtx.beginPath(); bgCtx.ellipse(0, 0, 8, 4, 0, 0, Math.PI * 2); bgCtx.fill();
        bgCtx.restore();
      }
    } else if (sk === "winter") {
      for (let i = 0; i < 32; i++) {
        const sx = ((i * 113 + Math.sin(t * 0.8 + i) * 20) % bgW + bgW) % bgW;
        const sy = ((i * 79 + t * (36 + (i % 4) * 9)) % (bgH + 30)) - 15;
        bgCtx.fillStyle = "rgba(224,242,254,0.46)";
        bgCtx.beginPath(); bgCtx.arc(sx, sy, 2 + (i % 3), 0, Math.PI * 2); bgCtx.fill();
      }
    } else if (sk === "spring") {
      for (let i = 0; i < 22; i++) {
        const px = ((i * 109 + Math.sin(t * 0.9 + i) * 24) % bgW + bgW) % bgW;
        const py = ((i * 83 + t * 34) % (bgH + 40)) - 20;
        bgCtx.save(); bgCtx.translate(px, py); bgCtx.rotate(t + i);
        bgCtx.fillStyle = "rgba(249,168,212,0.44)"; bgCtx.beginPath(); bgCtx.ellipse(0, 0, 6.5, 3.2, 0, 0, Math.PI * 2); bgCtx.fill();
        bgCtx.restore();
      }
    } else {
      for (let i = 0; i < 16; i++) {
        const sx = ((i * 149 + Math.sin(t + i) * 14) % bgW + bgW) % bgW;
        const sy = ((i * 97 + t * 32) % (bgH + 50)) - 25;
        bgCtx.save(); bgCtx.globalAlpha = 0.24; bgCtx.translate(sx, sy); bgCtx.rotate(Math.sin(t + i) * 0.25);
        drawMiniCheese(bgCtx, 24); bgCtx.restore();
      }
    }

    // extra rain/embers/cheese depending on mike's mood
    if (moodKey === "hungry") {
      bgCtx.save();
      bgCtx.strokeStyle = "rgba(147, 197, 253, 0.28)";
      bgCtx.lineWidth = 2;
      bgCtx.lineCap = "round";
      for (let i = 0; i < 26; i++) {
        const rx = ((i * 97 + 20) % bgW);
        const ry = ((i * 113 + t * 230) % (bgH + 60)) - 30;
        bgCtx.beginPath(); bgCtx.moveTo(rx, ry); bgCtx.lineTo(rx - 7, ry + 20); bgCtx.stroke();
      }
      bgCtx.restore();
    } else if (moodKey === "ambush") {
      for (let i = 0; i < 20; i++) {
        const ex = ((i * 103 + Math.sin(t * 1.4 + i) * 18) % bgW + bgW) % bgW;
        const ey = bgH - ((i * 83 + t * 75) % (bgH + 40));
        bgCtx.fillStyle = "rgba(251, 146, 60, 0.52)";
        bgCtx.beginPath(); bgCtx.arc(ex, ey, 2.8 + (i % 2), 0, Math.PI * 2); bgCtx.fill();
      }
    } else if (moodKey === "golden") {
      for (let i = 0; i < 12; i++) {
        const gx = ((i * 137 + Math.sin(t + i) * 14) % bgW + bgW) % bgW;
        const gy = ((i * 97 + t * 50) % (bgH + 60)) - 30;
        bgCtx.save(); bgCtx.globalAlpha = 0.34; bgCtx.translate(gx, gy); bgCtx.rotate(Math.sin(t + i) * 0.25);
        drawMiniCheese(bgCtx, 26); bgCtx.restore();
      }
    }
  }

  // simple pseudo-3d painter's algorithm for mike, sorted by z each frame so overlapping shapes draw in order
  function makeProj(cx, cy, angle, bobY) {
    const cosA = Math.cos(angle), sinA = Math.sin(angle), cam = 460, sc = 1.04;
    return (x, y, z) => {
      const rx = x * cosA + z * sinA, rz = -x * sinA + z * cosA, ry = y + bobY;
      const s = (cam / (cam - rz)) * sc;
      return { x: cx + rx * s, y: cy + ry * s, z: rz, s };
    };
  }

  function addBall(prims, proj, x, y, z, rx, ry, hi, mid, dark, stroke = "#16110e", lw = 2, zb = 0) {
    const p = proj(x, y, z);
    prims.push({
      z: p.z + zb,
      draw(c) {
        const rX = Math.max(1.2, rx * p.s), rY = Math.max(1.2, ry * p.s);
        c.save(); c.translate(p.x, p.y); c.scale(1, rY / rX);
        const g = c.createRadialGradient(-rX * 0.32, -rX * 0.34, rX * 0.08, 0, 0, rX * 1.12);
        g.addColorStop(0, hi); g.addColorStop(0.58, mid); g.addColorStop(1, dark);
        c.beginPath(); c.arc(0, 0, rX, 0, Math.PI * 2); c.fillStyle = g; c.fill();
        if (stroke && lw > 0) { c.lineWidth = lw / Math.sqrt(rY / rX); c.strokeStyle = stroke; c.stroke(); }
        c.restore();
      }
    });
  }

  function addSeg(prims, proj, p1, p2, w0, fill, stroke = "#16110e", zb = 0) {
    const a = proj(p1[0], p1[1], p1[2]), b = proj(p2[0], p2[1], p2[2]);
    const w = w0 * ((a.s + b.s) * 0.5);
    prims.push({
      z: (a.z + b.z) * 0.5 + zb,
      draw(c) {
        c.save(); c.lineCap = "round"; c.lineJoin = "round";
        if (stroke) { c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.lineWidth = w + 3.6; c.strokeStyle = stroke; c.stroke(); }
        c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.lineWidth = w; c.strokeStyle = fill; c.stroke();
        c.restore();
      }
    });
  }

  function addPoly(prims, proj, pts, fill, stroke = "#16110e", lw = 2, zb = 0) {
    const pr = pts.map(([x, y, z]) => proj(x, y, z));
    prims.push({
      z: pr.reduce((s, p) => s + p.z, 0) / pr.length + zb,
      draw(c) {
        c.save(); c.beginPath();
        pr.forEach((p, i) => (i === 0 ? c.moveTo(p.x, p.y) : c.lineTo(p.x, p.y)));
        c.closePath(); c.fillStyle = fill; c.fill();
        if (stroke && lw > 0) { c.lineWidth = lw; c.strokeStyle = stroke; c.stroke(); }
        c.restore();
      }
    });
  }

  function buildAccPrims(prims, proj, acc, phase, angle) {
    const { kind, c1, c2 } = acc;
    if (kind === "cap") {
      addBall(prims, proj, 0, -76, 1, 25, 9, c1, c1, "#1F2937", "#16110e", 2, 7);
      addBall(prims, proj, 0, -83, 1, 20, 8, c2, c1, "#1F2937", "#16110e", 1.8, 9);
    } else if (kind === "pack") {
      addBall(prims, proj, 0, 14, -22, 17, 21, c2, c1, "#1E293B", "#16110e", 2.2, -2);
      addBall(prims, proj, 0, -3, -22, 16, 5.5, "#FFFFFF", c2, "#334155", "#16110e", 1.6, -1);
    } else if (kind === "blade" || kind === "hook") {
      addSeg(prims, proj, [33, 24, 15], [49, -32, 22], 5.5, c1, "#16110e", 7);
      addSeg(prims, proj, [26, 15, 16], [42, 19, 13], 5, c2, "#16110e", 8);
    } else if (kind === "shield") {
      addBall(prims, proj, -35, 16, 15, 19, 21, c2, c1, "#1F2937", "#16110e", 2.2, 7);
      addBall(prims, proj, -35, 16, 18, 11, 13, "#FFFFFF", c2, c1, "#16110e", 1.3, 8);
    } else if (kind === "cape") {
      addPoly(prims, proj, [[-18,-4,-14],[18,-4,-14],[32,74,-34],[-32,74,-34]], c1, "#16110e", 2.2, -4);
      addPoly(prims, proj, [[-12,2,-16],[12,2,-16],[22,68,-33],[-22,68,-33]], c2, null, 0, -3);
    } else if (kind === "crown" || kind === "diya" || kind === "lantern") {
      addPoly(prims, proj, [[-17,-71,6],[17,-71,6],[20,-92,4],[8,-81,6],[0,-96,5],[-8,-81,6],[-20,-92,4]], c1, "#16110e", 2, 9);
      addBall(prims, proj, 0, -79, 8, 4.2, 4.2, "#FFFFFF", c2, c1, "#16110e", 1.2, 11);
    } else if (kind === "earpod") {
      addBall(prims, proj, 34, -55, 8, 8.5, 9.5, "#FFFFFF", c1, c2, "#16110e", 2, 9);
      addSeg(prims, proj, [36,-47,8], [39,-23,10], 5.6, c1, "#16110e", 9);
    } else if (kind === "boots") {
      addPoly(prims, proj, [[-26,68,17],[-4,68,17],[-4,86,17],[-26,86,17]], c1, "#16110e", 2, 8);
      addPoly(prims, proj, [[4,68,17],[26,68,17],[26,86,17],[4,86,17]], c1, "#16110e", 2, 8);
    } else if (kind === "belt") {
      for (let i = 0; i < 8; i++) {
        const a1 = (i / 8) * Math.PI * 2, a2 = ((i + 1) / 8) * Math.PI * 2;
        addSeg(prims, proj, [Math.cos(a1)*23,39,Math.sin(a1)*18], [Math.cos(a2)*23,39,Math.sin(a2)*18], 6, c1, "#16110e", 5);
      }
    } else if (kind === "cone" || kind === "party" || kind === "witch") {
      if (kind === "witch") addBall(prims, proj, 0, -72, 2, 34, 8, "#7E22CE", "#581C87", "#2E1065", "#16110e", 2, 7);
      addPoly(prims, proj, [[-19,-70,3],[19,-70,3],[2,-110,1]], c1, "#16110e", 2, 9);
      addBall(prims, proj, 2, -110, 1, 5, 5, "#FFFFFF", c2, c1, "#16110e", 1.3, 10);
    } else if (kind === "spear") {
      addSeg(prims, proj, [26,74,10], [49,-70,18], 4.6, c1, "#16110e", 7);
      addPoly(prims, proj, [[45,-66,18],[54,-65,18],[51,-88,19]], c2, "#16110e", 1.8, 8);
    } else if (kind === "halo") {
      for (let i = 0; i < 10; i++) {
        const a1 = (i / 10) * Math.PI * 2, a2 = ((i + 1) / 10) * Math.PI * 2, hy = -98 + Math.sin(phase) * 3;
        addSeg(prims, proj, [Math.cos(a1)*24,hy,Math.sin(a1)*24], [Math.cos(a2)*24,hy,Math.sin(a2)*24], 4.5, c1, c2, 10);
      }
    } else if (kind === "jetpack") {
      addSeg(prims, proj, [-11,-12,-23], [-11,32,-24], 10, c1, "#16110e", -2);
      addSeg(prims, proj, [11,-12,-23], [11,32,-24], 10, c1, "#16110e", -2);
      const fl = 9 + Math.sin(phase * 2) * 4;
      addBall(prims, proj, -11, 41 + fl*0.3, -24, 6, fl, "#FEF08A", "#FB923C", "#DC2626", "#FACC15", 1.2, -1);
      addBall(prims, proj, 11, 41 + fl*0.3, -24, 6, fl, "#FEF08A", "#FB923C", "#DC2626", "#FACC15", 1.2, -1);
    } else if (kind === "shades" || kind === "carnival" || kind === "valentine") {
      if (Math.cos(angle) > 0) {
        addPoly(prims, proj, [[-19,-56,28],[-2,-56,29],[-3,-45,29],[-18,-45,28]], c1, c2, 2, 11);
        addPoly(prims, proj, [[2,-56,29],[19,-56,28],[18,-45,28],[3,-45,29]], c1, c2, 2, 11);
      }
    } else if (kind === "fedora" || kind === "stpatrick" || kind === "pilgrim" || kind === "alpine" || kind === "sombrero") {
      addBall(prims, proj, 0, -73, 1, 33, 7.5, c1, c1, "#09090B", "#16110e", 2, 7);
      addPoly(prims, proj, [[-18,-74,2],[18,-74,2],[13,-98,1],[-13,-98,1]], c1, "#16110e", 2, 8);
      addSeg(prims, proj, [-16,-77,10], [16,-77,10], 4.5, c2, null, 10);
    } else if (kind === "santa") {
      addSeg(prims, proj, [-17,-14,10], [17,-14,10], 8.5, "#DC2626", "#16110e", 7);
      addPoly(prims, proj, [[-21,-72,4],[21,-72,4],[10,-104,0],[-12,-98,2]], "#DC2626", "#16110e", 2, 8);
      addBall(prims, proj, 0, -72, 4, 24, 6.5, "#FFFFFF", "#F1F5F9", "#CBD5E1", "#16110e", 1.8, 9);
      addBall(prims, proj, 24, -84, -4, 7, 7, "#FFFFFF", "#F8FAFC", "#CBD5E1", "#16110e", 1.6, 10);
    } else if (kind === "wings") {
      addPoly(prims, proj, [[-12,2,-16],[-56,-28+Math.sin(phase*2)*8,-28],[-48,22,-24],[-14,22,-16]], c1, "#16110e", 2, -4);
      addPoly(prims, proj, [[12,2,-16],[56,-28+Math.sin(phase*2)*8,-28],[48,22,-24],[14,22,-16]], c1, "#16110e", 2, -4);
    } else if (kind === "orb" || kind === "aura") {
      for (let i = 0; i < 3; i++) {
        const oa = phase + (i * Math.PI * 2) / 3;
        addBall(prims, proj, Math.cos(oa)*44, -22+Math.sin(oa*2)*14, Math.sin(oa)*44, 7.2, 7.2, "#FFFFFF", c2, c1, "#16110e", 1.4, 6);
      }
    } else if (kind === "bunny") {
      addBall(prims, proj, -11, -96, 3, 7.5, 23, "#FFFFFF", "#F8FAFC", "#CBD5E1", "#16110e", 2, 8);
      addBall(prims, proj, 11, -96, 3, 7.5, 23, "#FFFFFF", "#F8FAFC", "#CBD5E1", "#16110e", 2, 8);
    } else if (kind === "goggles") {
      if (Math.cos(angle) > -0.1) {
        addBall(prims, proj, -9, -64, 24, 9, 8.5, "#FFFFFF", c1, "#0369A1", c2, 2.2, 10);
        addBall(prims, proj, 9, -64, 24, 9, 8.5, "#FFFFFF", c1, "#0369A1", c2, 2.2, 10);
      }
    } else if (kind === "monocle") {
      if (Math.cos(angle) > 0) {
        const p = proj(9, -50, 29);
        prims.push({
          z: p.z + 12,
          draw(c) {
            c.save(); c.beginPath(); c.arc(p.x, p.y, 9.2 * p.s, 0, Math.PI * 2);
            c.fillStyle = "rgba(186,230,253,0.32)"; c.fill();
            c.lineWidth = 2.4; c.strokeStyle = c1; c.stroke(); c.restore();
          }
        });
      }
    } else {
      addBall(prims, proj, 0, 14, 21, 9, 9, "#FFFFFF", c1, c2, "#16110e", 1.8, 9);
    }
  }

  function drawInteractiveMike(now, st) {
    const { mood, level, worn } = st;
    const moodKey = mood.key;
    const t = now * 0.001;

    if (!isDragging) {
      if (now < manualSpinUntil) {
        spinAngle += dragVel;
        dragVel *= 0.94;
      } else {
        const cyc = (t % 9) / 9;
        const target = cyc < 0.72 ? Math.sin(t * 1.45) * 0.36 : ((cyc - 0.72) / 0.28) * Math.PI * 2;
        const diff = Math.atan2(Math.sin(target - spinAngle), Math.cos(target - spinAngle));
        spinAngle += diff * 0.08;
      }
    }

    const cx = 160, pedY = 232;
    mikeCtx.clearRect(0, 0, 320, 280);

    // little pedestal under mike
    mikeCtx.beginPath();
    mikeCtx.ellipse(cx, pedY + 8, 86, 21, 0, 0, Math.PI * 2);
    mikeCtx.fillStyle = "#1c1830";
    mikeCtx.fill();
    mikeCtx.lineWidth = 2.2;
    mikeCtx.strokeStyle = mood.accent;
    mikeCtx.stroke();

    mikeCtx.beginPath();
    mikeCtx.ellipse(cx, pedY, 80, 18, 0, 0, Math.PI * 2);
    mikeCtx.fillStyle = "#2b2546";
    mikeCtx.fill();
    mikeCtx.lineWidth = 1.5;
    mikeCtx.strokeStyle = mood.accent2;
    mikeCtx.stroke();

    for (let k = 0; k < 8; k++) {
      const ka = spinAngle + (k / 8) * Math.PI * 2;
      mikeCtx.beginPath();
      mikeCtx.arc(cx + Math.cos(ka) * 68, pedY + Math.sin(ka) * 14, 2.3, 0, Math.PI * 2);
      mikeCtx.fillStyle = mood.accent2;
      mikeCtx.fill();
    }

    const phase = t * 2.4;
    const blink = (t % 4.5) > 4.34;
    const shiverX = moodKey === "frozen" ? Math.sin(phase * 10) * 2.6 : 0;
    const slumpY = moodKey === "fainted" ? 7 : (moodKey === "hungry" ? 4 : 0);
    const floatY = moodKey === "cosmic"
      ? -9 + Math.sin(phase) * 4.5
      : Math.sin(phase * 1.4) * (moodKey === "golden" ? 5.5 : 3);
    const proj = makeProj(cx + shiverX, pedY - 88 + slumpY, spinAngle, floatY);
    const prims = [];

    const wag = Math.sin(phase * 1.6) * (moodKey === "hungry" || moodKey === "fainted" ? 2 : 6.5);
    const tail = [[0,44,-15],[-12,48,-26],[-28+wag*0.3,41,-32],[-40+wag*0.6,25,-34],[-38+wag*0.8,5,-30],[-47+wag,-13,-25],[-57+wag*1.1,-25,-21]];
    for (let i = 0; i < tail.length - 1; i++) addSeg(prims, proj, tail[i], tail[i + 1], 10 - i * 1.1, "#EC859B");

    addBall(prims, proj, -14, 79, 5, 13.5, 9, "#4B5563", "#1F2937", "#09090B", "#09090B", 2);
    addBall(prims, proj, 14, 79, 5, 13.5, 9, "#4B5563", "#1F2937", "#09090B", "#09090B", 2);
    addSeg(prims, proj, [-13,44,0], [-14,71,2], 13.5, "#A4552D");
    addSeg(prims, proj, [13,44,0], [14,71,2], 13.5, "#A4552D");
    addBall(prims, proj, 0, 43, 0, 21, 12, "#C86D3E", "#A4552D", "#6E3519");

    addBall(prims, proj, 0, 14, -4, 22, 26, "#59A9E8", "#2B7EC4", "#1A5184");
    addBall(prims, proj, 0, 14, 11, 11.5, 23, "#5CE07E", "#2FA84F", "#1A6B30", "#16110e", 1.7, 1);
    addBall(prims, proj, -13, 14, 7, 10, 24, "#60AEEC", "#2E84CC", "#1B5587", "#16110e", 1.9, 2);
    addBall(prims, proj, 13, 14, 7, 10, 24, "#60AEEC", "#2E84CC", "#1B5587", "#16110e", 1.9, 2);

    const pawLift = moodKey === "golden" ? -10 : (moodKey === "ambush" ? -4 : 0);
    addSeg(prims, proj, [-21,0,2], [-31,14,6], 11, "#2E84CC");
    addSeg(prims, proj, [21,0,2], [31,14,6], 11, "#2E84CC");
    addSeg(prims, proj, [-31,14,6], [-32,25+pawLift,13], 8.5, "#94949D");
    addSeg(prims, proj, [31,14,6], [32,23+pawLift,15], 8.5, "#94949D");
    addBall(prims, proj, -32, 28+pawLift, 15, 8, 7, "#BCBCC4", "#94949D", "#5E5E66");
    addBall(prims, proj, 33, 24+pawLift, 17, 8, 7, "#BCBCC4", "#94949D", "#5E5E66");

    addBall(prims, proj, 0, -45, 0, 29, 27, "#B5B5BE", "#8B8B94", "#55555E", "#16110e", 2.2);

    const cosA = Math.cos(spinAngle), earW = Math.max(0.32, Math.abs(cosA));
    const earDrop = (moodKey === "hungry" || moodKey === "fainted" || moodKey === "frozen") ? 5 : 0;
    for (const side of [-1, 1]) {
      const ep = proj(side * 28, -73 + earDrop, -2);
      prims.push({
        z: ep.z - 1,
        draw(c) {
          const erx = 18 * earW * ep.s, ery = 18 * ep.s;
          c.save(); c.translate(ep.x, ep.y);
          c.beginPath(); c.ellipse(0, 0, erx, ery, side * (earDrop ? 0.28 : 0.14), 0, Math.PI * 2);
          c.fillStyle = "#8B8B94"; c.fill(); c.lineWidth = 2.2; c.strokeStyle = "#16110e"; c.stroke();
          if (cosA > -0.15) {
            c.beginPath(); c.ellipse(0, 1, erx * 0.62, ery * 0.62, side * (earDrop ? 0.28 : 0.14), 0, Math.PI * 2);
            c.fillStyle = "#E89BAE"; c.fill();
          }
          c.restore();
        }
      });
    }

    addBall(prims, proj, 0, -35, 20, 17, 12, "#FAF9F7", "#E5E3E0", "#B8B5B0", "#16110e", 2, 2);
    addBall(prims, proj, 0, -40, 31, 6, 4.8, "#52525B", "#18181B", "#000000", "#000000", 1, 5);

    if (cosA > 0.08) {
      const exS = Math.max(0.32, cosA);

      if (moodKey === "happy" || moodKey === "golden" || moodKey === "cozy") {
        for (const side of [-1, 1]) {
          const cp = proj(side * 15, -35, 24);
          prims.push({
            z: cp.z + 4,
            draw(c) {
              c.save(); c.beginPath(); c.ellipse(cp.x, cp.y, 4.5 * exS * cp.s, 2.8 * cp.s, 0, 0, Math.PI * 2);
              c.fillStyle = "rgba(244,114,182,0.44)"; c.fill(); c.restore();
            }
          });
        }
      }

      if (moodKey === "fainted" || moodKey === "ambush") {
        const bp = proj(14, -36, 25);
        prims.push({
          z: bp.z + 6,
          draw(c) {
            c.save(); c.translate(bp.x, bp.y); c.rotate(-0.28);
            rRect(c, -7 * exS * bp.s, -3 * bp.s, 14 * exS * bp.s, 6 * bp.s, 2.5);
            c.fillStyle = "#FDE68A"; c.fill(); c.lineWidth = 1.3; c.strokeStyle = "#92400E"; c.stroke();
            c.restore();
          }
        });
      }

      for (const side of [-1, 1]) {
        const ep = proj(side * 8.5, -50, 25);
        prims.push({
          z: ep.z + 6,
          draw(c) {
            const rw = 7 * exS * ep.s, rh = 9.2 * ep.s;
            c.save(); c.translate(ep.x, ep.y);
            if (moodKey === "cozy" || (blink && moodKey === "happy")) {
              c.strokeStyle = "#16110e"; c.lineWidth = 2.4; c.lineCap = "round";
              c.beginPath(); c.arc(0, 2, rw * 0.85, Math.PI * 1.15, Math.PI * 1.85); c.stroke();
              c.restore(); return;
            }
            c.beginPath(); c.ellipse(0, 0, rw, rh, 0, 0, Math.PI * 2);
            c.fillStyle = moodKey === "cosmic" ? "#FEF08A" : "#FFFFFF";
            c.fill(); c.lineWidth = 1.9; c.strokeStyle = "#16110e"; c.stroke();

            if (moodKey === "fainted") {
              c.strokeStyle = "#7E22CE"; c.lineWidth = 1.8; c.beginPath();
              for (let k = 0; k <= 14; k++) {
                const a = phase * 1.5 + k * 0.65, rr = (k / 14) * rw * 0.85;
                if (k === 0) c.moveTo(Math.cos(a) * rr, Math.sin(a) * rr * 1.1);
                else c.lineTo(Math.cos(a) * rr, Math.sin(a) * rr * 1.1);
              }
              c.stroke();
            } else if (moodKey === "frozen") {
              c.strokeStyle = "#DC2626"; c.lineWidth = 2.1;
              const r = 3.6 * ep.s;
              c.beginPath(); c.moveTo(-r * exS, -r); c.lineTo(r * exS, r);
              c.moveTo(r * exS, -r); c.lineTo(-r * exS, r); c.stroke();
            } else if (moodKey === "golden") {
              c.fillStyle = "#F59E0B"; c.beginPath();
              for (let i = 0; i < 10; i++) {
                const r = (i % 2 === 0 ? 5.6 : 2.5) * ep.s, a = -Math.PI / 2 + (i * Math.PI) / 5;
                if (i === 0) c.moveTo(Math.cos(a) * r * exS, Math.sin(a) * r);
                else c.lineTo(Math.cos(a) * r * exS, Math.sin(a) * r);
              }
              c.closePath(); c.fill();
            } else {
              c.beginPath(); c.ellipse(side * -0.7 * exS, 1.3, 3.6 * exS * ep.s, 5 * ep.s, 0, 0, Math.PI * 2);
              c.fillStyle = moodKey === "cosmic" ? "#7C3AED" : "#111111"; c.fill();
              c.beginPath(); c.arc(side * -1.3 * exS, -0.8, 1.4 * ep.s, 0, Math.PI * 2);
              c.fillStyle = "#FFFFFF"; c.fill();

              if (moodKey === "ambush") {
                c.strokeStyle = "#16110e"; c.lineWidth = 2.5; c.lineCap = "round";
                c.beginPath(); c.moveTo(-rw, -rh * 0.9 - side * 2); c.lineTo(rw, -rh * 0.9 + side * 4); c.stroke();
              } else if (moodKey === "hungry") {
                c.fillStyle = "#8B8B94"; c.beginPath();
                c.ellipse(0, -rh * 0.45, rw * 1.05, rh * 0.55, side * -0.25, Math.PI, Math.PI * 2); c.fill();
                c.strokeStyle = "#16110e"; c.lineWidth = 1.9;
                c.beginPath(); c.moveTo(-rw, -rh * 0.35 + side * 2); c.lineTo(rw, -rh * 0.35 - side * 2); c.stroke();
              }
            }
            c.restore();
          }
        });
      }

      const mp = proj(0, -30, 29);
      prims.push({
        z: mp.z + 7,
        draw(c) {
          c.save(); c.translate(mp.x, mp.y); c.strokeStyle = "#16110e"; c.lineWidth = 2.1; c.lineCap = "round";
          c.beginPath();
          if (moodKey === "fainted" || moodKey === "frozen") {
            c.moveTo(-7*exS, 2); c.quadraticCurveTo(-3*exS, -2, 0, 2); c.quadraticCurveTo(3*exS, 6, 7*exS, 2);
          } else if (moodKey === "hungry") {
            c.moveTo(-6*exS, 3); c.quadraticCurveTo(0, -2, 6*exS, 3);
          } else if (moodKey === "ambush") {
            c.moveTo(-6*exS, 1); c.quadraticCurveTo(2*exS, 4, 8*exS, -2);
          } else if (moodKey === "golden") {
            c.fillStyle = "#991B1B"; c.arc(0, -1, 6.2*exS, 0, Math.PI); c.fill();
          } else {
            c.moveTo(-7*exS, -1); c.quadraticCurveTo(-3.5*exS, 4, 0, 0); c.quadraticCurveTo(3.5*exS, 4, 7*exS, -1);
          }
          c.stroke(); c.restore();
        }
      });
    }

    if (moodKey === "fainted") {
      for (let i = 0; i < 3; i++) {
        const sa = phase * 1.4 + (i * Math.PI * 2) / 3;
        addBall(prims, proj, Math.cos(sa) * 32, -88 + Math.sin(sa) * 4, Math.sin(sa) * 26, 4.5, 4.5, "#FFFFFF", "#FDE047", "#F59E0B", "#92400E", 1.2, 12);
      }
    }

    buildAccPrims(prims, proj, worn, phase, spinAngle);
    prims.sort((a, b) => a.z - b.z);
    for (const pr of prims) pr.draw(mikeCtx);

    if (level >= 90) {
      mikeCtx.save();
      mikeCtx.strokeStyle = "rgba(253, 224, 71, 0.50)";
      mikeCtx.lineWidth = 2;
      mikeCtx.setLineDash([7, 7]);
      mikeCtx.beginPath();
      mikeCtx.ellipse(cx, pedY - 84, 78, 108, Math.sin(phase) * 0.08, 0, Math.PI * 2);
      mikeCtx.stroke();
      mikeCtx.restore();
    }
  }

  function startLoop() {
    if (rafId) return;
    function tick(now) {
      if (!angelActive) { rafId = null; return; }
      if (!document.hidden) {
        const st = getActiveState();
        drawAmbientWorldSky(now, st);
        drawInteractiveMike(now, st);
      }
      rafId = requestAnimationFrame(tick);
    }
    rafId = requestAnimationFrame(tick);
  }

  function setAngelState(on, instant = false) {
    angelActive = Boolean(on);
    document.body.classList.toggle("angel-mode", angelActive);
    const btn = document.getElementById("angelToggleBtn");
    if (btn) {
      btn.classList.toggle("is-active", angelActive);
      btn.title = angelActive ? "Return to Mike's Fanclub" : "Open Cheesian Angel Sanctuary";
    }
    if (angelActive) {
      if (location.hash.toLowerCase() !== "#angel") history.replaceState(null, "", "#angel");
      resizeCanvases();
      applyAngelUI();
      fetchAngelData();
      startLoop();
      if (!instant) window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      document.body.style.backgroundColor = "";
      document.body.style.backgroundImage = "";
      if (location.hash.toLowerCase() === "#angel") history.replaceState(null, "", location.pathname + location.search);
      if (!instant) window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function toggleAngelMode(forceVal = null) {
    if (transitioning) return;
    const target = forceVal === null ? !angelActive : Boolean(forceVal);
    if (target === angelActive) return;

    transitioning = true;
    const veil = document.getElementById("angelFlashVeil");
    veil.classList.toggle("to-cheese", !target);
    veil.classList.add("active");

    setTimeout(() => {
      setAngelState(target, false);
    }, 240);
    setTimeout(() => {
      veil.classList.remove("active");
      transitioning = false;
    }, 520);
  }

  window.toggleAngelMode = toggleAngelMode;

  function shouldStartInAngel() {
    return location.hash.toLowerCase() === "#angel" || urlParams.get("view") === "angel";
  }

  function boot() {
    injectUI();
    resizeCanvases();
    window.addEventListener("resize", resizeCanvases);
    window.addEventListener("hashchange", () => {
      if (location.hash.toLowerCase() === "#angel" && !angelActive) toggleAngelMode(true);
      else if (location.hash.toLowerCase() !== "#angel" && angelActive && !location.hash.includes("auth")) toggleAngelMode(false);
    });

    if (shouldStartInAngel()) {
      setAngelState(true, true);
    }
    setInterval(() => {
      if (angelActive && !document.hidden) fetchAngelData();
    }, 30000);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
