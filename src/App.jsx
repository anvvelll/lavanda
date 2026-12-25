import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import imgBasket from "@/assets/img/products/basket.webp";
import imgBox from "@/assets/img/products/box.webp";
import imgCandles from "@/assets/img/products/candles.webp";
import imgCup from "@/assets/img/products/cup.webp";
import imgIlex from "@/assets/img/products/ilex.webp";
import imgPink from "@/assets/img/products/pink.webp";
import imgRoses from "@/assets/img/products/roses.webp";
import imgSnow from "@/assets/img/products/snow.webp";
import imgVeronica from "@/assets/img/products/veronica.webp";
import imgWhiteGreen from "@/assets/img/products/whiteGreen.webp";
import revDaria from "@/assets/img/reviews/daria.webp";
import revDmitriy from "@/assets/img/reviews/dmitriy.webp";
import revMargarita from "@/assets/img/reviews/margarita.webp";
import revNatalia from "@/assets/img/reviews/natalia.webp";
import revTatiana from "@/assets/img/reviews/tatiana.webp";
import revVadim from "@/assets/img/reviews/vadim.webp";
import revViktoriya from "@/assets/img/reviews/viktoriya.webp";
import revVitaliy from "@/assets/img/reviews/vitaliy.webp";
import heroBouquet from "@/assets/img/hero.jpg";

const SITE = "https://lavandaflor.ru";
const PHONE = "+7 (3812) 21-80-91";
const PHONE_HREF = "tel:+73812218091";
const EMAIL = "info@lavandaflor.ru";
const TELEGRAM = "https://t.me/lavandaflor_ru";
const VK = "https://vk.com/lavandaflor";

const ADDRESSES = ["70 лет Октября, 15", "70 лет Октября, 3", "Карла Маркса, 17", "Комарова, 16", "Ленина, 14", "Мира, 26"];

const toSite = (path = "/", campaign = "winter") => {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${SITE}${clean}?${new URLSearchParams({ utm_source: "lavanda", utm_medium: "landing", utm_campaign: campaign })}`;
};
const money = (v) => `${v.toLocaleString("ru-RU")} ₽`;

const CATALOG = {
  roses: { name: "Зимний букет с красными розами и нобилисом", price: 3895, slug: "zimnii-buket-s-krasnymi-rozami-i-nobilisom", image: imgRoses, scent: "розы · шишки · яблочки" },
  ilex: { name: "Зимний букет с красным илексом", price: 3505, slug: "zimnii-buket-s-krasnym-ileksom", image: imgIlex, scent: "илекс · нобилис · хлопок" },
  box: { name: "Новогодняя коробка с нобилисом, илексом и корицей", price: 4630, slug: "novogodniaia-korobka-s-nobilisom-krasnym-ileksom-i-koritsei", image: imgBox, scent: "корица · цитрус · хвоя" },
  candles: { name: "Зимняя композиция с красными свечами", price: 5140, slug: "zimniaia-kompozitsiia-s-krasnymi-svechami", image: imgCandles, scent: "свечи · розы · илекс" },
  cup: { name: "Композиция в стаканчике из нобилиса и илекса", price: 990, slug: "kompozitsiia-v-stakanchike-iz-nobilisa-i-ileksa", image: imgCup, scent: "маленькая радость" },
  whiteGreen: { name: "Бело-зелёный букет с хлопком и нобилисом", price: 4665, slug: "belo-zelenyi-buket-tsvetov-s-khlopkom-i-nobilisom", image: imgWhiteGreen, scent: "хлопок · корица · белые цветы" },
  pink: { name: "Диантусы с шишками и нобилисом в розовом ящике", price: 3390, slug: "diantusy-s-shishkami-i-nobilisom-v-rozovom-iashchike", image: imgPink, scent: "пудровая зима" },
  basket: { name: "Цветочная корзина с нобилисом, шишками и орхидеей", price: 3750, slug: "tsvetochnaia-korzina-s-nobilisom-shishkami-i-orkhideei", image: imgBasket, scent: "орхидея · бадьян · шишки" },
  snow: { name: "Белоснежный букет с зимним нобилисом и шишками", price: 4490, slug: "belosnezhnyi-buket-nezhnykh-tsvetov-s-zimnim-nobilsom-i-shishkami", image: imgSnow, scent: "белые хризантемы · хвоя" },
  veronica: { name: "Новогодняя композиция с белой вероникой и хлопком", price: 4045, slug: "novogodniaia-kompozitsiia-s-belymi-veronikoi-i-khlopkom", image: imgVeronica, scent: "шишки · хлопок · вероника" },
};

const RECIPIENTS = [
  { id: "love", label: "Любимой", items: ["roses", "pink", "whiteGreen"], note: "Красное и хвойное — для тех, у кого от подарка должны загореться щёки." },
  { id: "mom", label: "Маме", items: ["snow", "basket", "veronica"], note: "Белое, тихое и тёплое. Мамы любят, когда красиво и надолго." },
  { id: "team", label: "Коллегам", items: ["cup", "box", "ilex"], note: "Стаканчик с нобилисом помещается на любом рабочем столе. Проверено." },
  { id: "table", label: "На праздничный стол", items: ["veronica", "candles", "basket"], note: "Зажгите свечи в полночь. Ваза не нужна — всё уже стоит." },
  { id: "far", label: "Близким на расстоянии", items: ["box", "candles", "ilex"], note: "Вы не в Омске? Хватит номера телефона получателя — адрес узнаем сами. Можно анонимно." },
];

const REVIEWS = [
  { name: "Маргарита", date: "22 декабря", image: revMargarita, text: "Делала заказ на 6 утра, привезли ровно ко времени. Цветы в мороз под минус 30 упаковали отлично, пришли в целости и сохранности." },
  { name: "Дмитрий", date: "24 декабря", image: revDmitriy, text: "Букеты всегда шикарные и долго стоят. Спешил, но ребята пошли навстречу и доставили вовремя и в лучшем виде!" },
  { name: "Виктория", date: "17 декабря", image: revViktoriya, text: "Букет вообще классный получился, спасибо! Такой я прям и хотела!" },
  { name: "Татьяна", date: "22 декабря", image: revTatiana, text: "Спасибо огромное! Всё прекрасно: и доставка, и сервис, и, конечно, композиция!" },
  { name: "Наталья", date: "11 декабря", image: revNatalia, text: "Уже несколько лет с удовольствием пользуюсь услугами LAVANDA. Всегда всё чётко и в срок." },
  { name: "Виталий", date: "16 декабря", image: revVitaliy, text: "Букет очень красивый, и курьер молодец — действительно приехал ближе к полуночи." },
  { name: "Дарья", date: "20 декабря", image: revDaria, text: "Всё пришло аккуратно упаковано, цветы понравились, а каждый этап доставки прописывался." },
  { name: "Вадим", date: "14 декабря", image: revVadim, text: "Всё просто супер, теперь за подарками только к вам!" },
];

const LETTER_RECIPIENTS = [
  { label: "Любимой", greeting: "Любимая," },
  { label: "Маме", greeting: "Мамочка," },
  { label: "Коллеге", greeting: "С праздником," },
  { label: "Другу", greeting: "Дружище," },
  { label: "Себе", greeting: "Это — мне," },
];
const WISHES = [
  "Пусть в новом году будет столько тепла, что мороза никто не заметит.",
  "С Новым годом! Пусть 2027-й пахнет хвоей, мандаринами и счастьем.",
  "Спасибо, что ты есть. Пусть желания начнут сбываться уже в январе.",
  "Желаю года без спешки и побольше поводов для цветов.",
];

const todayOmsk = () => new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Omsk" }).format(new Date());
const formatDate = (v) => v ? new Date(`${v}T12:00:00`).toLocaleDateString("ru-RU", { day: "numeric", month: "long" }) : "—";

function maskPhone(input, prev) {
  let d = input.replace(/\D/g, "");
  if (input.startsWith("+7") || (d.length === 11 && (d[0] === "7" || d[0] === "8"))) d = d.slice(1);
  else if (!prev && (d === "7" || d === "8")) d = "";
  d = d.slice(0, 10);
  const pd = prev.replace(/\D/g, "").slice(1);
  if (input.length < prev.length && d === pd) d = d.slice(0, -1);
  if (!d) return input.length < prev.length ? "" : "+7 (";
  let r = `+7 (${d.slice(0, 3)}`;
  if (d.length >= 3) r += ")";
  if (d.length > 3) r += ` ${d.slice(3, 6)}`;
  if (d.length > 6) r += `-${d.slice(6, 8)}`;
  if (d.length > 8) r += `-${d.slice(8, 10)}`;
  return r;
}

function useTheme() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") return "dark";
    return localStorage.getItem("lavanda-theme") || "dark";
  });
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("lavanda-theme", theme);
  }, [theme]);
  return [theme, setTheme];
}

const Logo = (p) => (
  <svg viewBox="0 0 156 21" fill="currentColor" role="img" aria-label="LAVANDA" {...p}>
    <path d="M1.38184 0H6.21547V17.0653H15.0086L15.539 20.98H1.38184V0Z" />
    <path d="M25.8191 16.851L24.3231 20.98H19.6763L27.4403 0H33.1779L40.9419 20.98H35.8898L34.3303 16.851H25.8191ZM27.1284 13.2735H33.0527C32.117 10.5202 31.1514 7.76879 30.1839 5.04669H30.0289L27.1284 13.2735Z" />
    <path d="M57.7502 0H62.3653L55.3186 20.98H49.7992L42.7825 0H47.8346L52.6981 14.9862H52.8531L57.7502 0Z" />
    <path d="M70.3775 16.851L68.8812 20.98H64.2344L71.9986 0H77.7361L85.5003 20.98H80.4482L78.8884 16.851H70.3775ZM71.6867 13.2735H77.611C76.6753 10.5202 75.7097 7.76879 74.742 5.04669H74.5873L71.6867 13.2735Z" />
    <path d="M95.6015 11.3152C95.0394 10.5202 93.8867 8.59313 93.8867 8.59313L93.7616 8.68471V20.9781H89.365V0H93.4497L100.185 9.72521C100.777 10.5807 101.307 11.5296 101.899 12.4162L101.993 12.3246V0H106.389V20.98H102.305L95.6015 11.3152Z" />
    <path d="M130.119 9.29656V11.6816C130.119 17.6461 125.784 20.9781 120.577 20.9781H112.469V0H120.577C125.786 0 130.119 3.33394 130.119 9.29656ZM117.304 17.2174H120.579C123.136 17.2174 125.069 15.5651 125.069 12.3557V8.62427C125.069 5.41305 123.136 3.7626 120.579 3.7626H117.304V17.2174Z" />
    <path d="M139.379 16.851L137.883 20.98H133.236L141.002 0H146.74L154.504 20.98H149.452L147.892 16.851H139.379ZM140.69 13.2735H146.615C145.679 10.5202 144.714 7.76879 143.746 5.04669H143.589L140.69 13.2735Z" />
  </svg>
);
const ArrowUp = (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}><path d="M7 17 17 7" /><path d="M8.5 7H17v8.5" /></svg>;
const ArrowDown = (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}><path d="M12 5v14" /><path d="m6 13 6 6 6-6" /></svg>;
const Snowflake = (p) => (
  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" aria-hidden="true" {...p}>
    {[0, 60, 120, 180, 240, 300].map((a) => (
      <g key={a} transform={`rotate(${a} 24 24)`}><path d="M24 24V4" /><path d="M24 12.5 19.6 8.6M24 12.5l4.4-3.9" /><path d="M24 19.5 17.8 14.2M24 19.5l6.2-5.3" /></g>
    ))}
    <circle cx="24" cy="24" r="2.6" />
  </svg>
);
const Star = (p) => <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}><path d="M12 2l2.6 6.6L21 10l-5 4.4L17.5 21 12 17.6 6.5 21 8 14.4 3 10l6.4-1.4L12 2z" /></svg>;
const Bow = () => (
  <svg viewBox="0 0 48 30" className="bow" aria-hidden="true">
    <path fill="currentColor" d="M23 9C17 2 5-1 4 7s10 9 19 5Zm2 0c6-7 18-10 19-2s-10 9-19 5Zm-3 4L13 29l6-2 6-13Zm4 0 9 16-6-2-6-13Z" />
    <circle cx="24" cy="11" r="4" fill="#8f1420" />
  </svg>
);

const SEGMENTS = [
  [[0, 16], [110, 100], [250, 100], [360, 28]],
  [[360, 28], [470, 112], [610, 112], [720, 20]],
  [[720, 20], [830, 104], [970, 104], [1080, 32]],
  [[1080, 32], [1190, 114], [1330, 114], [1440, 18]],
];
const BULBS = [0.13, 0.27, 0.41, 0.59, 0.73, 0.87];
const bezier = ([p0, p1, p2, p3], t) => {
  const u = 1 - t;
  const x = u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0];
  const y = u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1];
  return [Number(x.toFixed(1)), Number(y.toFixed(1))];
};

function Garland({ className }) {
  return (
    <svg viewBox="0 0 1440 150" fill="none" preserveAspectRatio="xMidYMin slice" aria-hidden="true" className={className}>
      {SEGMENTS.map((s, i) => <path key={i} d={`M${s[0][0]} ${s[0][1]} C ${s[1][0]} ${s[1][1]}, ${s[2][0]} ${s[2][1]}, ${s[3][0]} ${s[3][1]}`} stroke="rgba(255,255,255,0.2)" strokeWidth="1.6" />)}
      {SEGMENTS.flatMap((s, si) => BULBS.map((t, bi) => {
        const [x, y] = bezier(s, t);
        const n = si * BULBS.length + bi;
        const color = n % 6 === 4 ? "#e0564f" : n % 3 === 0 ? "#ffe4bd" : n % 2 === 0 ? "#d3c5fb" : "#ffd166";
        return (
          <g key={`${si}-${bi}`} transform={`translate(${x} ${y})`}>
            <g style={{ animation: `twinkle 3.8s ease-in-out ${((n * 0.43) % 4).toFixed(2)}s infinite`, filter: `drop-shadow(0 0 9px ${color})` }}>
              <path d="M0 -8V-1" stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" />
              <circle cx="0" cy="4" r="5.4" fill={color} />
            </g>
          </g>
        );
      }))}
    </svg>
  );
}

function Snowfall() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let w = 0, h = 0, raf = 0, last = performance.now(), flakes = [];
    const seed = () => {
      const count = Math.max(36, Math.min(90, Math.round(w / 16)));
      flakes = Array.from({ length: count }, () => ({ x: Math.random() * w, y: Math.random() * h, r: 0.6 + Math.random() * 1.8, vy: 10 + Math.random() * 28, vx: -6 + Math.random() * 12, phase: Math.random() * Math.PI * 2, alpha: 0.2 + Math.random() * 0.6 }));
    };
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    };
    const draw = (now) => {
      const dt = Math.min(50, now - last) / 1000; last = now;
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.phase += dt * 0.65; f.y += f.vy * dt; f.x += (f.vx + Math.sin(f.phase) * 10) * dt;
        if (f.y - f.r > h) { f.y = -f.r * 2; f.x = Math.random() * w; }
        if (f.x < -6) f.x = w + 6; else if (f.x > w + 6) f.x = -6;
        ctx.beginPath(); ctx.fillStyle = `rgba(255,250,235,${f.alpha})`; ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    const start = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(draw); } };
    const stop = () => { if (raf) { cancelAnimationFrame(raf); raf = 0; } };
    resize();
    const ro = new ResizeObserver(resize); ro.observe(canvas);
    const io = new IntersectionObserver((es) => es.some((e) => e.isIntersecting) ? start() : stop(), { threshold: 0.02 });
    io.observe(canvas);
    return () => { stop(); ro.disconnect(); io.disconnect(); };
  }, []);
  return <canvas ref={ref} aria-hidden="true" className="snowfall" />;
}

function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setShown(true); return; }
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { setShown(true); io.disconnect(); } }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${shown ? "is-in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

const MIN_T = -18, MAX_T = 21, AUTO = 0.42;
const tempLabel = (v) => v === 0 ? "0 °C" : v > 0 ? `+${v} °C` : `−${Math.abs(v)} °C`;

function FrostWindow({ className = "" }) {
  const stageRef = useRef(null), frostRef = useRef(null);
  const progress = useRef(0), goal = useRef(0), raf = useRef(0), lastFrame = useRef(0), lastMove = useRef(0), touchedRef = useRef(false);
  const [temp, setTemp] = useState(MIN_T);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    const stage = stageRef.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const paint = () => {
      const frost = frostRef.current;
      if (frost && stage) {
        const size = Math.min(stage.clientWidth, stage.clientHeight);
        frost.style.setProperty("--tr", `${(size * (0.13 + progress.current * 0.2)).toFixed(1)}px`);
        frost.style.setProperty("--melt", progress.current.toFixed(3));
      }
      setTemp(Math.round(MIN_T + (MAX_T - MIN_T) * progress.current));
    };
    if (reduce) { progress.current = goal.current = 1; paint(); return; }
    paint();
    lastFrame.current = performance.now();
    const tick = (now) => {
      const dt = Math.min(64, now - lastFrame.current); lastFrame.current = now;
      const k = 1 - Math.exp(-dt / 240);
      const diff = goal.current - progress.current;
      if (Math.abs(diff) > 0.0008) { progress.current += diff * k; paint(); }
      else if (diff !== 0) { progress.current = goal.current; paint(); }
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    const io = new IntersectionObserver((es) => {
      if (es.some((e) => e.isIntersecting) && !touchedRef.current) { goal.current = Math.max(goal.current, AUTO); io.disconnect(); }
    }, { threshold: 0.3 });
    if (stage) io.observe(stage);
    return () => { cancelAnimationFrame(raf.current); io.disconnect(); };
  }, []);

  const warm = useCallback((x, y, gain) => {
    if (!touchedRef.current) { touchedRef.current = true; setTouched(true); }
    const frost = frostRef.current;
    if (frost && x !== null && y !== null) { frost.style.setProperty("--tx", `${x.toFixed(1)}%`); frost.style.setProperty("--ty", `${y.toFixed(1)}%`); }
    goal.current = Math.min(1, goal.current + gain);
  }, []);

  const point = (e) => {
    const stage = stageRef.current;
    if (!stage) return null;
    const r = stage.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    if (x < -2 || x > 102 || y < -2 || y > 102) return null;
    return { x: Math.min(100, Math.max(0, x)), y: Math.min(100, Math.max(0, y)) };
  };
  const onMove = (e) => {
    const p = point(e); if (!p) return;
    const now = performance.now();
    const pause = now - lastMove.current > 220; lastMove.current = now;
    warm(p.x, p.y, pause ? 0.06 : 0.022);
  };
  const onDown = (e) => { const p = point(e); if (p) warm(p.x, p.y, 0.1); };
  const meltAll = () => warm(null, null, 1);

  const melted = temp >= MAX_T;

  return (
    <figure className={`frost-window ${className}`}>
      <div ref={stageRef} onPointerMove={onMove} onPointerDown={onDown} onPointerLeave={() => { lastMove.current = 0; }} className="frost-stage">
        <img
          src={imgSnow}
          alt="Белоснежный зимний букет с нобилисом и шишками"
          width={860}
          height={1147}
          draggable={false}
          className="frost-img frost-img--light"
        />
        <img
          src={heroBouquet}
          alt="Зимний букет: кремовые розы, гортензия, лаванда и эвкалипт в тёмной стеклянной вазе"
          width={860}
          height={1147}
          draggable={false}
          className="frost-img frost-img--dark"
        />
        <div aria-hidden="true" className="frost-shade" />
        <div ref={frostRef} aria-hidden="true" className="frost" />
        <div aria-hidden="true" className="frost__edge" />
        <div aria-hidden="true" className="frost-temp">
          <span className={`frost-dot ${melted ? "is-hot" : ""}`} />
          {tempLabel(temp)}
        </div>
        <div className="frost-bottom">
          <p className={`frost-hint ${touched ? "is-hidden" : ""}`}>
            За стеклом — зимний букет. Проведите по стеклу курсором или отогрейте его целиком.
          </p>
          <div className="frost-row">
            <p className="eyebrow frost-label">{melted ? "Тепло" : "Морозное стекло"}</p>
            <button type="button" onClick={meltAll} className={`frost-btn ${melted ? "is-hidden" : ""}`}>
              <Snowflake className="frost-btn-icon" />
              Отогреть стекло
            </button>
          </div>
        </div>
      </div>
      <figcaption className="frost-caption">
        <span className="frost-caption-left"><Snowflake className="frost-cap-icon" />Букет из зимней витрины</span>
        <a href={toSite("/category/novyi-god", "hero-caption")} target="_blank" rel="noopener noreferrer" className="frost-link">
          Смотреть зимние букеты <ArrowUp className="ico-sm" />
        </a>
      </figcaption>
    </figure>
  );
}

const NAV = [{ href: "#vitrina", label: "Витрина" }, { href: "#otzyvy", label: "Отзывы" }, { href: "#letter", label: "Письмо флористу" }];

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useTheme();
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 28);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");
  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="shell header-row">
        <a href="#top" aria-label="LAVANDA — в начало страницы" className="header-brand">
          <Logo className="logo" />
          <span aria-hidden="true" className="header-sep" />
          <span className="eyebrow header-tag">зимняя мастерская</span>
        </a>
        <nav aria-label="Разделы страницы" className="header-nav">
          {NAV.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
        </nav>
        <div className="header-actions">
          <a href={PHONE_HREF} className="header-phone">{PHONE}</a>
          <button
            type="button"
            onClick={toggleTheme}
            className="theme-btn"
            aria-label={theme === "dark" ? "Включить светлую тему" : "Включить тёмную тему"}
            title={theme === "dark" ? "Светлая тема" : "Тёмная тема"}
          >
            {theme === "dark" ? "☀" : "☾"}
          </button>
          <a href={toSite("/", "header")} target="_blank" rel="noopener noreferrer" className="btn btn-light btn-sm">
            <span className="hide-sm">На основной сайт</span><span className="show-sm">На сайт</span>
            <ArrowUp className="ico-sm" />
          </a>
        </div>
      </div>
    </header>
  );
}

const pluralDays = (n) => {
  const m10 = n % 10, m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return "день";
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return "дня";
  return "дней";
};

function useNewYearLabel() {
  const [label, setLabel] = useState("Зимняя витрина открыта");
  useEffect(() => {
    const update = () => {
      const now = new Date();
      const next = new Date(now.getFullYear() + 1, 0, 1);
      const days = Math.ceil((next - now) / 86400000);
      setLabel(days <= 45 ? `До Нового года — ${days} ${pluralDays(days)}` : "Зимняя витрина открыта");
    };
    update(); const t = setInterval(update, 60000);
    return () => clearInterval(t);
  }, []);
  return label;
}

function Hero() {
  const label = useNewYearLabel();
  return (
    <section id="top" className="hero">
      <div aria-hidden="true" className="hero-bg">
        <div className="hero-bg-base" />
        <div className="hero-bg-glow1" />
        <div className="hero-bg-glow2" />
        <div className="hero-bg-glow3" />
        <div className="hero-bg-bottom" />
        <Snowflake className="hero-bg-flake" />
        <Star className="hero-bg-star1" />
        <Star className="hero-bg-star2" />
        <Star className="hero-bg-star3" />
        <div className="noise hero-bg-noise" />
      </div>
      <Garland className="hero-garland" />
      <Snowfall />
      <div className="shell hero-inner">
        <div className="hero-grid">
          <div className="hero-text">
            <p className="rise eyebrow hero-eyebrow"><Snowflake className="hero-eyebrow-icon" />Зимняя мастерская · Омск</p>
            <h1 className="rise rise-2 hero-title">Зимой цветы<br />говорят <span className="hero-title-accent">громче</span>.</h1>
            <p className="rise rise-3 hero-lead">Собрали зимнюю витрину LAVANDA: букеты, от которых теплеет в любой мороз. Один из них спрятан за морозным стеклом — отогрейте его курсором.</p>
            <div className="rise rise-4 hero-actions">
              <a href={toSite("/", "hero")} target="_blank" rel="noopener noreferrer" className="btn btn-light sheen btn-lg">
                Открыть витрину LAVANDA <ArrowUp className="ico" />
              </a>
              <a href="#vitrina" className="hero-link">
                <span>Смотреть витрину</span> <ArrowDown className="ico" />
              </a>
            </div>
            <p className="rise rise-5 hero-meta">
              <span>Доставка по Омску от 60 минут</span><span className="dot" /><span>Круглосуточно</span><span className="dot" />
              <span className="hero-meta-accent">{label}</span>
            </p>
          </div>
          <div className="hero-frost">
            <FrostWindow className="rise rise-4" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Ribbons() {
  const render = (items, reverse, cls) => (
    <div className={`ribbon ${cls}`}>
      <div className={`marquee ${reverse ? "reverse" : ""}`}>
        {[0, 1].map((copy) => (
          <div key={copy} className="ribbon-row" aria-hidden={copy === 1}>
            {[...items, ...items, ...items].map((item, i) => (
              <span key={i} className="ribbon-item">
                <span className="ribbon-item-text">{item}</span>
                <span className="ribbon-star">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
  return (
    <div aria-hidden="true" className="ribbons">
      {render(["С наступающим 2027 годом", "Доставка по Омску", "6 мастерских"], true, "ribbon-lav")}
      {render(["LAVANDA", "flowers & coffee", "LAVANDA", "с 2014 года"], false, "ribbon-white")}
    </div>
  );
}

const STRING_H = [44, 92, 64];

function Vitrina() {
  const [activeId, setActiveId] = useState(RECIPIENTS[0].id);
  const active = RECIPIENTS.find((r) => r.id === activeId) ?? RECIPIENTS[0];
  return (
    <section id="vitrina" className="vitrina">
      <div aria-hidden="true" className="vitrina-bg">
        <Snowflake className="vitrina-flake" />
        <div className="vitrina-glow" />
      </div>
      <div className="vitrina-inner">
        <div className="vitrina-head">
          <Reveal>
            <p className="eyebrow vitrina-eyebrow">Витрина на гирлянде</p>
            <h2 className="vitrina-title">Кому в этом году<br /><em>дарим зиму?</em></h2>
          </Reveal>
          <Reveal className="vitrina-note" delay={150}>
            <p key={active.id} className="hand fade-up vitrina-note-text">{active.note}</p>
            <p className="vitrina-note-cap">— заметка флориста</p>
          </Reveal>
        </div>

        <Reveal>
          <div role="tablist" aria-label="Кому подарок" className="tabs">
            {RECIPIENTS.map((r) => {
              const selected = r.id === activeId;
              return (
                <button key={r.id} type="button" role="tab" aria-selected={selected} onClick={() => setActiveId(r.id)} className={`tab ${selected ? "is-active" : ""}`}>
                  {r.label}
                  {selected && (
                    <svg viewBox="0 0 200 60" preserveAspectRatio="none" className="tab-mark" fill="none" aria-hidden="true">
                      <path className="draw" pathLength={1} d="M30 9C70 0 180 3 194 26c10 22-60 32-108 31C40 56 3 48 5 31 7 14 52 6 120 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  )}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="garland">
          <svg viewBox="0 0 1200 60" preserveAspectRatio="none" className="garland-line" aria-hidden="true">
            <path d="M0 3Q200 45 400 3Q600 45 800 3Q1000 45 1200 3" fill="none" stroke="#3f5a4b" strokeWidth="2.4" />
            <path d="M0 7Q200 33 400 5Q600 31 800 6Q1000 34 1200 4" fill="none" stroke="#3f5a4b" strokeWidth="1.2" opacity="0.45" />
          </svg>
          <div role="tabpanel" className="products">
            {active.items.map((pid, i) => {
              const p = CATALOG[pid];
              return (
                <article key={`${active.id}-${pid}`} className="swing product" style={{ "--delay": `${i * 140}ms` }}>
                  <div className="product-hook" />
                  <div className="product-string" style={{ height: STRING_H[i % STRING_H.length] }} />
                  <div className="product-bow"><Bow /></div>
                  <a href={toSite(`/product/${p.slug}`, `vitrina-${active.id}`)} target="_blank" rel="noopener noreferrer" className="sway product-link">
                    <div className="product-photo">
                      <img src={p.image} alt={p.name} width={640} height={640} loading="lazy" decoding="async" className="product-img" />
                      <span className="hand product-scent">{p.scent}</span>
                    </div>
                    <div className="product-info">
                      <h3 className="product-name">{p.name}</h3>
                      <p className="product-price">{money(p.price)}</p>
                    </div>
                    <p className="product-cta">Заказать на сайте <ArrowUp className="ico-sm" /></p>
                  </a>
                </article>
              );
            })}
          </div>
        </div>

        <Reveal>
          <div className="vitrina-foot">
            <p className="vitrina-disclaimer">Цены указаны на 24 декабря 2026 года. Актуальные наличие и стоимость — на сайте мастерской.</p>
            <a href={toSite("/category/novyi-god", "vitrina-all")} target="_blank" rel="noopener noreferrer" className="btn btn-dark btn-round">
              Вся новогодняя коллекция
              <span className="btn-round-icon"><ArrowUp className="ico" /></span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Reviews() {
  const trackRef = useRef(null);
  const drag = useRef(null);
  const scrollBy = (dir) => trackRef.current?.scrollBy({ left: dir * 320, behavior: "smooth" });
  const onDown = (e) => { if (e.pointerType === "mouse" && trackRef.current) drag.current = { x: e.clientX, left: trackRef.current.scrollLeft }; };
  const onMove = (e) => { if (drag.current && trackRef.current) trackRef.current.scrollLeft = drag.current.left - (e.clientX - drag.current.x); };
  const end = () => { drag.current = null; };
  return (
    <section id="otzyvy" className="reviews">
      <div aria-hidden="true" className="reviews-bg"><Snowflake className="reviews-flake" /></div>
      <div className="reviews-inner">
        <div className="reviews-head">
          <Reveal>
            <p className="eyebrow reviews-eyebrow">Отзывы покупателей</p>
            <h2 className="reviews-title">Не верьте на слово. <em>Смотрите фото</em></h2>
            <p className="reviews-sub"><span aria-hidden="true" className="reviews-stars">★★★★★</span>15 000+ отзывов покупателей, и в каждом — фото заказа</p>
          </Reveal>
          <div className="reviews-arrows">
            <button type="button" onClick={() => scrollBy(-1)} aria-label="Предыдущие отзывы" className="arrow-btn">←</button>
            <button type="button" onClick={() => scrollBy(1)} aria-label="Следующие отзывы" className="arrow-btn">→</button>
          </div>
        </div>

        <div ref={trackRef} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={end} onPointerLeave={end} className="reviews-track no-scrollbar">
          <ul className="reviews-list">
            <span aria-hidden="true" className="reviews-rope" />
            {REVIEWS.map((r, i) => (
              <li key={r.name} className="polaroid" style={{ transform: `rotate(${[-2.2, 1.6, -1, 2.4][i % 4]}deg)` }}>
                <span aria-hidden="true" className="polaroid-clip"><span className="polaroid-clip-bar" /></span>
                <img src={r.image} alt={`Фото заказа — отзыв: ${r.name}`} width={268} height={268} loading="lazy" decoding="async" draggable={false} className="polaroid-img" />
                <p className="polaroid-meta"><span className="hand polaroid-name">{r.name}</span><span className="polaroid-date">{r.date}</span></p>
                <p className="polaroid-text">{r.text}</p>
              </li>
            ))}
          </ul>
        </div>

        <a href={toSite("/otzyvy", "reviews")} target="_blank" rel="noopener noreferrer" className="reviews-all">Читать все отзывы на сайте <ArrowUp className="ico-sm" /></a>
      </div>
    </section>
  );
}

const inputCls = "field";

function LetterForm() {
  const today = todayOmsk();
  const [recipient, setRecipient] = useState(LETTER_RECIPIENTS[0]);
  const [name, setName] = useState("");
  const [wish, setWish] = useState("");
  const [wishIdx, setWishIdx] = useState(0);
  const [budget, setBudget] = useState(4000);
  const [date, setDate] = useState(today > "2026-12-31" ? today : "2026-12-31");
  const [sender, setSender] = useState("");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const rec = useMemo(() => Object.values(CATALOG).filter((p) => p.price <= budget).sort((a, b) => b.price - a.price)[0] ?? CATALOG.cup, [budget]);
  const greeting = name.trim() ? `${name.trim()},` : recipient.greeting;
  const letterText = [
    "Письмо флористу LAVANDA", "",
    `Кому подарок: ${recipient.label}${name.trim() ? ` (${name.trim()})` : ""}`,
    `Текст открытки: ${wish.trim() || "без текста"}`,
    `Бюджет: до ${money(budget)}`,
    `Дата доставки: ${formatDate(date)}`,
    `Отправитель: ${sender.trim()}`,
    `Телефон: ${phone}`,
  ].join("\n");

  const clear = (f) => setErrors((p) => { const n = { ...p }; delete n[f]; return n; });
  const err = (f) => errors[f] ? <p role="alert" className="field-error">{errors[f]}</p> : null;

  const submit = (e) => {
    e.preventDefault();
    const next = {};
    if (sender.trim().length < 2) next.sender = "Напишите, как к вам обращаться";
    if (phone.replace(/\D/g, "").length !== 11) next.phone = "Введите номер полностью: +7 и 10 цифр";
    if (!date || date < today) next.date = "Выберите дату не раньше сегодняшней";
    if (!consent) next.consent = "Без согласия мы не сможем принять письмо";
    setErrors(next);
    if (!Object.keys(next).length) {
      setSent(true); setCopied(false);
      requestAnimationFrame(() => document.getElementById("letter-preview")?.scrollIntoView({ behavior: "smooth", block: "center" }));
    }
  };
  const copy = async () => { try { await navigator.clipboard.writeText(letterText); setCopied(true); } catch { prompt("Скопируйте текст письма:", letterText); } };

  return (
    <section id="letter" className="letter">
      <div aria-hidden="true" className="letter-bg" />
      <div className="letter-inner">
        <Reveal>
          <p className="eyebrow letter-eyebrow">Письмо флористу</p>
          <h2 className="letter-title">Дед Мороз занят.<br /><em>А мы — нет</em></h2>
          <p className="letter-lead">Расскажите, кого хотите порадовать. Открытку напишем от руки вашими словами, а букет подберём под настроение и бюджет.</p>
        </Reveal>

        <div className="letter-grid">
          <form onSubmit={submit} noValidate className="letter-form" onChange={() => sent && setSent(false)}>
            <fieldset className="fieldset">
              <legend className="eyebrow letter-legend">Кому подарок</legend>
              <div className="chips">
                {LETTER_RECIPIENTS.map((r) => (
                  <button key={r.label} type="button" aria-pressed={recipient.label === r.label} onClick={() => { setRecipient(r); setSent(false); }} className={`chip ${recipient.label === r.label ? "is-active" : ""}`}>{r.label}</button>
                ))}
              </div>
            </fieldset>

            <label className="field-wrap">
              <span className="eyebrow letter-legend">Имя получателя (по желанию)</span>
              <input value={name} onChange={(e) => setName(e.target.value)} maxLength={24} placeholder="Например, Аня" className={inputCls} />
            </label>

            <div className="field-wrap">
              <div className="field-row">
                <label htmlFor="wish" className="eyebrow letter-legend">Слова для открытки</label>
                <button type="button" onClick={() => { setWish(WISHES[wishIdx % WISHES.length]); setWishIdx((v) => v + 1); setSent(false); }} className="hand field-suggest">✦ подсказать слова</button>
              </div>
              <textarea id="wish" value={wish} onChange={(e) => setWish(e.target.value)} maxLength={120} rows={2} placeholder="Напишите от сердца…" className={`${inputCls} field-area`} />
              <p className="field-count">{wish.length} / 120</p>
            </div>

            <div className="field-wrap">
              <div className="field-row field-row-end">
                <label htmlFor="budget" className="eyebrow letter-legend">Бюджет</label>
                <span className="letter-budget">до {money(budget)}</span>
              </div>
              <input id="budget" type="range" min={1000} max={10000} step={500} value={budget} onChange={(e) => setBudget(Number(e.target.value))} className="budget" style={{ "--fill": `${((budget - 1000) / 9000) * 100}%` }} />
              <a href={toSite(`/product/${rec.slug}`, "letter-rec")} target="_blank" rel="noopener noreferrer" className="rec">
                <img src={rec.image} alt="" width={64} height={64} loading="lazy" decoding="async" className="rec-img" />
                <span className="rec-text">
                  <span className="hand rec-label">уложится в бюджет</span>
                  <span key={rec.slug} className="fade-up rec-name">{rec.name} · {money(rec.price)}</span>
                </span>
                <ArrowUp className="ico-sm rec-arrow" />
              </a>
            </div>

            <div className="field-grid">
              <label className="field-wrap">
                <span className="eyebrow letter-legend">Ваше имя *</span>
                <input value={sender} onChange={(e) => { setSender(e.target.value); clear("sender"); }} autoComplete="given-name" placeholder="Как вас зовут" aria-invalid={!!errors.sender} className={`${inputCls} ${errors.sender ? "is-error" : ""}`} />
                {err("sender")}
              </label>
              <label className="field-wrap">
                <span className="eyebrow letter-legend">Телефон *</span>
                <input value={phone} onChange={(e) => { setPhone(maskPhone(e.target.value, phone)); clear("phone"); }} type="tel" inputMode="tel" autoComplete="tel" placeholder="+7 (___) ___-__-__" aria-invalid={!!errors.phone} className={`${inputCls} ${errors.phone ? "is-error" : ""}`} />
                {err("phone")}
              </label>
              <label className="field-wrap field-span">
                <span className="eyebrow letter-legend">Когда доставить *</span>
                <input type="date" value={date} min={today} onChange={(e) => { setDate(e.target.value); clear("date"); }} aria-invalid={!!errors.date} className={`${inputCls} field-date ${errors.date ? "is-error" : ""}`} />
                {err("date")}
              </label>
            </div>

            <div>
              <label className="consent">
                <input type="checkbox" checked={consent} onChange={(e) => { setConsent(e.target.checked); clear("consent"); }} className="consent-box" />
                <span>Даю согласие на обработку персональных данных в соответствии с{" "}<a href={toSite("/confidentiality", "letter-consent")} target="_blank" rel="noopener noreferrer" className="consent-link">политикой конфиденциальности</a></span>
              </label>
              {err("consent")}
            </div>

            <button type="submit" className="btn btn-red btn-submit">
              Запечатать письмо
              <span className="btn-round-icon btn-round-icon-red"><ArrowUp className="ico" /></span>
            </button>
          </form>

          <div id="letter-preview" className="letter-preview">
            {sent ? (
              <div className="done">
                <div className="card-preview">
                  <p className="hand card-preview-hint">письмо запечатано</p>
                  <div className="card">
                    <div className="card-frame" />
                    <div className="card-stamp"><div className="card-stamp-inner"><span className="card-stamp-circle" /><span className="card-stamp-letter">L</span><span className="card-stamp-year">2027</span></div></div>
                    <div className="card-postmark"><span>Омск<br />{date ? date.split("-").reverse().slice(0, 2).join(".") : "31.12"}<br />{date ? date.slice(0, 4) : "2026"}</span></div>
                    <div className="card-body">
                      <p className="hand card-greeting">{greeting}</p>
                      <p className="hand card-wish">{wish || "с Новым 2027 годом!"}</p>
                      <p className="hand card-sign">— {sender.trim() || "ваше имя"}</p>
                    </div>
                  </div>
                </div>
                <div className="done-body">
                  <p className="done-title">Письмо <em>запечатано</em></p>
                  <p className="done-text">Остался один шаг: отправьте его флористу по почте или продиктуйте по телефону — мы подтвердим заказ.</p>
                  <div className="done-actions">
                    <a href={`mailto:${EMAIL}?subject=${encodeURIComponent("Новогодний заказ с лендинга")}&body=${encodeURIComponent(letterText)}`} className="btn btn-light">Отправить на {EMAIL}</a>
                    <div className="done-row">
                      <button type="button" onClick={copy} className="btn btn-outline">{copied ? "Скопировано ✓" : "Скопировать текст"}</button>
                      <a href={PHONE_HREF} className="btn btn-outline">Позвонить</a>
                    </div>
                    <a href={toSite(`/product/${rec.slug}`, "letter-rec-done")} target="_blank" rel="noopener noreferrer" className="done-link">Или сразу заказать подходящий букет на сайте <ArrowUp className="ico-sm" /></a>
                  </div>
                </div>
                <p className="done-phone">{PHONE}</p>
              </div>
            ) : (
              <div className="card-preview">
                <p className="hand card-preview-hint">ваша открытка пишется прямо сейчас ↓</p>
                <div className="card">
                  <div className="card-frame" />
                  <div className="card-stamp"><div className="card-stamp-inner"><span className="card-stamp-circle" /><span className="card-stamp-letter">L</span><span className="card-stamp-year">2027</span></div></div>
                  <div className="card-postmark"><span>Омск<br />{date ? date.split("-").reverse().slice(0, 2).join(".") : "31.12"}<br />{date ? date.slice(0, 4) : "2026"}</span></div>
                  <div className="card-body">
                    <p className="hand card-greeting">{greeting}</p>
                    <p className={`hand card-wish ${wish ? "" : "is-empty"}`}>{wish || "здесь появятся ваши тёплые слова…"}</p>
                    <p className="hand card-sign">— {sender.trim() || "ваше имя"}</p>
                  </div>
                </div>
                <p className="card-preview-meta">Доставить {formatDate(date)} · бюджет до {money(budget)}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <div className="footer-grid">
          <div className="footer-brand">
            <Logo className="logo footer-logo" />
            <p className="footer-about">Зимняя витрина цветочной мастерской LAVANDA в Омске. Полный каталог, цены и наличие — на основном сайте.</p>
          </div>
          <div className="footer-contacts">
            <p className="eyebrow footer-cap">Связаться</p>
            <ul className="footer-list">
              <li><a href={PHONE_HREF} className="footer-phone">{PHONE}</a></li>
              <li><a href={TELEGRAM} target="_blank" rel="noopener noreferrer" className="footer-link">Telegram</a></li>
              <li><a href={VK} target="_blank" rel="noopener noreferrer" className="footer-link">ВКонтакте</a></li>
              <li className="footer-note">Круглосуточно, без выходных</li>
            </ul>
          </div>
          <div className="footer-addresses">
            <p className="eyebrow footer-cap">Мастерские в Омске</p>
            <ul className="footer-address-list">{ADDRESSES.map((a) => <li key={a}>{a}</li>)}</ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {year} LAVANDA · Омск</p>
          <p>Зимняя мастерская · <a href={toSite("/", "footer")} target="_blank" rel="noopener noreferrer" className="footer-link">lavandaflor.ru</a></p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="app">
      <a href="#vitrina" className="skip-link">Перейти к содержимому</a>
      <Header />
      <main>
        <Hero />
        <Ribbons />
        <Vitrina />
        <Reviews />
        <LetterForm />
      </main>
      <Footer />
    </div>
  );
}