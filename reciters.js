/* الرضوان: 30 قارئ مع اختيار ترتيل أو تجويد */
(() => {
  const $ = id => document.getElementById(id);
  const audio = $("audioPlayer"), surah = $("audioSurahSelect"), reciter = $("reciterSelect"), play = $("playAudioBtn");
  const pad = n => String(n).padStart(3, "0");

  // مصحف كامل من mp3quran
  const full = folder => {
    const base = `https://cdn.mp3quran.net/audio/${folder}/`;
    return { base, count: 114, files: n => [base + pad(n) + ".mp3"] };
  };

  // يوسف الصقير: مصدر غير رسمي (94 سورة)
  const saqirMissing = [9,10,28,29,30,33,34,35,39,43,48,57,58,59,60,64,65,66,70,97];
  const saqirBase = "https://archive.org/download/002_20250314/";
  const saqir = {
    base: saqirBase,
    count: 94,
    files: n => saqirMissing.includes(n) ? [] : [saqirBase + pad(n) + ".mp3"],
    backup: n => `https://surahquran.com/sq-au.php?f=c62-${pad(n)}.mp3`
  };

  // أبو العينين شعيشع: مصدر غير رسمي (44 سورة)
  // الصيغة: رقم السورة : عدد أجزائها (0 = ملف واحد)
  const parts = {2:4,3:2,4:1,5:1,6:1,7:1,8:1,9:2,10:1,11:1,12:1,13:1,14:1,15:1,16:3,17:2,18:1,19:1,20:1,21:1,22:1,23:1,24:1,26:1,28:2,29:1,30:1,33:1,42:1,43:1,47:1,48:1,51:1,52:1,53:1,54:1,55:2,57:1,69:1,94:0,95:0,96:0,97:0,106:0};
  const shBase = "https://media.way2quran.com/abu-al-ainin-shisha/hafs-an-asim/";
  const shaisha = {
    base: shBase,
    count: 44,
    extra: "، وبعضها تلاوات مختارة",
    files: n => !(n in parts) ? []
      : !parts[n] ? [shBase + pad(n) + ".mp3"]
      : Array.from({ length: parts[n] }, (_, i) => `${shBase}${pad(n)}-00${i + 1}.mp3`)
  };

  // [الاسم، الترتيل، التجويد]
  const LIST = [
    ["مشاري العفاسي", full("mishary-alafasy/r1")],
    ["عبد الباسط عبد الصمد", full("abdulbasit-abdulsamad/r3"), full("abdulbasit-abdulsamad/r1")],
    ["محمد صديق المنشاوي", full("muhammad-minshawi/r1"), full("muhammad-minshawi/r2")],
    ["محمود خليل الحصري", full("mahmoud-husary/r1"), full("mahmoud-husary/r2")],
    ["ماهر المعيقلي", full("maher-muaiqly/r1"), full("maher-muaiqly/r3")],
    ["ياسر الدوسري", full("yasser-dosari/r1")],
    ["أبو العينين شعيشع", null, shaisha],
    ["يوسف الصقير", saqir],
    ["عبد الرحمن السديس", full("abdulrahman-sudais/r1")],
    ["سعود الشريم", full("saud-shuraim/r1")],
    ["سعد الغامدي", full("saad-ghamdi/r1")],
    ["أحمد العجمي", full("ahmad-ajmi/r1")],
    ["أبو بكر الشاطري", full("abubakr-shatri/r1")],
    ["ناصر القطامي", full("nasser-qatami/r1")],
    ["فارس عباد", full("fares-abbad/r1")],
    ["هاني الرفاعي", full("hani-rifai/r1")],
    ["محمد أيوب", full("muhammad-ayyub/r1")],
    ["علي الحذيفي", full("ali-hudhaifi/r1")],
    ["محمد اللحيدان", full("muhammad-luhaidan/r1")],
    ["خالد الجليل", full("khalid-jalil/r1")],
    ["عبد الله الجهني", full("abdullah-juhani/r1")],
    ["بندر بليلة", full("bandar-baleela/r1")],
    ["إدريس أبكر", full("idrees-abkar/r1")],
    ["صلاح بو خاطر", full("salah-bukhatir/r1")],
    ["محمد جبريل", full("muhammad-jibreel/r1")],
    ["مصطفى إسماعيل", full("mustafa-ismail/r1"), full("mustafa-ismail/r2")],
    ["محمود علي البنا", full("mahmoud-banna/r1"), full("mahmoud-banna/r2")],
    ["محمد الطبلاوي", full("muhammad-tablawi/r1"), full("muhammad-tablawi/r2")],
    ["عبد الله بصفر", full("abdullah-basfar/r1")],
    ["توفيق الصايغ", full("tawfeeq-sayegh/r1")]
  ];

  const css = document.createElement("style");
  css.textContent = `
    /* Liquid Glass: منطقة اختيار القارئ والسورة */
    #page-audio .row {
      position: relative;
      isolation: isolate;
      overflow: hidden;
      gap: 11px;
      padding: 15px;
      border: 1px solid rgba(222,232,248,.17);
      border-radius: 22px;
      background: linear-gradient(145deg,rgba(35,58,87,.56),rgba(8,20,37,.72));
      -webkit-backdrop-filter: blur(22px) saturate(155%);
      backdrop-filter: blur(22px) saturate(155%);
      box-shadow: 0 16px 38px rgba(0,0,0,.24),inset 0 1px 0 rgba(255,255,255,.13),inset 0 0 26px rgba(212,175,55,.035);
    }
    #page-audio .row::before {
      content: "";
      position: absolute;
      z-index: -1;
      inset: -45% -60%;
      pointer-events: none;
      background: linear-gradient(110deg,transparent 38%,rgba(255,255,255,.075) 48%,rgba(212,175,55,.075) 51%,transparent 62%);
      transform: translateX(-45%);
      animation: audio-glass-sheen 9s ease-in-out infinite;
    }
    #page-audio .row select,
    #page-audio .row input {
      position: relative;
      border: 1px solid rgba(220,232,249,.15);
      border-radius: 13px;
      background: rgba(5,16,31,.56);
      box-shadow: inset 0 1px 0 rgba(255,255,255,.055),0 5px 14px rgba(0,0,0,.12);
      -webkit-backdrop-filter: blur(12px);
      backdrop-filter: blur(12px);
    }
    .rc-style {
      position: relative;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 5px;
      padding: 5px;
      border-radius: 15px;
      border: 1px solid rgba(225,235,250,.15);
      background: rgba(4,15,29,.48);
      box-shadow: inset 0 1px 0 rgba(255,255,255,.09),0 5px 15px rgba(0,0,0,.13);
      -webkit-backdrop-filter: blur(16px) saturate(145%);
      backdrop-filter: blur(16px) saturate(145%);
    }
    .rc-style button {
      padding: 10px;
      border: 1px solid transparent;
      border-radius: 11px;
      background: transparent;
      color: var(--muted);
      transition: background .28s ease,color .28s ease,box-shadow .28s ease,transform .28s ease;
    }
    .rc-style button[aria-pressed="true"] {
      color: #17243a;
      border-color: rgba(255,239,190,.48);
      background: linear-gradient(135deg,#f3df9c,#cba43a);
      box-shadow: 0 3px 15px rgba(212,175,55,.22),inset 0 1px 0 rgba(255,255,255,.55);
    }
    .rc-style button:active { transform: scale(.97); }
    #rcNote { color: var(--muted); font-size: .85rem; text-align: center; }
    #rcNote:empty { display: none; }
    #playAudioBtn {
      border: 1px solid rgba(255,239,190,.48);
      background: linear-gradient(135deg,#f1d77f,#c69b28);
      box-shadow: 0 6px 20px rgba(212,175,55,.17),inset 0 1px 0 rgba(255,255,255,.42);
    }
    #playAudioBtn:disabled { opacity: .5; cursor: default; }

    /* مشغّل التلاوة الزجاجي */
    #page-audio #rPlayer {
      position: relative;
      isolation: isolate;
      overflow: hidden;
      margin-top: 16px;
      padding: 21px 17px 17px;
      border: 1px solid rgba(226,236,250,.2);
      border-radius: 23px;
      background:
        radial-gradient(ellipse at 50% -15%,rgba(212,175,55,.16),transparent 66%),
        linear-gradient(145deg,rgba(35,59,88,.66),rgba(6,18,34,.78));
      -webkit-backdrop-filter: blur(25px) saturate(165%);
      backdrop-filter: blur(25px) saturate(165%);
      box-shadow: 0 18px 42px rgba(0,0,0,.3),0 0 34px rgba(212,175,55,.075),inset 0 1px 0 rgba(255,255,255,.17),inset 0 0 30px rgba(212,175,55,.035);
    }
    #page-audio #rPlayer::before {
      content: "";
      position: absolute;
      z-index: -1;
      width: 75%;
      height: 85px;
      top: -54px;
      left: 12%;
      border-radius: 50%;
      background: rgba(212,175,55,.18);
      filter: blur(35px);
      pointer-events: none;
      animation: audio-glass-glow 5.5s ease-in-out infinite alternate;
    }
    #page-audio #rPlayer::after {
      content: "";
      position: absolute;
      z-index: -1;
      inset: 0;
      border-radius: inherit;
      pointer-events: none;
      background: linear-gradient(118deg,rgba(255,255,255,.075),transparent 34%,transparent 68%,rgba(212,175,55,.045));
    }
    #page-audio #rPlayer:not([hidden]) { animation: audio-player-arrive .55s cubic-bezier(.16,1,.3,1) both; }
    #page-audio #rpTitle,
    #page-audio #rpSub,
    #page-audio .rp-times,
    #page-audio #rpSeek,
    #page-audio #rpToggle { position: relative; }
    #page-audio #rpTitle {
      color: #f3dfa0;
      text-shadow: 0 0 18px rgba(212,175,55,.2);
    }
    #page-audio #rpToggle {
      filter: drop-shadow(0 5px 13px rgba(212,175,55,.23));
      transition: transform .25s ease,filter .25s ease;
    }
    #page-audio #rpToggle:active { transform: scale(.94); filter: drop-shadow(0 2px 8px rgba(212,175,55,.3)); }
    @keyframes audio-player-arrive {
      from { opacity: 0; transform: translateY(17px) scale(.975); filter: blur(7px); }
      to { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); }
    }
    @keyframes audio-glass-sheen {
      0%,18% { transform: translateX(-48%); opacity: .35; }
      55%,100% { transform: translateX(48%); opacity: .8; }
    }
    @keyframes audio-glass-glow {
      from { opacity: .55; transform: translateX(-8%) scale(.9); }
      to { opacity: .95; transform: translateX(8%) scale(1.08); }
    }
    @media (max-width:420px) {
      #page-audio .row { padding: 12px; border-radius: 19px; }
      #page-audio #rPlayer { padding: 19px 13px 15px; border-radius: 20px; }
    }
    @media (prefers-reduced-motion:reduce) {
      #page-audio .row::before,
      #page-audio #rPlayer::before { animation: none; }
      #page-audio #rPlayer:not([hidden]) { animation: none; }
      .rc-style button,#page-audio #rpToggle { transition: none; }
    }
  `;
  document.head.append(css);

  let style = 1, shown = [], queue = [], part = 0, backup = "", title = "";
  const source = () => shown[reciter.selectedIndex][style];

  const note = document.createElement("div");
  note.id = "rcNote";
  reciter.after(note);

  // تعطيل السور غير المتوفرة عند القارئ المختار
  function check() {
    const src = source();
    let first = null;
    for (const o of surah.options) {
      o.disabled = !src.files(+o.value).length;
      if (!o.disabled && !first) first = o;
    }
    if (first && surah.selectedOptions[0]?.disabled) first.selected = true;
    play.disabled = !first;
    note.textContent = src.count === 114 ? "" : `المتوفر ${src.count} سورة فقط${src.extra || ""}`;
  }

  function fill() {
    const keep = reciter.selectedOptions[0]?.text;
    shown = LIST.filter(r => r[style]);
    reciter.replaceChildren(...shown.map(r => new Option(r[0], r[style].base)));
    reciter.selectedIndex = Math.max(0, shown.findIndex(r => r[0] === keep));
    check();
  }

  const tabs = document.createElement("div");
  tabs.className = "rc-style";
  tabs.setAttribute("role", "group");
  tabs.setAttribute("aria-label", "نوع التلاوة");
  ["ترتيل", "تجويد"].forEach((name, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = name;
    b.setAttribute("aria-pressed", i === 0);
    b.addEventListener("click", () => {
      style = i + 1;
      [...tabs.children].forEach((c, j) => c.setAttribute("aria-pressed", i === j));
      fill();
    });
    tabs.append(b);
  });
  reciter.before(tabs);

  reciter.addEventListener("change", check);
  new MutationObserver(check).observe(surah, { childList: true });

  const start = () => audio.play().catch(() => {});
  const showPart = () => {
    const t = $("rpTitle");
    if (t && queue.length > 1) t.textContent = `${title} (الجزء ${part + 1} من ${queue.length})`;
  };

  // يعمل بعد كود التشغيل الأصلي ويصحح الرابط عند الحاجة
  play.addEventListener("click", () => {
    const n = +surah.value, src = source();
    queue = n ? src.files(n) : [];
    part = 0;
    backup = queue.length && src.backup ? src.backup(n) : "";
    if (!queue.length) return;
    if (audio.src !== queue[0]) { audio.src = queue[0]; start(); }
    title = $("rpTitle")?.textContent || "";
    showPart();
  });

  // أجزاء السورة تشتغل ورا بعض
  audio.addEventListener("ended", () => {
    if (audio.src !== queue[part] || part + 1 >= queue.length) return;
    audio.src = queue[++part];
    start();
    showPart();
  });

  // رابط احتياطي إذا فشل الأول
  audio.addEventListener("error", () => {
    if (!backup || audio.src !== queue[part]) return;
    audio.src = queue[part] = backup;
    backup = "";
    start();
  });

  fill();
})();
