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

  const FEST_GEAR = {
    newyear: ["NEW YEAR","New Year Party Hat","party","#3B82F6","#FDE047"],
    lunar: ["LUNAR NEW YEAR","Golden Lantern Crown","lantern","#DC2626","#FACC15"],
    carnival: ["CARNIVAL","Masquerade Mask","carnival","#9333EA","#FACC15"],
    valentine: ["VALENTINE'S","Heart Shades","valentine","#EC4899","#FBCFE8"],
    stpatrick: ["ST. PATRICK'S","Lucky Top Hat","stpatrick","#16A34A","#FACC15"],
    holi: ["HOLI","Holi Splash Bandana","holi","#EC4899","#22D3EE"],
    eid: ["EID MUBARAK","Crescent Star Cap","eid","#059669","#FDE047"],
    easter: ["EASTER","Easter Bunny Ears","bunny","#F8FAFC","#F9A8D4"],
    songkran: ["SONGKRAN","Splash Goggles","goggles","#0EA5E9","#FEF08A"],
    tanabata: ["TANABATA","Star-Wish Halo","halo","#FEF08A","#60A5FA"],
    midautumn: ["MOON FESTIVAL","Moon-Cheese Halo","orb","#FACC15","#FEF08A"],
    oktoberfest: ["OKTOBERFEST","Alpine Feather Hat","alpine","#15803D","#EF4444"],
    halloween: ["HALLOWEEN","Spooky Witch Hat","witch","#581C87","#F97316"],
    muertos: ["DIA DE MUERTOS","Marigold Sombrero","sombrero","#F59E0B","#EC4899"],
    diwali: ["DIWALI","Diya Glow Crown","diya","#F59E0B","#FEF08A"],
    thanksgiving: ["THANKSGIVING","Harvest Pilgrim Hat","pilgrim","#27272A","#FACC15"],
    christmas: ["CHRISTMAS","Santa Hat & Scarf","santa","#DC2626","#FFFFFF"]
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

  const feathers = Array.from({ length: 14 }, (_, i) => ({
    x: ((i * 137) % 100) / 100,
    y: Math.random(),
    len: 18 + (i % 4) * 6,
    speed: 0.025 + (i % 3) * 0.012,
    sway: 14 + (i % 5) * 6,
    rot0: (i % 2 === 0 ? -0.35 : 0.35),
    alpha: 0.20 + (i % 4) * 0.07
  }));

  function esc(str) {
    return String(str ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;" }[c]));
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

  function detectWorldEvent() {
    const d = new Date(Date.now() + 6 * 3600000);
    const y = d.getUTCFullYear(), m = d.getUTCMonth() + 1, day = d.getUTCDate();
    let fk = null;
    if ((m === 12 && day === 31) || (m === 1 && day <= 2)) fk = "newyear";
    else if (m === 2 && day >= 13 && day <= 14) fk = "valentine";
    else if (m === 3 && day >= 16 && day <= 18) fk = "stpatrick";
    else if (m === 4 && day >= 13 && day <= 15) fk = "songkran";
    else if (m === 7 && day >= 6 && day <= 8) fk = "tanabata";
    else if (m === 9 && day >= 19 && day <= 21) fk = "oktoberfest";
    else if ((m === 10 && day >= 30) || (m === 11 && day === 1)) fk = "halloween";
    else if (m === 11 && day >= 2 && day <= 3) fk = "muertos";
    else if (m === 12 && day >= 24 && day <= 26) fk = "christmas";
    else {
      const mv = MOVABLE.find(e => e[1] === y && e[2] === m && day >= e[3] && day <= e[4]);
      if (mv) fk = mv[0];
    }
    if (fk && FEST_GEAR[fk]) {
      const [tag, name, kind, c1, c2] = FEST_GEAR[fk];
      return { isFest: true, tag, gear: { name, kind, c1, c2 } };
    }
    const tag = (m === 12 || m <= 2) ? "WINTER" : (m <= 5 ? "SPRING" : (m <= 8 ? "SUMMER" : "AUTUMN"));
    return { isFest: false, tag, gear: null };
  }

  function detectMood(scene, hp, level) {
    const s = String(scene || "").toLowerCase();
    if (/faint|passed out|groggy|dizzy|zero hp|0 hp|reviv|sacrific/.test(s)) return { key: "fainted", label: "GROGGY • DIZZY" };
    if (hp <= 20) return { key: "frozen", label: "WEAK • FROZEN" };
    if (/ambush|cat|roomba|vacuum|broom|trap|rescued|bruised|escaped|disaster|scrape|scrambled/.test(s)) return { key: "ambush", label: "BATTLE-TESTED" };
    if (/golden cheese|glowing wheel|legendary/.test(s)) return { key: "golden", label: "GOLDEN FEAST" };
    if (hp <= 50 || /hungry|starv|rough|nobody showed|waited|missed|rummaged|stale crumb|worn out|stuck/.test(s)) return { key: "hungry", label: "HUNGRY • ROUGH" };
    if (/towel|sock|cozy|rest|lucky|vent|slipper|earbud|nap|bless|warm|nudged/.test(s)) return { key: "cozy", label: "LUCKY • COZY" };
    if (level >= 90) return { key: "cosmic", label: "UNSTABLE POWER" };
    return { key: "happy", label: "HAPPY • FED" };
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

    // 1. Navbar wing button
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

    // 2. Side drawer button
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

    // Make existing Fanclub drawer tabs exit Angel mode automatically
    if (typeof window.navDrawerTab === "function" && !window.__angelWrappedDrawer) {
      window.__angelWrappedDrawer = true;
      const origNav = window.navDrawerTab;
      window.navDrawerTab = function (tab) {
        if (angelActive) setAngelState(false, true);
        origNav(tab);
      };
    }

    // Auto-swap wing icons to creator's angel.png once uploaded to repo
    const probe = new Image();
    probe.onload = () => {
      const tb = document.getElementById("angelToggleBtn");
      if (tb) tb.innerHTML = `<img class="angel-btn-art" src="angel.png" alt="Cheesian Angel" />`;
      const emb = document.getElementById("angelEmblemBox");
      if (emb) emb.innerHTML = `<img src="angel.png" alt="Cheesian Angel" />`;
    };
    probe.src = "angel.png";

    // 3. Angel Sanctuary View Container inside #siteShell
    const shell = document.getElementById("siteShell") || document.body;
    const wrap = document.createElement("section");
    wrap.id = "angelWrap";
    wrap.className = "angel-wrap";
    wrap.innerHTML = `
      <div class="angel-card">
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

        <div class="angel-mike-stage">
          <div class="angel-stage-badges">
            <span class="angel-pill gold" id="angelLvPill">LV. 1</span>
            <span class="angel-pill" id="angelEventPill">WINTER</span>
          </div>
          <canvas id="angelMikeCanvas" width="320" height="280"></canvas>
          <div class="angel-plate-row">
            <span class="angel-gear-plate" id="angelGearPlate">BOTTLE-CAP HELMET</span>
          </div>
          <div class="angel-drag-hint">↔ Drag Mike to spin 360°</div>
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
                  <div style="font-size:0.78rem;color:#ffe066;font-weight:750;">Answer a call in Discord!</div>
                </div>
              </div>
            </div>
          </div>

          <div class="angel-scene-box">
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
              <div style="font-size:0.74rem;color:#d6c9b8;font-weight:700;">Hall of Angel Helpers watching over Mike</div>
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
          <button class="angel-back-btn" type="button" id="angelBackBtn">🧀 Return to Mike's Fanclub Board</button>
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
    const m = angelData.mike || {};
    const xp = Math.max(0, Number(m.xp) || 0);
    const hp = Math.max(0, Math.min(100, Number(m.hp ?? 100)));
    const tl = Math.max(1, Number(m.timeline) || 1);
    const streak = Math.max(0, Number(m.streak) || 0);
    const bestStreak = Math.max(streak, Number(m.best_streak) || 0);
    const scene = m.last_scene || "Sniffing around under the floorboards.";

    const prog = getLevelProgress(xp);
    const rank = RANKS[prog.level - 1] || RANKS[0];
    const accTuple = ACCESSORIES[Math.min(99, prog.level - 1)] || ACCESSORIES[0];
    const world = detectWorldEvent();
    const mood = detectMood(scene, hp, prog.level);
    const isFrozen = hp <= 20;

    document.getElementById("angelLvPill").textContent = `LV. ${prog.level}`;
    document.getElementById("angelEventPill").textContent = world.tag;
    document.getElementById("angelMoodPill").textContent = mood.label;

    const tlPill = document.getElementById("angelTimelinePill");
    if (tl > 1) {
      tlPill.style.display = "inline-flex";
      tlPill.textContent = `TIMELINE #${tl}`;
    } else {
      tlPill.style.display = "none";
    }

    const plateTxt = world.isFest ? `FESTIVAL: ${world.gear.name}` : accTuple[0];
    document.getElementById("angelGearPlate").textContent = plateTxt.toUpperCase();
    document.getElementById("angelRankName").textContent = rank;
    document.getElementById("angelAccLine").textContent = `Accessory: ${accTuple[0]}`;
    document.getElementById("angelTotalXp").textContent = `${xp.toLocaleString()} XP`;

    const xpPct = prog.level >= 100 ? 100 : Math.max(3, Math.round((prog.xpInLevel / prog.xpNeeded) * 100));
    document.getElementById("angelXpLabel").textContent = isFrozen ? "ASCENSION (FROZEN!)" : "ASCENSION";
    document.getElementById("angelXpTxt").textContent = prog.level >= 100 ? "MAX LV" : `${prog.xpInLevel} / ${prog.xpNeeded} XP`;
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
      archBox.innerHTML = `<div class="angel-helper-fallback">?</div><div><div style="font-weight:900;font-size:1rem;color:#fffbf0;">Nobody Yet</div><div style="font-size:0.78rem;color:#ffe066;font-weight:750;">Answer a call in Discord!</div></div>`;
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
      listEl.innerHTML = `<div class="empty-state" style="background:rgba(14,16,34,0.6);">Nobody has answered the Cheesian Angel's call yet!</div>`;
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

  function drawAngelSky(now) {
    const t = now * 0.001;
    bgCtx.clearRect(0, 0, bgW, bgH);

    for (let r = -2; r <= 2; r++) {
      const sway = Math.sin(t * 0.65 + r) * 28;
      const rayG = bgCtx.createLinearGradient(bgW / 2, 0, bgW / 2 + r * 210 + sway, bgH * 0.78);
      rayG.addColorStop(0, "rgba(255, 244, 194, 0.13)");
      rayG.addColorStop(0.65, "rgba(255, 224, 130, 0.03)");
      rayG.addColorStop(1, "rgba(255, 224, 130, 0)");
      bgCtx.fillStyle = rayG;
      bgCtx.beginPath();
      bgCtx.moveTo(bgW / 2 + r * 36 - 24, 0);
      bgCtx.lineTo(bgW / 2 + r * 36 + 24, 0);
      bgCtx.lineTo(bgW / 2 + r * 240 + 95 + sway, bgH * 0.82);
      bgCtx.lineTo(bgW / 2 + r * 240 - 95 + sway, bgH * 0.82);
      bgCtx.closePath();
      bgCtx.fill();
    }

    const drift = Math.sin(t * 0.45) * 20;
    for (let i = 0; i < 6; i++) {
      const cx = (bgW / 5) * i + drift * (i % 2 === 0 ? 1 : -0.7);
      const cy = bgH - 22 + (i % 2) * 18;
      const rad = Math.max(120, bgW * 0.16);
      const cg = bgCtx.createRadialGradient(cx, cy - rad * 0.3, rad * 0.1, cx, cy, rad);
      cg.addColorStop(0, "rgba(255, 248, 220, 0.18)");
      cg.addColorStop(0.55, "rgba(165, 180, 252, 0.08)");
      cg.addColorStop(1, "rgba(0,0,0,0)");
      bgCtx.fillStyle = cg;
      bgCtx.beginPath();
      bgCtx.arc(cx, cy, rad, 0, Math.PI * 2);
      bgCtx.fill();
    }

    for (let i = 0; i < 18; i++) {
      const sx = ((i * 193 + 50) % Math.max(1, bgW - 40)) + 20;
      const sy = ((i * 97 + 30) % Math.max(1, bgH - 120)) + 20;
      const tw = 0.22 + 0.65 * Math.abs(Math.sin(t * 1.4 + i));
      const sr = 3.5 + (i % 3) * 2.2;
      bgCtx.save();
      bgCtx.globalAlpha = tw;
      bgCtx.translate(sx, sy);
      bgCtx.fillStyle = i % 3 === 0 ? "#FFFBEB" : "#FFE066";
      bgCtx.beginPath();
      bgCtx.moveTo(0, -sr); bgCtx.quadraticCurveTo(0, 0, sr * 0.85, 0);
      bgCtx.quadraticCurveTo(0, 0, 0, sr); bgCtx.quadraticCurveTo(0, 0, -sr * 0.85, 0);
      bgCtx.quadraticCurveTo(0, 0, 0, -sr);
      bgCtx.fill();
      bgCtx.restore();
    }

    for (const ft of feathers) {
      ft.y = (ft.y + ft.speed * 0.012) % 1.12;
      const fx = ft.x * bgW + Math.sin(t * 1.1 + ft.x * 9) * ft.sway;
      const fy = (ft.y - 0.06) * bgH;
      const rot = ft.rot0 + Math.sin(t * 1.3 + ft.len) * 0.28;
      bgCtx.save();
      bgCtx.globalAlpha = ft.alpha;
      bgCtx.translate(fx, fy);
      bgCtx.rotate(rot);
      const fg = bgCtx.createLinearGradient(-ft.len * 0.5, 0, ft.len * 0.5, 0);
      fg.addColorStop(0, "rgba(255,248,225,0.22)");
      fg.addColorStop(0.55, "#FFF9E6");
      fg.addColorStop(1, "#FDE047");
      bgCtx.fillStyle = fg;
      bgCtx.beginPath();
      bgCtx.moveTo(-ft.len * 0.55, 1);
      bgCtx.quadraticCurveTo(-ft.len * 0.1, -ft.len * 0.34, ft.len * 0.55, -2);
      bgCtx.quadraticCurveTo(ft.len * 0.2, ft.len * 0.14, ft.len * 0.1, ft.len * 0.05);
      bgCtx.quadraticCurveTo(-ft.len * 0.1, ft.len * 0.24, -ft.len * 0.55, 1);
      bgCtx.fill();
      bgCtx.restore();
    }
  }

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
    } else {
      addBall(prims, proj, 0, 14, 21, 9, 9, "#FFFFFF", c1, c2, "#16110e", 1.8, 9);
    }
  }

  function drawInteractiveMike(now) {
    const m = angelData.mike || {};
    const prog = getLevelProgress(m.xp);
    const hp = Number(m.hp ?? 100);
    const moodKey = detectMood(m.last_scene, hp, prog.level).key;
    const world = detectWorldEvent();
    const accT = ACCESSORIES[Math.min(99, prog.level - 1)] || ACCESSORIES[0];
    const worn = world.isFest ? world.gear : { name: accT[0], kind: accT[1], c1: accT[2], c2: accT[3] };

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

    mikeCtx.beginPath();
    mikeCtx.ellipse(cx, pedY + 8, 86, 21, 0, 0, Math.PI * 2);
    mikeCtx.fillStyle = "#1c1830";
    mikeCtx.fill();
    mikeCtx.lineWidth = 2.2;
    mikeCtx.strokeStyle = "#ffb703";
    mikeCtx.stroke();

    mikeCtx.beginPath();
    mikeCtx.ellipse(cx, pedY, 80, 18, 0, 0, Math.PI * 2);
    mikeCtx.fillStyle = "#2b2546";
    mikeCtx.fill();
    mikeCtx.lineWidth = 1.5;
    mikeCtx.strokeStyle = "#ffe066";
    mikeCtx.stroke();

    for (let k = 0; k < 8; k++) {
      const ka = spinAngle + (k / 8) * Math.PI * 2;
      mikeCtx.beginPath();
      mikeCtx.arc(cx + Math.cos(ka) * 68, pedY + Math.sin(ka) * 14, 2.3, 0, Math.PI * 2);
      mikeCtx.fillStyle = "#ffe066";
      mikeCtx.fill();
    }

    const phase = t * 2.4;
    const blink = (t % 4.5) > 4.34;
    const floatY = Math.sin(phase * 1.4) * 3.2;
    const proj = makeProj(cx, pedY - 88, spinAngle, floatY);
    const prims = [];

    const wag = Math.sin(phase * 1.6) * 6;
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

    addSeg(prims, proj, [-21,0,2], [-31,14,6], 11, "#2E84CC");
    addSeg(prims, proj, [21,0,2], [31,14,6], 11, "#2E84CC");
    addSeg(prims, proj, [-31,14,6], [-32,25,13], 8.5, "#94949D");
    addSeg(prims, proj, [31,14,6], [32,23,15], 8.5, "#94949D");
    addBall(prims, proj, -32, 28, 15, 8, 7, "#BCBCC4", "#94949D", "#5E5E66");
    addBall(prims, proj, 33, 24, 17, 8, 7, "#BCBCC4", "#94949D", "#5E5E66");

    addBall(prims, proj, 0, -45, 0, 29, 27, "#B5B5BE", "#8B8B94", "#55555E", "#16110e", 2.2);

    const cosA = Math.cos(spinAngle), earW = Math.max(0.32, Math.abs(cosA));
    for (const side of [-1, 1]) {
      const ep = proj(side * 28, -73, -2);
      prims.push({
        z: ep.z - 1,
        draw(c) {
          const erx = 18 * earW * ep.s, ery = 18 * ep.s;
          c.save(); c.translate(ep.x, ep.y);
          c.beginPath(); c.ellipse(0, 0, erx, ery, side * 0.14, 0, Math.PI * 2);
          c.fillStyle = "#8B8B94"; c.fill(); c.lineWidth = 2.2; c.strokeStyle = "#16110e"; c.stroke();
          if (cosA > -0.15) {
            c.beginPath(); c.ellipse(0, 1, erx * 0.62, ery * 0.62, side * 0.14, 0, Math.PI * 2);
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
            c.fillStyle = "#FFFFFF"; c.fill(); c.lineWidth = 1.9; c.strokeStyle = "#16110e"; c.stroke();
            c.beginPath(); c.ellipse(side * -0.7 * exS, 1.3, 3.6 * exS * ep.s, 5 * ep.s, 0, 0, Math.PI * 2);
            c.fillStyle = "#111111"; c.fill();
            c.beginPath(); c.arc(side * -1.3 * exS, -0.8, 1.4 * ep.s, 0, Math.PI * 2);
            c.fillStyle = "#FFFFFF"; c.fill();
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
          if (moodKey === "hungry" || moodKey === "fainted") { c.moveTo(-6*exS, 3); c.quadraticCurveTo(0, -2, 6*exS, 3); }
          else { c.moveTo(-7*exS, -1); c.quadraticCurveTo(-3.5*exS, 4, 0, 0); c.quadraticCurveTo(3.5*exS, 4, 7*exS, -1); }
          c.stroke(); c.restore();
        }
      });
    }

    buildAccPrims(prims, proj, worn, phase, spinAngle);
    prims.sort((a, b) => a.z - b.z);
    for (const pr of prims) pr.draw(mikeCtx);
  }

  function startLoop() {
    if (rafId) return;
    function tick(now) {
      if (!angelActive) { rafId = null; return; }
      if (!document.hidden) {
        drawAngelSky(now);
        drawInteractiveMike(now);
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
      fetchAngelData();
      startLoop();
      if (!instant) window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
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
    return location.hash.toLowerCase() === "#angel" || new URLSearchParams(location.search).get("view") === "angel";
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
