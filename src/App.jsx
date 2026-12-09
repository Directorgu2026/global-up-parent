import React, { useState, useEffect, useRef, useMemo } from "react";
import { createPortal } from "react-dom";
import {
  Home, Trophy, ShoppingBag, User, Calendar, MapPin, CheckCircle2, XCircle, Clock,
  FileText, Link2, Wallet, Coins as CoinsIcon, PartyPopper, Megaphone, Flame,
  Award, Medal, TrendingUp, TrendingDown, Minus, LogOut, RefreshCw, Eye, EyeOff, Gift, GraduationCap, Phone, PiggyBank, Info, Users, X,
  Upload, Paperclip, Loader2, MessageCircle, Image as ImageIcon, ChevronDown as ChevronDownIcon, Camera, LifeBuoy,
} from "lucide-react";

/* ----------------------- Иконки, встроенные прямо в файл -----------------------
   Новые иконки (добавленные при смене дизайна) нарисованы здесь же, а не берутся из пакета
   lucide-react. Причина: в разных версиях пакета часть иконок называется по-разному или
   отсутствует — тогда Vercel не может собрать сайт и на телефоне остаётся старая версия.
   Эти иконки — те же самые рисунки Lucide (лицензия ISC), просто без зависимости от версии пакета. */
const ICON_NODES = {
  BookOpen: [["path",{"d":"M12 7v14"}],["path",{"d":"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}]],
  ClipboardList: [["rect",{"width":"8","height":"4","x":"8","y":"2","rx":"1","ry":"1"}],["path",{"d":"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"}],["path",{"d":"M12 11h4"}],["path",{"d":"M12 16h4"}],["path",{"d":"M8 11h.01"}],["path",{"d":"M8 16h.01"}]],
  Bell: [["path",{"d":"M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"}],["path",{"d":"M10.3 21a1.94 1.94 0 0 0 3.4 0"}]],
  Globe: [["circle",{"cx":"12","cy":"12","r":"10"}],["path",{"d":"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"}],["path",{"d":"M2 12h20"}]],
  AlertTriangle: [["path",{"d":"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"}],["path",{"d":"M12 9v4"}],["path",{"d":"M12 17h.01"}]],
  Lock: [["rect",{"width":"18","height":"11","x":"3","y":"11","rx":"2","ry":"2"}],["path",{"d":"M7 11V7a5 5 0 0 1 10 0v4"}]],
  Bot: [["path",{"d":"M12 8V4H8"}],["rect",{"width":"16","height":"12","x":"4","y":"8","rx":"2"}],["path",{"d":"M2 14h2"}],["path",{"d":"M20 14h2"}],["path",{"d":"M15 13v2"}],["path",{"d":"M9 13v2"}]],
  Lightbulb: [["path",{"d":"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"}],["path",{"d":"M9 18h6"}],["path",{"d":"M10 22h4"}]],
  Pin: [["path",{"d":"M12 17v5"}],["path",{"d":"M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"}]],
  MessageSquare: [["path",{"d":"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"}]],
  Pencil: [["path",{"d":"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{"d":"m15 5 4 4"}]],
  RotateCcw: [["path",{"d":"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{"d":"M3 3v5h5"}]],
  Sun: [["circle",{"cx":"12","cy":"12","r":"4"}],["path",{"d":"M12 2v2"}],["path",{"d":"M12 20v2"}],["path",{"d":"m4.93 4.93 1.41 1.41"}],["path",{"d":"m17.66 17.66 1.41 1.41"}],["path",{"d":"M2 12h2"}],["path",{"d":"M20 12h2"}],["path",{"d":"m6.34 17.66-1.41 1.41"}],["path",{"d":"m19.07 4.93-1.41 1.41"}]],
  Moon: [["path",{"d":"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"}]],
  Star: [["path",{"d":"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"}]],
  Ban: [["circle",{"cx":"12","cy":"12","r":"10"}],["path",{"d":"m4.9 4.9 14.2 14.2"}]],
  DoorOpen: [["path",{"d":"M13 4h3a2 2 0 0 1 2 2v14"}],["path",{"d":"M2 20h3"}],["path",{"d":"M13 20h9"}],["path",{"d":"M10 12v.01"}],["path",{"d":"M13 4.562v16.157a1 1 0 0 1-1.242.97L5 20V5.562a2 2 0 0 1 1.515-1.94l4-1A2 2 0 0 1 13 4.561Z"}]],
  Hourglass: [["path",{"d":"M5 22h14"}],["path",{"d":"M5 2h14"}],["path",{"d":"M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"}],["path",{"d":"M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"}]],
  Search: [["circle",{"cx":"11","cy":"11","r":"8"}],["path",{"d":"m21 21-4.3-4.3"}]],
  Receipt: [["path",{"d":"M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"}],["path",{"d":"M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"}],["path",{"d":"M12 17.5v-11"}]],
  CreditCard: [["rect",{"width":"20","height":"14","x":"2","y":"5","rx":"2"}],["line",{"x1":"2","x2":"22","y1":"10","y2":"10"}]],
  BarChart3: [["path",{"d":"M3 3v16a2 2 0 0 0 2 2h16"}],["path",{"d":"M18 17V9"}],["path",{"d":"M13 17V5"}],["path",{"d":"M8 17v-3"}]],
  Dumbbell: [["path",{"d":"M14.4 14.4 9.6 9.6"}],["path",{"d":"M18.657 21.485a2 2 0 1 1-2.829-2.828l-1.767 1.768a2 2 0 1 1-2.829-2.829l6.364-6.364a2 2 0 1 1 2.829 2.829l-1.768 1.767a2 2 0 1 1 2.828 2.829z"}],["path",{"d":"m21.5 21.5-1.4-1.4"}],["path",{"d":"M3.9 3.9 2.5 2.5"}],["path",{"d":"M6.404 12.768a2 2 0 1 1-2.829-2.829l1.768-1.767a2 2 0 1 1-2.828-2.829l2.828-2.828a2 2 0 1 1 2.829 2.828l1.767-1.768a2 2 0 1 1 2.829 2.829z"}]],
  ChevronRight: [["path",{"d":"m9 18 6-6-6-6"}]],
  ChevronLeft: [["path",{"d":"m15 18-6-6 6-6"}]],
  Check: [["path",{"d":"M20 6 9 17l-5-5"}]],
  Volume2: [["path",{"d":"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{"d":"M16 9a5 5 0 0 1 0 6"}],["path",{"d":"M19.364 18.364a9 9 0 0 0 0-12.728"}]],
  Languages: [["path",{"d":"m5 8 6 6"}],["path",{"d":"m4 14 6-6 2-3"}],["path",{"d":"M2 5h12"}],["path",{"d":"M7 2h1"}],["path",{"d":"m22 22-5-10-5 10"}],["path",{"d":"M14 18h6"}]],
  Layers: [["path",{"d":"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"}],["path",{"d":"m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"}],["path",{"d":"m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"}]],
  Keyboard: [["path",{"d":"M10 8h.01"}],["path",{"d":"M12 12h.01"}],["path",{"d":"M14 8h.01"}],["path",{"d":"M16 12h.01"}],["path",{"d":"M18 8h.01"}],["path",{"d":"M6 8h.01"}],["path",{"d":"M7 16h10"}],["path",{"d":"M8 12h.01"}],["rect",{"width":"20","height":"16","x":"2","y":"4","rx":"2"}]],
  ListChecks: [["path",{"d":"m3 17 2 2 4-4"}],["path",{"d":"m3 7 2 2 4-4"}],["path",{"d":"M13 6h8"}],["path",{"d":"M13 12h8"}],["path",{"d":"M13 18h8"}]],
  ShieldCheck: [["path",{"d":"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{"d":"m9 12 2 2 4-4"}]],
  CalendarClock: [["path",{"d":"M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5"}],["path",{"d":"M16 2v4"}],["path",{"d":"M8 2v4"}],["path",{"d":"M3 10h5"}],["path",{"d":"M17.5 17.5 16 16.3V14"}],["circle",{"cx":"16","cy":"16","r":"6"}]],
  UserCheck: [["path",{"d":"m16 11 2 2 4-4"}],["path",{"d":"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["circle",{"cx":"9","cy":"7","r":"4"}]],
};
function makeIcon(nodes) {
  return function Icon({ size = 24, strokeWidth = 2, color = "currentColor", fill = "none", className = "", style, ...rest }) {
    return React.createElement(
      "svg",
      { xmlns: "http://www.w3.org/2000/svg", width: size, height: size, viewBox: "0 0 24 24", fill, stroke: color, strokeWidth, strokeLinecap: "round", strokeLinejoin: "round", className, style, "aria-hidden": true, ...rest },
      nodes.map(([tag, attr], i) => React.createElement(tag, { key: i, ...attr }))
    );
  };
}
const {
  BookOpen, ClipboardList, Bell, Globe, AlertTriangle, Lock, Bot, Lightbulb, Pin, MessageSquare, Pencil, RotateCcw,
  Sun, Moon, Star, Ban, DoorOpen, Hourglass, Search, Receipt, CreditCard, BarChart3, Dumbbell, ChevronRight, ChevronLeft, Check,
  Volume2, Languages, Layers, Keyboard, ListChecks, ShieldCheck, CalendarClock, UserCheck,
} = Object.fromEntries(Object.entries(ICON_NODES).map(([name, nodes]) => [name, makeIcon(nodes)]));

/* ------------------------------ Настройка ------------------------------ */
// Номер версии приложения — виден внизу вкладки «Профиль». По нему легко проверить, что обновление дошло.
const APP_VERSION = "v42";
// v39: функция запускается в Сингапуре — там же, где база (ap-southeast-1). По умолчанию Supabase
// запускает функцию в регионе, ближайшем к пользователю, и каждое из её 5–8 обращений к базе шло через полмира.
const EDGE_FUNCTION_URL = "https://inswhfcwbybykwdthekg.supabase.co/functions/v1/mini-app-data?forceFunctionRegion=ap-southeast-1";
// Ссылка из задания — открываем только http(s). «javascript:…» и подобное не превращаем в ссылку:
// иначе по нажатию выполнился бы чужой код. Не похоже на адрес сайта — показываем просто текстом.
function safeHref(url) {
  const s = String(url || "").trim();
  if (!s) return undefined;
  if (/^https?:\/\//i.test(s)) return s;
  if (/^(javascript|data|vbscript|file|blob):/i.test(s.replace(/[\u0000-\u0020]+/g, ""))) return undefined;
  if (/^[^\s/]+\.[a-z]{2,}([/?#:]|$)/i.test(s)) return "https://" + s;
  return undefined;
}

const ANON_KEY = "sb_publishable_Lm1ZUwWhD_bq1IwpAFH8ZQ_OU2ph4W4";

/* ------------------------- Надёжное хранилище -------------------------
   Внутри Telegram обычный localStorage иногда сбрасывается между сеансами
   (особенно на iPhone) — поэтому логин/пароль там ненадёжно запоминались.
   Telegram.WebApp.CloudStorage хранит данные на серверах Telegram, привязано
   к аккаунту пользователя и не подвержено такой очистке. Используем его как
   основное хранилище, а localStorage — как быстрый локальный кэш и запасной
   вариант вне Telegram (обычный браузер). */
function storageSet(key, value) {
  try {
    const tg = window.Telegram && window.Telegram.WebApp;
    if (tg && tg.CloudStorage) tg.CloudStorage.setItem(key, value, () => {});
  } catch {}
  try { localStorage.setItem(key, value); } catch {}
}
// cloudIsTruth — для сохранённого номера и пароля: если Telegram ответил, верим только ему. Пустой ответ
// значит «вышли из аккаунта» (на этом или другом телефоне с тем же Telegram), и старую копию на этом
// телефоне стираем. Раньше она подхватывалась, и на другом телефоне снова открывался прежний (чужой) аккаунт.
function storageGet(key, cloudIsTruth) {
  return new Promise((resolve) => {
    let done = false;
    const finish = (val) => { if (done) return; done = true; resolve(val || ""); };
    let localVal = "";
    try { localVal = localStorage.getItem(key) || ""; } catch {}
    const tg = window.Telegram && window.Telegram.WebApp;
    if (tg && tg.CloudStorage) {
      try {
        tg.CloudStorage.getItem(key, (err, val) => {
          if (cloudIsTruth && !err) {
            if (!val && localVal) { try { localStorage.removeItem(key); } catch {} }
            finish(val || "");
            return;
          }
          finish(!err && val ? val : localVal);
        });
        setTimeout(() => finish(localVal), 1500); // на случай, если Telegram не ответит
        return;
      } catch {}
    }
    finish(localVal);
  });
}
function storageRemove(key) {
  try {
    const tg = window.Telegram && window.Telegram.WebApp;
    if (tg && tg.CloudStorage) tg.CloudStorage.removeItem(key, () => {});
  } catch {}
  try { localStorage.removeItem(key); } catch {}
}

/* ------------------------------ Стиль/тема ------------------------------ */
const INK = "var(--ink)";
const PAPER = "var(--paper)";
const RED = "#DC2626";
const LANG_FLAGS = { ru: "RU", en: "EN", uz: "UZ" }; // коды языков вместо флажков-эмодзи
const RED_D = "#991B1B";
const RED_L = "#FEE2E2";
const GOLD = "#EAB308";
const BRICK = "#EA580C";
const GREEN = "#16A34A";
const GREEN_D = "#15803D";
const BLUE = "#2563EB";
const PURPLE = "#7C3AED";
const LINE = "var(--line)";
// «Стеклянные» круглые кнопки на красной шапке.
const GLASS_BTN = { background: "rgba(255,255,255,0.16)", border: "1px solid rgba(255,255,255,0.24)", color: "#fff", backdropFilter: "blur(8px)" };

const THEME_VARS = `
  html, body {
    touch-action: pan-x pan-y;
    -webkit-text-size-adjust: 100%;
    text-size-adjust: 100%;
    overscroll-behavior-y: contain;
  }
  input, textarea, select { font-size: 16px !important; }
  .theme-light {
    --paper: #F5F4F0; --ink: #1C1B18; --ink-2: #6B6960; --ink-3: #A19F95; --ink-sub: #ABA99F; --line: #EFEDE7; --surface: #FFFFFF;
    --surface-soft: #F6F7FB; --surface-alt: #EEEEE8;
    --soft-red-bg: #FEE2E2; --soft-red-fg: #991B1B;
    --soft-yellow-bg: #FEF9C3; --soft-yellow-bg-2: #FFFBEB; --soft-yellow-border: #FEF3C7; --soft-yellow-fg: #854D0E;
    --soft-green-bg: #DCFCE7; --soft-green-fg: #15803D;
    --soft-blue-bg: #DBEAFE; --soft-blue-fg: #1D4ED8;
    --soft-purple-bg: #EDE9FE; --soft-purple-bg-2: #EEECFD; --soft-purple-fg: #5B21B6;
    --soft-orange-bg: #FFF7ED; --notice-border: #FDE68A;
  }
  .theme-dark {
    --paper: #16171C; --ink: #F1F0EA; --ink-2: #A9A8A0; --ink-3: #75746D; --ink-sub: #7A7972; --line: #2C2D33; --surface: #202127;
    --surface-soft: #23242B; --surface-alt: #2A2B32;
    --soft-red-bg: #3D2020; --soft-red-fg: #FCA5A5;
    --soft-yellow-bg: #3A3018; --soft-yellow-bg-2: #322A16; --soft-yellow-border: #453A1C; --soft-yellow-fg: #F3D28A;
    --soft-green-bg: #1B3327; --soft-green-fg: #86EFAC;
    --soft-blue-bg: #1D2A45; --soft-blue-fg: #93C5FD;
    --soft-purple-bg: #2B2140; --soft-purple-bg-2: #281F3C; --soft-purple-fg: #D8B4FE;
    --soft-orange-bg: #3A2C1C; --notice-border: #5C4A22;
  }
`;

const FONT_IMPORT = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
* { font-family: 'Inter', sans-serif; }
.mono { font-variant-numeric: tabular-nums; }
.anim-fade { animation: fadeIn 0.15s ease-out; }
.anim-pop { animation: popIn 0.18s cubic-bezier(0.34,1.56,0.64,1); }
.anim-info-pulse { animation: infoPulse 2.2s ease-in-out infinite; }
@keyframes infoPulse {
  0%, 100% { box-shadow: 0 2px 6px rgba(0,0,0,0.2), 0 0 0 0 rgba(255,255,255,0.6); }
  50% { box-shadow: 0 2px 6px rgba(0,0,0,0.2), 0 0 0 6px rgba(255,255,255,0); }
}
@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
@keyframes popIn { from { opacity: 0; transform: scale(0.92); } to { opacity: 1; transform: scale(1); } }
body { -webkit-tap-highlight-color: transparent; }
`;

/* -------------------------------- Утилиты -------------------------------- */
const fmt = (n) => Math.round(n || 0).toLocaleString("ru-RU");
function formatUzPhone(digits) {
  let out = "";
  if (digits.length > 0) out += digits.slice(0, 2);
  if (digits.length > 2) out += " " + digits.slice(2, 5);
  if (digits.length > 5) out += " " + digits.slice(5, 7);
  if (digits.length > 7) out += " " + digits.slice(7, 9);
  return out;
}
const ruDate = (iso, locale = "ru-RU") => new Date(iso).toLocaleDateString(locale, { day: "2-digit", month: "short" });
const scheduleText = (g, fallback = "не задано") => (g?.days && g.days.length ? `${g.days.join("/")} · ${g.start}–${g.end}` : fallback);
const initials = (name) => (name || "?").trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase();

// Цвет по названию курса/предмета — свой у каждого предмета (тот же принцип хэша, что и у
// цветных инициалов), чтобы карточки разных групп визуально различались, а не сливались в
// одинаковый повторяющийся красный блок, если предметов несколько.
function courseColor(course) {
  const palette = [[RED, RED_D], [BLUE, "#1E40AF"], [PURPLE, "#5B21B6"], [GOLD, "#A16207"], [GREEN, GREEN_D], [BRICK, "#9A3412"]];
  let hash = 0;
  for (let i = 0; i < (course || "").length; i++) hash = (hash * 31 + course.charCodeAt(i)) >>> 0;
  return palette[hash % palette.length];
}

// Лёгкая вибрация при нажатии — Telegram Mini Apps умеют это нативно, ощущается гораздо
// отзывчивее обычной кнопки. За пределами Telegram (или если функция недоступна) — тихо ничего
// не делает, никаких ошибок.
function haptic(style = "light") {
  try {
    const h = window.Telegram?.WebApp?.HapticFeedback;
    if (!h) return;
    if (style === "success" || style === "error" || style === "warning") h.notificationOccurred(style);
    else h.impactOccurred(style);
  } catch {}
}

async function fetchMyData(initData, phone, password, redeemItemId, redeemStudentId, extra) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);
  let curLang = "ru";
  try { curLang = localStorage.getItem("gu_lang") || "ru"; } catch {}
  try {
    const res = await fetch(EDGE_FUNCTION_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: ANON_KEY, Authorization: `Bearer ${ANON_KEY}` },
      body: JSON.stringify({ initData, phone, password, redeemItemId, redeemStudentId, ...(extra || {}) }),
      signal: controller.signal,
    });
    return await res.json();
  } catch (e) {
    if (e.name === "AbortError") return { error: translate(curLang, "server_timeout") };
    return { error: translate(curLang, "server_unreachable", { msg: String(e?.message || e) }) };
  } finally {
    clearTimeout(timeout);
  }
}

// Сдача ДЗ — свой запрос, таймаут больше (загрузка файлов может занять чуть больше времени,
// особенно на медленном мобильном интернете).
async function submitHomeworkRequest(initData, phone, password, submitHomework) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 45000);
  let curLang = "ru";
  try { curLang = localStorage.getItem("gu_lang") || "ru"; } catch {}
  try {
    const res = await fetch(EDGE_FUNCTION_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: ANON_KEY, Authorization: `Bearer ${ANON_KEY}` },
      body: JSON.stringify({ initData, phone, password, submitHomework }),
      signal: controller.signal,
    });
    return await res.json();
  } catch (e) {
    if (e.name === "AbortError") return { error: translate(curLang, "server_timeout") };
    return { error: translate(curLang, "server_unreachable", { msg: String(e?.message || e) }) };
  } finally {
    clearTimeout(timeout);
  }
}

async function submitQuizRequest(initData, phone, password, submitQuiz) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);
  let curLang = "ru";
  try { curLang = localStorage.getItem("gu_lang") || "ru"; } catch {}
  try {
    const res = await fetch(EDGE_FUNCTION_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: ANON_KEY, Authorization: `Bearer ${ANON_KEY}` },
      body: JSON.stringify({ initData, phone, password, submitQuiz }),
      signal: controller.signal,
    });
    return await res.json();
  } catch (e) {
    if (e.name === "AbortError") return { error: translate(curLang, "server_timeout") };
    return { error: translate(curLang, "server_unreachable", { msg: String(e?.message || e) }) };
  } finally {
    clearTimeout(timeout);
  }
}

async function updateAvatarRequest(initData, phone, password, updateAvatar) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 30000);
  let curLang = "ru";
  try { curLang = localStorage.getItem("gu_lang") || "ru"; } catch {}
  try {
    const res = await fetch(EDGE_FUNCTION_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: ANON_KEY, Authorization: `Bearer ${ANON_KEY}` },
      body: JSON.stringify({ initData, phone, password, updateAvatar }),
      signal: controller.signal,
    });
    return await res.json();
  } catch (e) {
    if (e.name === "AbortError") return { error: translate(curLang, "server_timeout") };
    return { error: translate(curLang, "server_unreachable", { msg: String(e?.message || e) }) };
  } finally {
    clearTimeout(timeout);
  }
}

async function requestServiceRequest(initData, phone, password, requestService) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);
  let curLang = "ru";
  try { curLang = localStorage.getItem("gu_lang") || "ru"; } catch {}
  try {
    const res = await fetch(EDGE_FUNCTION_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: ANON_KEY, Authorization: `Bearer ${ANON_KEY}` },
      body: JSON.stringify({ initData, phone, password, requestService }),
      signal: controller.signal,
    });
    return await res.json();
  } catch (e) {
    if (e.name === "AbortError") return { error: translate(curLang, "server_timeout") };
    return { error: translate(curLang, "server_unreachable", { msg: String(e?.message || e) }) };
  } finally {
    clearTimeout(timeout);
  }
}

// Сжимаем и обрезаем фото в квадрат под аватарку — небольшой размер (400×400) достаточен для
// круглой картинки в приложении, при этом файл получается совсем лёгким.
function imageFileToAvatarPayload(file) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const reader = new FileReader();
    reader.onload = () => { img.src = reader.result; };
    reader.onerror = reject;
    img.onload = () => {
      const size = 400;
      const minSide = Math.min(img.width, img.height);
      const sx = (img.width - minSide) / 2, sy = (img.height - minSide) / 2;
      const canvas = document.createElement("canvas");
      canvas.width = size; canvas.height = size;
      canvas.getContext("2d").drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
      resolve(canvas.toDataURL("image/jpeg", 0.85).split(",")[1]);
    };
    img.onerror = reject;
    reader.readAsDataURL(file);
  });
}

// Сжимаем фото перед отправкой — чтобы не грузить огромные снимки с телефона "как есть"
// (это было бы медленно и дорого по трафику). Уменьшаем до разумного размера и сохраняем в JPEG.
function fileToUploadPayload(file) {
  return new Promise((resolve, reject) => {
    const isImage = file.type.startsWith("image/");
    if (!isImage) {
      // Не картинка (PDF, Word и т.п.) — отправляем как есть, без сжатия.
      const reader = new FileReader();
      reader.onload = () => resolve({ name: file.name, type: file.type, dataBase64: reader.result.split(",")[1] });
      reader.onerror = reject;
      reader.readAsDataURL(file);
      return;
    }
    const img = new Image();
    const reader = new FileReader();
    reader.onload = () => { img.src = reader.result; };
    reader.onerror = reject;
    img.onload = () => {
      const maxDim = 1600;
      let { width, height } = img;
      if (width > maxDim || height > maxDim) {
        const scale = maxDim / Math.max(width, height);
        width = Math.round(width * scale);
        height = Math.round(height * scale);
      }
      const canvas = document.createElement("canvas");
      canvas.width = width; canvas.height = height;
      canvas.getContext("2d").drawImage(img, 0, 0, width, height);
      const dataUrl = canvas.toDataURL("image/jpeg", 0.78);
      resolve({ name: file.name.replace(/\.\w+$/, ".jpg"), type: "image/jpeg", dataBase64: dataUrl.split(",")[1] });
    };
    img.onerror = reject;
    reader.readAsDataURL(file);
  });
}

/* -------------------------------- UI-атомы -------------------------------- */
function Card({ children, className = "", style = {} }) {
  return <div className={`rounded-3xl ${className}`} style={{ background: "var(--surface)", boxShadow: "0 1px 3px rgba(26,26,23,0.06), 0 1px 2px rgba(26,26,23,0.04)", ...style }}>{children}</div>;
}
function EmptyState({ text, icon: Icon = FileText, emoji }) {
  return (
    <div className="py-9 text-center">
      <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3" style={{ background: "var(--soft-yellow-bg-2, var(--surface-soft))" }}>
        {emoji ? <span className="text-[24px]">{emoji}</span> : <Icon size={22} style={{ opacity: 0.35 }} />}
      </div>
      <p className="text-[12.5px] opacity-50 px-6">{text}</p>
    </div>
  );
}
function Avatar({ name, size = 40, avatarUrl }) {
  const colors = [[RED, RED_D], [BLUE, "#1E40AF"], [PURPLE, "var(--soft-purple-fg)"], [GOLD, "#B45309"], [GREEN, GREEN_D], [BRICK, "#9A3412"]];
  let hash = 0;
  for (let i = 0; i < (name || "").length; i++) hash = (hash * 31 + name.charCodeAt(i)) >>> 0;
  const [c1, c2] = colors[hash % colors.length];
  if (avatarUrl) {
    return (
      <img
        src={avatarUrl}
        alt={name}
        className="rounded-full shrink-0 object-cover"
        style={{ width: size, height: size, boxShadow: `0 0 0 2px var(--surface), 0 1px 4px rgba(0,0,0,0.15)` }}
      />
    );
  }
  return (
    <div className="rounded-full flex items-center justify-center shrink-0 font-bold text-white" style={{ width: size, height: size, background: `linear-gradient(135deg, ${c1}, ${c2})`, fontSize: size * 0.38, boxShadow: `0 0 0 2px var(--surface), 0 1px 4px rgba(0,0,0,0.15)` }}>
      {initials(name)}
    </div>
  );
}

/* ------------------------------- Главная ------------------------------- */
function ProgressRing({ pct, size = 108, ringColor, track = "rgba(255,255,255,0.6)", stroke = 11 }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (Math.max(0, Math.min(100, pct)) / 100) * c;
  const color = ringColor || (pct >= 90 ? GREEN_D : pct >= 75 ? GOLD : pct >= 50 ? BRICK : RED_D);
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
        <circle cx={size / 2} cy={size / 2} r={r} stroke={track} strokeWidth={stroke} fill="none" />
        <circle cx={size / 2} cy={size / 2} r={r} stroke={color} strokeWidth={stroke} fill="none" strokeDasharray={c} strokeDashoffset={offset} strokeLinecap="round" style={{ transition: "stroke-dashoffset 0.6s ease" }} />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-extrabold" style={{ color, fontSize: Math.round(size * 0.22) }}>{pct}%</span>
      </div>
    </div>
  );
}
function trendArrow(log) {
  const N = 5;
  const recent = log.slice(0, N);
  const older = log.slice(N, N * 2);
  if (recent.length < 2 || older.length < 2) return null;
  const pctOf = (arr) => (arr.length ? arr.filter((r) => r.present).length / arr.length : 0);
  const diff = pctOf(recent) - pctOf(older);
  if (diff > 0.05) return "up";
  if (diff < -0.05) return "down";
  return "same";
}

// v37: оценки за тесты — в дневник. Новый сервер (mini-app-data v30) присылает testGrades; со старым считаем
// их прямо из итогов тестов (по лучшей завершённой попытке, как на сервере).
function testGradesOf(student) {
  if (Array.isArray(student?.testGrades)) return student.testGrades;
  return (student?.tests || []).map((x) => {
    const done = (x.attempts || []).filter((a) => !a.writingPending && Number.isFinite(Number(a.pct)));
    if (!done.length) return null;
    const best = done.reduce((b, a) => (!b || Number(a.pct) > Number(b.pct) ? a : b), null);
    return { id: `${x.groupId}:${x.testId}`, title: x.title, value: testGradeFromPct(Number(best.pct)), pct: Number(best.pct), date: best.submittedAt, pending: !["passed", "failed_final"].includes(x.status) };
  }).filter(Boolean).sort((a, b) => String(b.date).localeCompare(String(a.date)));
}
// Оценки вне уроков (от директора и за тесты) — без повторов: оценка за тест считается один раз.
function extraGrades(student) {
  const general = student?.generalGrades || [];
  if (Array.isArray(student?.testGrades)) return [...general.filter((g) => g.kind !== "test"), ...student.testGrades];
  return general;
}

function ProgressCard({ log, generalGrades = [], materials = [], homework = [], coins = 0, t }) {
  const total = log.length;
  const present = log.filter((r) => r.present).length;
  const attendancePct = total ? Math.round((present / total) * 100) : null;
  let streak = 0;
  for (const r of log) { if (r.present) streak++; else break; }

  const lessonGrades = log.filter((r) => r.grade).map((r) => r.grade);
  const homeworkGrades = homework.filter((h) => h.grade).map((h) => h.grade);
  const allGrades = [...lessonGrades, ...generalGrades.map((g) => g.value), ...homeworkGrades];
  const avgGrade = allGrades.length ? (allGrades.reduce((a, b) => a + b, 0) / allGrades.length) : null;
  const gradePct = avgGrade != null ? Math.round((avgGrade / 5) * 100) : null;

  // Сколько заданий из выданных хотя бы раз были сданы (не важно, проверены уже или нет).
  // Считаем ЗАКРЫТЫЕ ДЗ (сдано и, если был мини-тест, тест сдан). Для старых записей без поля closed — как раньше, по факту сдачи.
  const submittedMaterialIds = new Set(homework.filter((h) => h.closed !== false).map((h) => h.materialId).filter(Boolean));
  const issued = materials.filter((m) => !m.archived && !m.self); // v38: работы, сданные без задания учителя, — не «выданные»
  const homeworkPct = issued.length ? Math.round((issued.filter((m) => submittedMaterialIds.has(m.id)).length / issued.length) * 100) : null;

  // Простой средний показатель: посещаемость + сданные ДЗ + оценки, без сложных весов —
  // берём среднее по тем показателям, по которым вообще есть данные (если задания ещё не
  // выдавались, например, показатель ДЗ просто не участвует, а не считается за 0).
  const parts = [attendancePct, homeworkPct, gradePct].filter((x) => x != null);
  const pct = parts.length ? Math.round(parts.reduce((a, b) => a + b, 0) / parts.length) : 0;

  // Светофор: красный / жёлтый / зелёный — понятно с одного взгляда
  const zone = parts.length === 0 ? "none" : pct >= 90 ? "green" : pct >= 60 ? "yellow" : "red";
  const zoneColors = {
    green: { bg: "var(--soft-green-bg)", ring: GREEN_D, text: "var(--soft-green-fg)", label: t("progress_great") },
    yellow: { bg: "var(--soft-yellow-bg)", ring: GOLD, text: "var(--soft-yellow-fg)", label: t("progress_ok") },
    red: { bg: "var(--soft-red-bg)", ring: RED_D, text: "var(--soft-red-fg)", label: t("progress_bad") },
    none: { bg: PAPER, ring: "#D1D0C5", text: "#9C9A90", label: t("progress_none") },
  }[zone];

  const trend = trendArrow(log);

  const attendanceBar = attendancePct ?? 0;
  const tiles = [
    { icon: Calendar, tile: "var(--soft-green-bg)", fg: GREEN_D, value: <>{present}<span className="text-[11px] font-semibold opacity-45">/{total}</span></>, label: t("lessons_attended"), bar: attendanceBar },
    { icon: Star, tile: "var(--soft-yellow-bg)", fg: "#B45309", value: avgGrade != null ? avgGrade.toFixed(1) : "—", label: t("avg_grade"), bar: gradePct ?? 0 },
    { icon: BookOpen, tile: "var(--soft-purple-bg)", fg: PURPLE, value: homeworkPct != null ? `${homeworkPct}%` : "—", label: t("progress_homework"), bar: homeworkPct ?? 0 },
  ];
  return (
    <div className="rounded-[26px] p-4" style={{ background: "var(--surface)", boxShadow: "0 6px 20px rgba(26,26,23,0.07)" }}>
      <div className="flex items-center gap-3.5">
        <ProgressRing pct={pct} ringColor={zoneColors.ring} track="var(--surface-alt)" size={76} stroke={9} />
        <div className="min-w-0 flex-1">
          <h3 className="text-[15px] font-extrabold flex items-center gap-1.5">{t("progress_title")}</h3>
          <p className="text-[12.5px] font-bold leading-snug mt-0.5" style={{ color: zoneColors.text }}>{zoneColors.label}</p>
          <div className="flex items-center gap-1.5 mt-1.5 flex-wrap">
            {trend && (
              <span className="flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full" style={{ background: trend === "up" ? "var(--soft-green-bg)" : trend === "down" ? "var(--soft-red-bg)" : "var(--surface-alt)", color: trend === "up" ? GREEN_D : trend === "down" ? RED_D : "var(--ink)" }}>
                {trend === "up" ? <TrendingUp size={12} /> : trend === "down" ? <TrendingDown size={12} /> : <Minus size={12} />}
                {trend === "up" ? t("trend_up") : trend === "down" ? t("trend_down") : t("trend_same")}
              </span>
            )}
            {streak > 0 && <span className="flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full" style={{ background: "var(--soft-orange-bg)", color: BRICK }}><Flame size={12} />{streak} · {t("streak_days")}</span>}
            <span className="flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full" style={{ background: "var(--soft-yellow-bg)", color: "var(--soft-yellow-fg)" }}><CoinsIcon size={12} />{coins} · {t("progress_coins")}</span>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2 mt-3.5">
        {tiles.map((x, i) => (
          <div key={i} className="rounded-[18px] p-2.5" style={{ background: "var(--surface-soft)" }}>
            <div className="w-7 h-7 rounded-[9px] flex items-center justify-center" style={{ background: x.tile }}><x.icon size={15} style={{ color: x.fg }} /></div>
            <div className="text-[17px] font-black leading-none mt-2">{x.value}</div>
            <div className="text-[10px] opacity-55 mt-1 leading-tight min-h-[24px]">{x.label}</div>
            <div className="h-1 rounded-full mt-1.5 overflow-hidden" style={{ background: "var(--surface-alt)" }}><div className="h-full rounded-full" style={{ width: `${Math.max(0, Math.min(100, x.bar))}%`, background: x.fg }} /></div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Иконка/подпись/нужно ли поле "тема" — зависит от типа заявки
const SERVICE_TYPES = {
  support_lesson: { icon: LifeBuoy, color: RED_D, needsTopic: false },
  topic_reexplain: { icon: RefreshCw, color: "#1D4ED8", needsTopic: true },
  materials_only: { icon: Paperclip, color: GREEN_D, needsTopic: true },
};
function ServiceRequestModal({ type, student, onClose, onSubmit, t }) {
  const groups = student.groups || [];
  const [groupId, setGroupId] = useState(groups.length === 1 ? groups[0].id : "");
  const [topic, setTopic] = useState("");
  const [sending, setSending] = useState(false);
  const meta = SERVICE_TYPES[type];
  const canSend = groupId && (!meta.needsTopic || topic.trim().length > 0) && !sending;
  const handleSend = async () => {
    if (!canSend) return;
    setSending(true);
    const ok = await onSubmit(groupId, topic);
    setSending(false);
    if (ok) onClose();
  };
  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-5" style={{ background: "rgba(0,0,0,0.45)", paddingTop: "var(--gu-safe-top, 0px)" }} onClick={onClose}>
      <div className="anim-pop w-full sm:max-w-sm rounded-t-3xl sm:rounded-3xl p-6" style={{ background: "var(--surface)", paddingBottom: "calc(24px + var(--gu-safe-bottom, 0px))" }} onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[16px] font-bold flex items-center gap-2"><meta.icon size={20} style={{ color: meta.color }} />{t(`service_${type}_title`)}</h2>
          <button onClick={onClose} className="w-8 h-8 rounded-full flex items-center justify-center shrink-0" style={{ background: "var(--surface-alt)" }}><X size={15} /></button>
        </div>
        <p className="text-[12.5px] opacity-55 mb-4">{t(`service_${type}_desc`)}</p>

        {groups.length > 1 && (
          <div className="mb-3">
            <label className="text-[12px] opacity-55 block mb-1.5">{t("service_group_label")}</label>
            <select value={groupId} onChange={(e) => setGroupId(e.target.value)} className="w-full text-[13.5px] px-3.5 py-2.5 rounded-xl outline-none" style={{ background: "var(--surface-soft)", border: `1px solid var(--line)` }}>
              <option value="">{t("service_group_placeholder")}</option>
              {groups.map((g) => <option key={g.id} value={g.id}>{g.name} · {g.course}</option>)}
            </select>
          </div>
        )}

        {meta.needsTopic && (
          <div className="mb-4">
            <label className="text-[12px] opacity-55 block mb-1.5">{t("service_topic_label")}</label>
            <textarea
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder={t("service_topic_placeholder")}
              rows={3}
              className="w-full text-[13.5px] px-3.5 py-2.5 rounded-xl outline-none resize-none"
              style={{ background: "var(--surface-soft)", border: `1px solid var(--line)` }}
            />
          </div>
        )}

        <button
          onClick={handleSend}
          disabled={!canSend}
          className="w-full py-3 rounded-full text-[14px] font-bold text-white transition-opacity"
          style={{ background: RED, opacity: canSend ? 1 : 0.4 }}
        >
          {sending ? <Loader2 size={16} className="inline animate-spin" /> : t("service_send_btn")}
        </button>
      </div>
    </div>
  );
}
function CoinsInfoPopup({ onClose, t }) {
  const items = [
    { icon: Users, bg: "var(--soft-yellow-bg)", fg: "var(--soft-yellow-fg)", title: t("coins_info_referral_title"), text: t("coins_info_referral_text"), highlight: true },
    { icon: GraduationCap, bg: "var(--soft-green-bg)", fg: GREEN_D, title: t("coins_info_grades_title"), text: t("coins_info_grades_text") },
    { icon: Flame, bg: "var(--soft-blue-bg)", fg: "#1D4ED8", title: t("coins_info_attendance_title"), text: t("coins_info_attendance_text") },
    { icon: Trophy, bg: "var(--soft-purple-bg)", fg: "var(--soft-purple-fg)", title: t("coins_info_achievements_title"), text: t("coins_info_achievements_text") },
  ];
  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-5" style={{ background: "rgba(0,0,0,0.45)", paddingTop: "var(--gu-safe-top, 0px)" }} onClick={onClose}>
      <div className="anim-pop w-full sm:max-w-sm rounded-t-3xl sm:rounded-3xl p-6 max-h-[85vh] overflow-y-auto" style={{ background: "var(--surface)", paddingBottom: "calc(24px + var(--gu-safe-bottom, 0px))" }} onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[16px] font-bold flex items-center gap-2"><CoinsIcon size={18} style={{ color: GOLD }} />{t("coins_info_title")}</h2>
          <button onClick={onClose} className="w-8 h-8 rounded-full flex items-center justify-center shrink-0" style={{ background: "var(--surface-alt)" }}><X size={15} /></button>
        </div>
        <div className="space-y-2.5">
          {items.map((item, i) => (
            <div key={i} className="p-3.5 rounded-2xl flex items-start gap-3" style={{ background: item.bg, border: item.highlight ? `1.5px solid ${GOLD}` : "none" }}>
              <div className="w-9 h-9 rounded-full flex items-center justify-center shrink-0" style={{ background: "rgba(255,255,255,0.5)" }}>
                <item.icon size={16} style={{ color: item.fg }} />
              </div>
              <div className="min-w-0">
                <div className="text-[13px] font-bold" style={{ color: item.fg }}>{item.title}</div>
                <div className="text-[12px] mt-0.5 leading-snug opacity-80" style={{ color: item.fg }}>{item.text}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
function DebtPopup({ amount, adminTelegram, lang, onClose, t }) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-5" style={{ background: "rgba(0,0,0,0.45)", paddingTop: "var(--gu-safe-top, 0px)", paddingBottom: "var(--gu-safe-bottom, 0px)" }} onClick={onClose}>
      <div className="anim-pop w-full max-w-sm rounded-3xl p-6 text-center" style={{ background: "var(--surface)" }} onClick={(e) => e.stopPropagation()}>
        <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3" style={{ background: RED_L }}>
          <Wallet size={26} style={{ color: RED_D }} />
        </div>
        <h2 className="text-[17px] font-bold mb-2">{t("debt_popup_title")}</h2>
        <p className="text-[13.5px] opacity-70 leading-relaxed mb-5">
          {t("debt_popup_text", { sum: `${fmt(amount)} ${lang === "ru" ? "сум" : lang === "uz" ? "so'm" : "UZS"}` })}
        </p>
        {adminTelegram && (
          <a href={`https://t.me/${adminTelegram}`} target="_blank" rel="noreferrer" className="w-full flex items-center justify-center gap-1.5 text-[13px] font-semibold py-3 rounded-2xl mb-2.5" style={{ background: "var(--soft-purple-bg-2)", color: "var(--soft-purple-fg)" }}>
            <Megaphone size={15} /> {t("contact_admin")}
          </a>
        )}
        <button onClick={onClose} className="w-full text-[13px] font-medium py-3 rounded-2xl" style={{ background: "var(--surface-alt)", color: "var(--ink)" }}>
          {t("debt_popup_close")}
        </button>
      </div>
    </div>
  );
}
function ConfettiOverlay({ amount, grade, onDone, t }) {
  useEffect(() => { const timer = setTimeout(onDone, 2800); return () => clearTimeout(timer); }, []);
  const pieces = useMemo(() => Array.from({ length: 70 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 0.5,
    duration: 1.8 + Math.random() * 1.4,
    color: [RED, GOLD, GREEN, BLUE, PURPLE, BRICK][i % 6],
    rotate: Math.random() * 360,
    size: 6 + Math.random() * 8,
  })), []);
  const isGrade = grade !== undefined && grade !== null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden" style={{ background: "rgba(0,0,0,0.15)" }} onClick={onDone}>
      {pieces.map((p) => (
        <div key={p.id} style={{
          position: "absolute", top: -20, left: `${p.left}%`, width: p.size, height: p.size * 0.4,
          background: p.color, transform: `rotate(${p.rotate}deg)`,
          animation: `confettiFall ${p.duration}s ease-in ${p.delay}s forwards`,
        }} />
      ))}
      <div className="anim-pop rounded-3xl px-9 py-8 text-center shadow-2xl mx-6" style={{ background: "var(--surface)" }}>
        {isGrade ? (
          <>
            <div className="w-16 h-16 rounded-full mx-auto flex items-center justify-center" style={{ background: "var(--soft-yellow-bg)" }}><Star size={34} fill={GOLD} style={{ color: GOLD }} /></div>
            <div className="text-[30px] font-extrabold mt-2" style={{ color: GREEN_D }}>{grade}</div>
            <div className="text-[13px] opacity-50 mt-1.5">{t ? t("new_grade_popup") : "Новая оценка!"}</div>
          </>
        ) : (
          <>
            <div className="w-16 h-16 rounded-full mx-auto flex items-center justify-center" style={{ background: "var(--soft-yellow-bg)" }}><CoinsIcon size={34} style={{ color: "#B45309" }} /></div>
            <div className="text-[30px] font-extrabold mt-2" style={{ color: "#B45309" }}>+{amount} GC</div>
            <div className="text-[13px] opacity-50 mt-1.5">{t ? t("coins_awarded") : "Начислены GlobalCoins!"}</div>
          </>
        )}
      </div>
      <style>{`@keyframes confettiFall { to { transform: translateY(115vh) rotate(720deg); opacity: 0.4; } }`}</style>
    </div>
  );
}

// ----------------------------- Повторение темы + мини-тест («закрытие» ДЗ) -----------------------------
// Экран на весь телефон: 1) объяснение (правило, схема, примеры, разбор своих ошибок, совет) — тест
// открывается, только когда ученик дочитал до конца → 2) тест: 5 вопросов по одному на экран, у каждого
// 4 варианта → 3) результат. Не сдал (меньше 4 из 5) — видит правильные ответы, заново читает объяснение
// и получает НОВЫЕ вопросы. Пока тест не сдан, ДЗ не закрыто и оценка за него не выставляется.
function lessonState(h) {
  const lesson = h.aiLesson;
  if (!lesson) return null;
  const r = h.quizResult || null;
  const attempts = r?.attempts || 0;
  const max = lesson.maxAttempts || 10;
  return {
    lesson, result: r, attempts, passed: !!r?.passed,
    regenerating: h.aiLessonStatus === "regenerating",
    outOfAttempts: !r?.passed && attempts >= max && !h.quizWaived,
    waived: !!h.quizWaived,
    done: !!r?.passed || !!h.quizWaived,
  };
}

function LessonCta({ h, t, onOpen }) {
  if (h.aiLessonStatus === "generating") {
    return (
      <div className="mt-2 p-3 rounded-2xl flex items-center gap-2 text-[12.5px]" style={{ background: "var(--soft-purple-bg)", color: "var(--soft-purple-fg)" }}>
        <Loader2 size={15} className="animate-spin shrink-0" />{t("lesson_generating")}
      </div>
    );
  }
  const st = lessonState(h);
  if (!st) return null;
  const topics = st.lesson.topics.map((x) => x.topic).join(", ");
  const r = st.result;
  let title, desc, tone = "purple", action = t("lesson_start");
  if (st.done) { title = t("lesson_closed_title"); desc = st.waived ? t("lesson_waived") : t("lesson_passed_desc", { s: `${r.bestScore}/${r.total}` }); tone = "green"; action = null; }
  else if (st.outOfAttempts) { title = t("lesson_out_title"); desc = t("lesson_out_desc"); tone = "red"; action = null; }
  else if (st.regenerating) { title = t("lesson_failed_title", { s: `${r.lastScore}/${r.total}` }); desc = t("lesson_new_questions_wait"); tone = "red"; action = t("lesson_reread"); }
  else if (r) { title = t("lesson_failed_title", { s: `${r.lastScore}/${r.total}` }); desc = t("lesson_failed_desc"); tone = "red"; action = t("lesson_reread"); }
  else { title = t("lesson_cta_title"); desc = t("lesson_cta_desc", { topics, n: 5 }); }
  const colors = { purple: { bg: "var(--soft-purple-bg)", fg: "var(--soft-purple-fg)" }, green: { bg: "var(--soft-green-bg)", fg: "var(--soft-green-fg)" }, red: { bg: "var(--soft-red-bg)", fg: "var(--soft-red-fg)" } }[tone];
  return (
    <button onClick={onOpen} className="mt-2 w-full p-3.5 rounded-2xl text-left flex items-center gap-3 active:scale-[0.99] transition-transform" style={{ background: colors.bg, color: colors.fg, border: action ? "2px solid currentColor" : "none" }}>
      <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 text-white" style={{ background: colors.fg }}>{st.done ? <CheckCircle2 size={20} /> : r ? <RotateCcw size={20} /> : <BookOpen size={20} />}</div>
      <div className="flex-1 min-w-0">
        <div className="text-[13.5px] font-bold">{title}</div>
        <div className="text-[11.5px] opacity-85 mt-0.5">{desc}</div>
      </div>
      {action && <div className="text-[12px] font-bold px-3 py-1.5 rounded-full text-white shrink-0" style={{ background: colors.fg }}>{action}</div>}
    </button>
  );
}

// Прогресс мини-теста (что прочитано, на каком вопросе, какие ответы выбраны) хранится на телефоне
// и в облаке Telegram — если ученик закрыл приложение посреди теста, при входе всё продолжится с того же места.
// Ключ привязан к конкретной сдаче ДЗ и номеру набора вопросов: после неудачной попытки вопросы новые — и прогресс начинается заново.
const quizProgressKey = (h) => `gu_quiz_${h.id}_${h.aiLesson?.setNumber || 1}`;
function readLocalJson(key) { try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : null; } catch { return null; } }
function cleanQuizProgress(p, h) {
  if (!p || typeof p !== "object") return null;
  const st = lessonState(h);
  if (!st || st.done || st.outOfAttempts) return null;
  const quiz = st.lesson.quiz || [];
  const ids = new Set(quiz.map((q) => q.id));
  const answers = {};
  Object.entries(p.answers || {}).forEach(([k, v]) => { if (ids.has(k) && Number.isInteger(v) && v >= 0 && v < 4) answers[k] = v; });
  const canQuiz = !st.regenerating && quiz.length > 0;
  const step = p.step === "quiz" && canQuiz && p.readDone ? "quiz" : "learn";
  return { step, qi: Math.max(0, Math.min(quiz.length - 1, Number(p.qi) || 0)), answers, readDone: !!p.readDone };
}

function TopicReviewSheet({ h, t, onClose, onSubmitQuiz }) {
  const st = lessonState(h);
  const progressKey = quizProgressKey(h);
  const saved0 = useMemo(() => cleanQuizProgress(readLocalJson(progressKey), h), []);
  const [step, setStep] = useState(() => saved0 ? saved0.step : (st && (st.done || st.result) ? "result" : "learn"));
  const [qi, setQi] = useState(saved0 ? saved0.qi : 0);
  const [answers, setAnswers] = useState(saved0 ? saved0.answers : {});
  const [submitting, setSubmitting] = useState(false);
  const [readDone, setReadDone] = useState(saved0 ? saved0.readDone : false);
  const hydratedRef = useRef(!!saved0);
  // На iPhone память телефона внутри Telegram иногда очищается — тогда берём прогресс из облака Telegram.
  useEffect(() => {
    if (hydratedRef.current) return;
    let cancelled = false;
    storageGet(progressKey).then((raw) => {
      if (cancelled || hydratedRef.current || !raw) return;
      let p = null; try { p = JSON.parse(raw); } catch {}
      const c = cleanQuizProgress(p, h);
      if (!c) return;
      hydratedRef.current = true;
      setStep(c.step); setQi(c.qi); setAnswers(c.answers); setReadDone(c.readDone);
    });
    return () => { cancelled = true; };
  }, []);
  // Сохраняем прогресс при каждом изменении (пока тест не сдан).
  useEffect(() => {
    if (!st || st.done || st.outOfAttempts || step === "result") return;
    if (!hydratedRef.current && step === "learn" && !readDone && Object.keys(answers).length === 0) return; // ещё нечего сохранять
    hydratedRef.current = true;
    storageSet(progressKey, JSON.stringify({ step, qi, answers, readDone, at: Date.now() }));
  }, [step, qi, answers, readDone]);
  useEffect(() => { if (st?.done) storageRemove(progressKey); }, [st?.done]);
  const scrollRef = useRef(null);
  const endRef = useRef(null);
  useEffect(() => { scrollRef.current?.scrollTo?.(0, 0); }, [step, qi]);
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, []);
  // Тест открывается, только когда ученик долистал объяснение до конца.
  useEffect(() => {
    if (step !== "learn" || readDone || !endRef.current) return;
    if (typeof IntersectionObserver === "undefined") { setReadDone(true); return; }
    const obs = new IntersectionObserver((entries) => { if (entries.some((e) => e.isIntersecting)) setReadDone(true); }, { root: scrollRef.current, threshold: 0.5 });
    obs.observe(endRef.current);
    return () => obs.disconnect();
  }, [step, readDone]);
  if (!st) return null;
  const { lesson } = st;
  const quiz = lesson.quiz || [];
  const q = quiz[qi];
  const answered = (qq) => answers[qq.id] !== undefined;
  const steps = [["learn", t("step_learn")], ["quiz", t("step_quiz")], ["result", t("step_result")]];
  const review = st.result?.lastReview || [];
  const canTakeQuiz = !st.done && !st.outOfAttempts && !st.regenerating && quiz.length > 0;

  const finish = async () => {
    if (submitting) return;
    setSubmitting(true);
    const res = await onSubmitQuiz(h.id, answers);
    setSubmitting(false);
    if (res) { storageRemove(progressKey); setAnswers({}); setQi(0); setStep("result"); }
  };
  const restudy = () => { setReadDone(false); setAnswers({}); setQi(0); setStep("learn"); };

  return createPortal(
    <div className={`${document.querySelector(".theme-dark") ? "theme-dark" : "theme-light"} fixed inset-0 z-[120] flex flex-col`} style={{ background: "var(--paper)", color: "var(--ink)" }}>
      <div className="shrink-0 px-4 pb-3" style={{ background: "var(--surface)", borderBottom: "1px solid var(--line)", paddingTop: "calc(16px + var(--gu-safe-top, env(safe-area-inset-top, 0px)))" }}>
        <div className="flex items-center justify-between gap-2 max-w-md mx-auto">
          <h2 className="text-[16px] font-extrabold flex items-center gap-2"><BookOpen size={18} style={{ color: BLUE }} />{t("lesson_title")}</h2>
          <button onClick={onClose} className="w-9 h-9 rounded-full flex items-center justify-center shrink-0" style={{ background: "var(--surface-alt)" }}><X size={16} /></button>
        </div>
        <div className="flex gap-1.5 mt-3 max-w-md mx-auto">
          {steps.map(([key, label], i) => {
            const idx = steps.findIndex((s) => s[0] === step);
            return (
              <div key={key} className="flex-1">
                <div className="h-1.5 rounded-full" style={{ background: i <= idx ? BLUE : "var(--surface-alt)" }} />
                <div className="text-[10.5px] mt-1 font-semibold" style={{ opacity: i === idx ? 1 : 0.45 }}>{label}</div>
              </div>
            );
          })}
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4">
        <div className="max-w-md mx-auto space-y-3">
          {step === "learn" && (
            <>
              {st.result && !st.done && (
                <div className="p-3 rounded-2xl text-[12.5px] font-semibold" style={{ background: "var(--soft-red-bg)", color: "var(--soft-red-fg)" }}><RotateCcw size={14} className="inline -mt-0.5 mr-1" />{t("lesson_reread_note")}</div>
              )}
              {lesson.topics.map((tp, i) => (
                <div key={i} className="rounded-3xl p-4" style={{ background: "var(--surface)", boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
                  <div className="text-[11px] font-bold uppercase tracking-wide opacity-50">{t("lesson_topic")} {lesson.topics.length > 1 ? `${i + 1}/${lesson.topics.length}` : ""}</div>
                  <div className="text-[19px] font-extrabold mt-0.5">{tp.topic}</div>
                  <div className="mt-3 p-3 rounded-2xl" style={{ background: "var(--soft-blue-bg)" }}>
                    <div className="text-[11px] font-bold mb-1" style={{ color: "var(--soft-blue-fg)" }}><Pin size={12} className="inline -mt-0.5 mr-1" />{t("lesson_rule")}</div>
                    <div className="text-[14px] leading-relaxed">{tp.rule}</div>
                    {tp.formula && <div className="mt-2 text-[14px] font-bold px-3 py-2 rounded-xl" style={{ background: "var(--surface)" }}>{tp.formula}</div>}
                  </div>
                  {tp.examples?.length > 0 && (
                    <div className="mt-3">
                      <div className="text-[11px] font-bold mb-1.5 opacity-60"><MessageSquare size={12} className="inline -mt-0.5 mr-1" />{t("lesson_examples")}</div>
                      <div className="space-y-1.5">
                        {tp.examples.map((ex, j) => (
                          <div key={j} className="p-2.5 rounded-xl" style={{ background: "var(--surface-soft)" }}>
                            <div className="text-[14px] font-semibold">{ex.text}</div>
                            {ex.note && <div className="text-[12px] opacity-60 mt-0.5">{ex.note}</div>}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  {tp.yourMistakes?.length > 0 && (
                    <div className="mt-3">
                      <div className="text-[11px] font-bold mb-1.5 opacity-60"><Pencil size={12} className="inline -mt-0.5 mr-1" />{t("lesson_your_mistakes")}</div>
                      <div className="space-y-1.5">
                        {tp.yourMistakes.map((m, j) => (
                          <div key={j} className="p-2.5 rounded-xl" style={{ background: "var(--soft-orange-bg)" }}>
                            <div className="text-[13.5px]">
                              <span className="line-through opacity-70" style={{ color: BRICK }}>{m.wrong}</span>
                              <span className="mx-1.5">→</span>
                              <b style={{ color: GREEN_D }}>{m.right}</b>
                            </div>
                            {m.why && <div className="text-[12px] opacity-70 mt-0.5">{m.why}</div>}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  {tp.tip && <div className="mt-3 p-2.5 rounded-xl text-[12.5px]" style={{ background: "var(--soft-yellow-bg)", color: "var(--soft-yellow-fg)" }}><Lightbulb size={14} className="inline -mt-0.5 mr-1" /><b>{t("lesson_tip")}:</b> {tp.tip}</div>}
                </div>
              ))}
              <div ref={endRef} className="h-2" />
            </>
          )}

          {step === "quiz" && q && (
            <div className="rounded-3xl p-4" style={{ background: "var(--surface)", boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
              <div className="flex items-center justify-between text-[11.5px] font-semibold opacity-60">
                <span>{t("quiz_question", { i: qi + 1, n: quiz.length })}</span>
                <span>{t("quiz_need", { n: Math.ceil(quiz.length * 0.8), t: quiz.length })}</span>
              </div>
              <div className="flex gap-1 mt-2">
                {quiz.map((qq, i) => (
                  <button key={qq.id} onClick={() => setQi(i)} className="flex-1 h-1.5 rounded-full" style={{ background: i === qi ? BLUE : answered(qq) ? "var(--soft-blue-fg)" : "var(--surface-alt)", opacity: i === qi ? 1 : answered(qq) ? 0.5 : 1 }} />
                ))}
              </div>
              <div className="text-[17px] font-bold leading-snug mt-4">{q.question}</div>
              <div className="mt-4 space-y-2">
                {q.options.map((opt, oi) => {
                  const sel = answers[q.id] === oi;
                  return (
                    <button key={oi} onClick={() => { haptic("light"); setAnswers((a) => ({ ...a, [q.id]: oi })); }} className="w-full text-left px-4 py-3.5 rounded-2xl text-[15px] font-medium flex items-center gap-3 transition-colors" style={{ background: sel ? "var(--soft-blue-bg)" : "var(--surface-soft)", border: `2px solid ${sel ? BLUE : "transparent"}` }}>
                      <span className="w-7 h-7 rounded-full flex items-center justify-center text-[12px] font-bold shrink-0" style={{ background: sel ? BLUE : "var(--surface-alt)", color: sel ? "#fff" : "var(--ink)" }}>{String.fromCharCode(65 + oi)}</span>
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === "result" && st.result && (
            <>
              <div className="rounded-3xl p-5 text-center" style={{ background: st.done ? "var(--soft-green-bg)" : "var(--soft-orange-bg)" }}>
                <div className="w-16 h-16 rounded-full mx-auto flex items-center justify-center" style={{ background: st.done ? "var(--soft-green-bg)" : "var(--soft-purple-bg)" }}>{st.done ? <PartyPopper size={32} style={{ color: GREEN_D }} /> : <Dumbbell size={32} style={{ color: PURPLE }} />}</div>
                <div className="text-[18px] font-extrabold mt-2">{st.done ? t("quiz_passed_title") : t("quiz_failed_title")}</div>
                <div className="text-[30px] font-black mt-1" style={{ color: st.done ? GREEN_D : BRICK }}>{st.result.lastScore}/{st.result.total}</div>
                <div className="text-[12px] opacity-75 mt-1">{st.done ? t("quiz_closed_note") : t("quiz_failed_note", { n: Math.ceil(st.result.total * 0.8), t: st.result.total })}</div>
              </div>
              {review.map((rq, i) => (
                <div key={rq.id} className="rounded-2xl p-3.5" style={{ background: "var(--surface)", borderLeft: `4px solid ${rq.correct ? GREEN_D : BRICK}` }}>
                  <div className="text-[12px] font-semibold opacity-60">{rq.correct ? <CheckCircle2 size={13} className="inline -mt-0.5 mr-1" style={{ color: GREEN_D }} /> : <XCircle size={13} className="inline -mt-0.5 mr-1" style={{ color: BRICK }} />}{t("quiz_question", { i: i + 1, n: review.length })}</div>
                  <div className="text-[14px] font-semibold mt-1">{rq.question}</div>
                  <div className="text-[13px] mt-1.5">{t("quiz_your_answer")}: <b style={{ color: rq.correct ? GREEN_D : BRICK }}>{rq.given === null || rq.given === undefined ? t("quiz_no_answer") : rq.options[rq.given]}</b></div>
                  {!rq.correct && <div className="text-[13px] mt-0.5">{t("quiz_correct_answer")}: <b style={{ color: GREEN_D }}>{rq.options[rq.correctIndex]}</b></div>}
                  {!rq.correct && rq.hint && <div className="text-[12px] mt-1.5 p-2 rounded-lg" style={{ background: "var(--soft-yellow-bg)", color: "var(--soft-yellow-fg)" }}><Lightbulb size={13} className="inline -mt-0.5 mr-1" />{rq.hint}</div>}
                </div>
              ))}
              {st.outOfAttempts && <div className="p-3 rounded-2xl text-[12.5px]" style={{ background: "var(--soft-red-bg)", color: "var(--soft-red-fg)" }}>{t("lesson_out_desc")}</div>}
            </>
          )}
        </div>
      </div>

      <div className="shrink-0 px-4 pt-3" style={{ background: "var(--surface)", borderTop: "1px solid var(--line)", paddingBottom: "calc(14px + var(--gu-safe-bottom, env(safe-area-inset-bottom, 0px)))" }}>
        <div className="max-w-md mx-auto">
          {step === "learn" && (st.done || st.outOfAttempts ? (
            <button onClick={() => (st.result ? setStep("result") : onClose())} className="w-full py-3.5 rounded-2xl text-[15px] font-bold text-white" style={{ background: BLUE }}>{st.result ? t("quiz_back_to_result") : t("quiz_done")}</button>
          ) : st.regenerating ? (
            <div className="w-full py-3.5 rounded-2xl text-[14px] font-semibold text-center flex items-center justify-center gap-2" style={{ background: "var(--surface-alt)" }}><Loader2 size={15} className="animate-spin" />{t("lesson_new_questions_wait")}</div>
          ) : (
            <>
              {!readDone && <div className="text-[11.5px] text-center opacity-60 mb-2">{t("lesson_read_to_unlock")}</div>}
              <button onClick={() => { setStep("quiz"); setQi(0); }} disabled={!readDone || !canTakeQuiz} className="w-full py-3.5 rounded-2xl text-[15px] font-bold text-white disabled:opacity-40" style={{ background: BLUE }}>
                {readDone ? <>{t("lesson_go_quiz", { n: quiz.length })} <ChevronRight size={16} className="inline -mt-0.5" /></> : <><Lock size={14} className="inline -mt-0.5 mr-1" />{t("lesson_go_quiz", { n: quiz.length })}</>}
              </button>
            </>
          ))}
          {step === "quiz" && (
            <div className="flex gap-2">
              <button onClick={() => (qi === 0 ? setStep("learn") : setQi(qi - 1))} className="px-4 py-3.5 rounded-2xl text-[14px] font-semibold" style={{ background: "var(--surface-alt)" }}>←</button>
              {qi < quiz.length - 1 ? (
                <button onClick={() => setQi(qi + 1)} disabled={!answered(q)} className="flex-1 py-3.5 rounded-2xl text-[15px] font-bold text-white disabled:opacity-40" style={{ background: BLUE }}>{t("quiz_next")} →</button>
              ) : (
                <button onClick={finish} disabled={submitting || !quiz.every(answered)} className="flex-1 py-3.5 rounded-2xl text-[15px] font-bold text-white disabled:opacity-40 flex items-center justify-center gap-2" style={{ background: GREEN_D }}>
                  {submitting && <Loader2 size={16} className="animate-spin" />}{submitting ? t("quiz_checking") : t("quiz_finish")}
                </button>
              )}
            </div>
          )}
          {step === "result" && (st.done || st.outOfAttempts ? (
            <button onClick={onClose} className="w-full py-3.5 rounded-2xl text-[15px] font-bold text-white" style={{ background: GREEN_D }}>{t("quiz_done")}</button>
          ) : (
            <button onClick={restudy} className="w-full py-3.5 rounded-2xl text-[15px] font-bold text-white" style={{ background: BLUE }}><BookOpen size={16} className="inline -mt-0.5 mr-1.5" />{t("lesson_restudy_btn")}</button>
          ))}
        </div>
      </div>
    </div>,
    document.body
  );
}

// Предупреждения о допуске к уроку (правило «3 незакрытых ДЗ подряд — нет допуска»).
function AdmissionBanner({ student, t, locale }) {
  const list = (student.admission || []).filter((a) => a.mode !== "off" && a.streak >= Math.max(1, a.limit - 1));
  if (list.length === 0) return null;
  return (
    <div className="space-y-2">
      {list.map((a) => {
        const date = a.lessonStart ? new Date(a.lessonStart).toLocaleDateString(locale, { weekday: "long", day: "numeric", month: "long" }) : "";
        const blocked = a.blocked;
        const atLimit = a.streak >= a.limit;
        const bg = blocked ? "var(--soft-red-bg)" : "var(--soft-yellow-bg)";
        const fg = blocked ? "var(--soft-red-fg)" : "var(--soft-yellow-fg)";
        return (
          <div key={a.groupId} className="p-3.5 rounded-2xl" style={{ background: bg, color: fg, border: blocked ? "2px solid currentColor" : "none" }}>
            <div className="text-[14px] font-extrabold flex items-start gap-1.5">
              <span className="shrink-0 mt-0.5">{blocked ? <Ban size={16} /> : a.overridden && atLimit ? <CheckCircle2 size={16} /> : <AlertTriangle size={16} />}</span>
              <span>{blocked ? t("adm_blocked_title", { date }) : a.overridden && atLimit ? t("adm_overridden", { date }) : atLimit ? t("adm_warn_mode", { n: a.streak }) : t("adm_warning", { n: a.streak })}</span>
            </div>
            <div className="text-[12px] mt-1 opacity-90">{a.groupName} · {blocked ? t("adm_blocked_desc", { n: a.streak }) : t("adm_how_to_close")}</div>
            <div className="mt-2 space-y-1">
              {a.items.slice(0, 5).map((it) => (
                <div key={it.materialId} className="text-[12px] px-2.5 py-1.5 rounded-lg" style={{ background: "var(--surface)", color: "var(--ink)" }}>
                  <b>{new Date(it.date + "T12:00:00").toLocaleDateString(locale, { day: "numeric", month: "short" })}</b> · {it.text ? (it.text.length > 60 ? it.text.slice(0, 58) + "…" : it.text) : t("homework")} · <span className="opacity-60">{it.submitted ? t("adm_item_not_closed") : t("adm_item_not_sent")}</span>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// Одна строка разбора по упражнению: «Упр. 2 — ⚠️ 7/10» и под ней ошибки именно этого упражнения.
function AiExerciseRow({ ex, t, defaultOpen, accent }) {
  const [open, setOpen] = useState(defaultOpen);
  const icon = { ok: <CheckCircle2 size={13} style={{ color: GREEN_D }} />, errors: <AlertTriangle size={13} style={{ color: BRICK }} />, not_done: <XCircle size={13} style={{ color: RED }} />, unreadable: <Search size={13} style={{ color: BLUE }} /> }[ex.status] || "•";
  const score = ex.total && ex.status !== "not_done" && ex.status !== "unreadable" ? `${ex.correct ?? "?"}/${ex.total}` : "";
  const label = ex.status === "ok" ? t("ex_ok") : ex.status === "not_done" ? t("ex_not_done") : ex.status === "unreadable" ? t("ex_unreadable") : "";
  return (
    <div className="text-[12px]">
      <div className="flex items-center gap-1.5 flex-wrap">
        <span className="shrink-0 flex">{icon}</span><b>{ex.name}</b>
        {score && <span className="font-semibold" style={{ color: ex.status === "ok" ? GREEN_D : BRICK }}>{score}</span>}
        {label && <span className="opacity-60">· {label}</span>}
        {ex.notes?.length > 0 && (
          <button onClick={() => setOpen((v) => !v)} className="text-[11.5px] font-semibold ml-auto" style={{ color: accent }}>
            {open ? t("ex_hide_errors") : t("ex_errors_btn", { n: ex.notes.length })}
          </button>
        )}
      </div>
      {open && ex.notes?.length > 0 && (
        <ol className="mt-1 mb-1 space-y-1 list-decimal pl-6">
          {ex.notes.map((n, i) => (
            <li key={i}>
              {n.where && <span className="opacity-60">{n.where}: </span>}
              <span style={{ color: BRICK }}>{n.problem}</span>{n.fix && <> → <b style={{ color: GREEN_D }}>{n.fix}</b></>}
              {n.topic && <span className="opacity-50"> [{n.topic}]</span>}
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

// Карточка одной сдачи ДЗ: статус, разбор нейросети, комментарий учителя.
// Статусы: reviewed — проверил учитель; auto_accepted — принято нейросетью; pending — ждёт учителя
// или нужно доработать (поле attention объясняет почему); aiStatus "checking" — нейросеть проверяет.
const HW_REDO_REASONS = ["not_readable", "wrong_subject", "irrelevant", "not_done", "partial", "teacher_redo", "duplicate", "duplicate_other"];
function HomeworkStatusCard({ h, isLatest, t, locale, onOpenLesson }) {
  const gradeColors = { 1: BRICK, 2: "#EA580C", 3: GOLD, 4: "#65A30D", 5: GREEN_D };
  const [showNotes, setShowNotes] = useState(isLatest);
  const isRedo = h.status === "pending" && HW_REDO_REASONS.includes(h.attention) && h.aiStatus !== "checking";
  let color = "#B45309", icon = <Clock size={13} />, label = t("homework_pending");
  if (h.status === "reviewed") { color = GREEN_D; icon = <CheckCircle2 size={13} />; label = t("homework_reviewed"); }
  else if (h.status === "auto_accepted") { color = GREEN_D; icon = <CheckCircle2 size={13} />; label = t("hw_accepted"); }
  else if (h.aiStatus === "checking") { color = BLUE; icon = <Loader2 size={13} className="animate-spin" />; label = t("ai_checking"); }
  else if (isRedo) { color = BRICK; icon = <AlertTriangle size={13} />; label = t("hw_needs_redo"); }
  else if (h.status === "pending" && h.attention === "unclear") { color = BLUE; icon = <UserCheck size={13} />; label = t("hw_teacher_will_check"); }
  const notes = h.aiReview?.notes || [];
  const exercises = h.aiReview?.exercises || [];
  return (
    <div className="mb-2 p-2.5 rounded-xl" style={{ background: "var(--surface)", opacity: isLatest ? 1 : 0.65, border: isRedo && isLatest ? `1px solid ${BRICK}` : "none" }}>
      {!isLatest && <div className="text-[10.5px] font-semibold opacity-60 mb-1">{t("hw_previous_attempt")}</div>}
      <div className="flex items-center gap-1.5 text-[11.5px] font-semibold" style={{ color }}>
        {icon}{label}
        {h.grade && (h.status === "reviewed" || h.status === "auto_accepted") && (
          <span className="text-[11px] font-bold px-1.5 py-0.5 rounded-md text-white" style={{ background: gradeColors[h.grade] || GREEN_D }}>{h.grade}</span>
        )}
        <span className="opacity-50 font-normal ml-auto">{new Date(h.submittedAt).toLocaleDateString(locale, { day: "2-digit", month: "short" })}</span>
      </div>
      {h.gradeLocked && <div className="text-[12px] mt-1.5 font-semibold" style={{ color: "var(--soft-purple-fg)" }}><Lock size={12} className="inline -mt-0.5 mr-1" />{t("hw_grade_locked")}</div>}
      {isRedo && (
        <div className="text-[12.5px] mt-1.5">
          {h.attention === "teacher_redo" ? <>{t("hw_redo_teacher_redo")} <b>{h.teacherComment}</b></> : t(`hw_redo_${h.attention}`)}
        </div>
      )}
      {h.status === "pending" && h.attention === "mostly_done" && <div className="text-[12px] mt-1.5 opacity-80">{t("hw_mostly_done_note")}</div>}
      {h.status === "pending" && h.attention === "unclear" && <div className="text-[12px] mt-1.5 opacity-80">{t("hw_teacher_will_check_sub")}</div>}
      {h.note && <div className="text-[12.5px] mt-1 opacity-80">{h.note}</div>}
      {h.files?.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-1.5">
          {h.files.map((f, i) => (
            <a key={i} href={f.url} target="_blank" rel="noreferrer" className="text-[11px] font-medium px-2 py-1 rounded-lg flex items-center gap-1" style={{ background: "var(--surface-alt)" }}>
              <Paperclip size={11} />{f.name.length > 16 ? f.name.slice(0, 14) + "…" : f.name}
            </a>
          ))}
        </div>
      )}
      {h.status === "reviewed" && h.teacherComment && (
        <div className="text-[12.5px] mt-1.5 p-2 rounded-lg flex items-start gap-1.5" style={{ background: "var(--soft-green-bg, #DCFCE7)" }}>
          <MessageCircle size={13} className="shrink-0 mt-0.5" />{h.teacherComment}
        </div>
      )}
      {h.aiStatus === "done" && h.aiReview && (h.aiReview.summary || notes.length > 0 || exercises.length > 0) && (
        <div className="mt-1.5 p-2.5 rounded-lg" style={{ background: "var(--soft-blue-bg, #DBEAFE)" }}>
          <div className="text-[11.5px] font-bold mb-1 flex items-center gap-1"><Bot size={13} />{t("ai_title")}</div>
          {h.aiReview.summary && <div className="text-[12.5px]">{h.aiReview.summary}</div>}
          {exercises.length > 0 && (
            <div className="mt-2 space-y-1.5">
              <div className="text-[11px] opacity-60">{t("hw_checked_exercises", { n: exercises.length })}</div>
              {exercises.map((ex, i) => <AiExerciseRow key={i} ex={ex} t={t} defaultOpen={isLatest && ex.status === "errors"} accent={BLUE} />)}
            </div>
          )}
          {exercises.length === 0 && notes.length > 0 && (showNotes ? (
            <ol className="mt-2 space-y-1.5 list-decimal pl-4">
              {notes.map((n, i) => (
                <li key={i} className="text-[12px]">
                  {n.where && <span className="opacity-60">{n.where}: </span>}
                  <span style={{ color: BRICK }}>{n.problem}</span>
                  {n.fix && <> → <b style={{ color: GREEN_D }}>{n.fix}</b></>}
                </li>
              ))}
            </ol>
          ) : (
            <button onClick={() => setShowNotes(true)} className="text-[11.5px] font-semibold mt-1" style={{ color: BLUE }}>{t("hw_show_notes", { n: notes.length })}</button>
          ))}
          <div className="text-[10.5px] opacity-50 mt-1.5">{t("ai_disclaimer")}</div>
        </div>
      )}
      {onOpenLesson && <LessonCta h={h} t={t} onOpen={() => onOpenLesson(h)} />}
    </div>
  );
}

// Подпись предмета у задания: цветная точка, предмет и группа — чтобы ученик, который ходит на
// несколько курсов, не сдал работу по математике в задание по китайскому.
function hwGroupOf(student, groupId) { return (student.groups || []).find((g) => g.id === groupId) || null; }
function CourseTag({ group, small }) {
  if (!group) return null;
  const [c1] = courseColor(group.course || group.name || "");
  return (
    <span className={`inline-flex items-center gap-1 font-bold rounded-full ${small ? "text-[10.5px] px-2 py-0.5" : "text-[11.5px] px-2.5 py-1"} max-w-full`} style={{ background: `${c1}14`, color: c1 }} data-course-tag>
      <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: c1 }} />
      <span className="truncate">{group.course || group.name}{group.course && group.name ? ` · ${group.name}` : ""}</span>
    </span>
  );
}

// Сдача ДЗ прямо под заданием: если уже отправлено — показываем статус и файлы;
// если ещё нет — маленькая форма (файлы + комментарий), разворачивается по кнопке.
function HomeworkSubmitBox({ material, student, onSubmitHomework, onOpenLesson, autoOpen, onAutoOpened, t, locale }) {
  const gradeColors = { 1: BRICK, 2: "#EA580C", 3: GOLD, 4: "#65A30D", 5: GREEN_D };
  const [expanded, setExpanded] = useState(false);
  const [files, setFiles] = useState([]);
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const photoInputRef = useRef(null);
  const docInputRef = useRef(null);
  const boxRef = useRef(null);
  // Кнопка «Сдать» на главной: раскрываем форму сдачи этого задания и плавно прокручиваем к ней.
  useEffect(() => {
    if (!autoOpen) return;
    setExpanded(true);
    setTimeout(() => { try { boxRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }); } catch {} }, 60);
    onAutoOpened && onAutoOpened();
  }, [autoOpen]);

  const mySubmissions = (student.homework || []).filter((h) => h.materialId === material.id);
  const aiOn = !!student.features?.aiHomework;
  // Если хотя бы одна попытка по этому заданию уже принята — задание сделано, красная кнопка «переделать» не нужна.
  const alreadyAccepted = mySubmissions.some((h) => h.status === "reviewed" || h.status === "auto_accepted");
  const latestNeedsRedo = !alreadyAccepted && mySubmissions.length > 0 && mySubmissions[0].status === "pending" && HW_REDO_REASONS.includes(mySubmissions[0].attention) && mySubmissions[0].aiStatus !== "checking";

  // Важно: на iPhone, если смешать типы "фото" и "документы" в ОДНОМ поле выбора файла
  // (accept="image/*,.pdf,..."), система иногда прячет вариант "Галерея" и показывает только
  // "Файлы". Поэтому — два отдельных, ясно подписанных поля вместо одного смешанного.
  const addFiles = (picked) => {
    setFiles((prev) => [...prev, ...Array.from(picked || [])].slice(0, 5));
  };
  const removeFile = (idx) => setFiles((prev) => prev.filter((_, i) => i !== idx));

  const handleSubmit = async () => {
    if (submitting) return;
    if (files.length === 0 && !note.trim()) return;
    if (material.self && files.length === 0) return;
    setSubmitting(true);
    // v38: работу без задания учителя сдают заново по тому же юниту — ключ работы сервер считает сам.
    const res = await onSubmitHomework(material.self
      ? { groupId: material.groupId, materialId: null, selfUnit: material.selfUnit || { topic: material.text }, note, fileList: files }
      : { groupId: material.groupId, materialId: material.id, note, fileList: files });
    setSubmitting(false);
    if (res.ok) {
      setExpanded(false);
      setFiles([]);
      setNote("");
      if (photoInputRef.current) photoInputRef.current.value = "";
      if (docInputRef.current) docInputRef.current.value = "";
    }
  };

  return (
    <div ref={boxRef} className="mt-2.5 pt-2.5" style={{ borderTop: "1px dashed var(--soft-yellow-border)" }}>
      {mySubmissions.map((h, i) => (
        <HomeworkStatusCard key={h.id} h={h} isLatest={i === 0} t={t} locale={locale} onOpenLesson={onOpenLesson} />
      ))}

      {material.archived ? (
        mySubmissions.length === 0 ? null : <div className="text-[11.5px] text-center py-1" style={{ color: "var(--ink-3)" }}>{t("hw_archived_note")}</div>
      ) : !expanded ? (
        <button onClick={() => setExpanded(true)} className="w-full text-[12.5px] font-semibold py-2 rounded-xl flex items-center justify-center gap-1.5" style={latestNeedsRedo ? { background: RED, color: "#fff" } : { background: "var(--surface)", color: BLUE }}>
          <Upload size={14} />{latestNeedsRedo ? t("hw_submit_fixed") : mySubmissions.length > 0 ? t("homework_submit_again") : t("homework_submit")}
        </button>
      ) : (
        <div className="space-y-2">
          {(() => {
            // Куда уходит работа: предмет, группа и учитель — видно прямо перед отправкой.
            const g = hwGroupOf(student, material.groupId);
            if (!g) return null;
            const [c1] = courseColor(g.course || g.name || "");
            return (
              <div className="text-[12px] px-2.5 py-2 rounded-lg font-semibold flex items-center gap-1.5" style={{ background: `${c1}12`, color: "var(--ink)", border: `1px solid ${c1}40` }} data-submit-to>
                <span className="w-2 h-2 rounded-full shrink-0" style={{ background: c1 }} />
                <span className="min-w-0">{t("hw_submit_to", { c: [g.course, g.name, g.teacherName ? t("hw_teacher_short", { n: g.teacherName }) : ""].filter(Boolean).join(" · ") })}</span>
              </div>
            );
          })()}
          {aiOn && <div className="text-[11.5px] p-2 rounded-lg" style={{ background: "var(--soft-blue-bg, #DBEAFE)" }}><Bot size={13} className="inline -mt-0.5 mr-1" />{t("ai_submit_hint")}</div>}
          <div className="grid grid-cols-2 gap-2">
            <label className="text-[12.5px] font-semibold py-2.5 rounded-xl flex items-center justify-center gap-1.5 cursor-pointer" style={{ background: "var(--surface)", border: "1px solid var(--line)" }}>
              <ImageIcon size={15} />{t("homework_pick_photo")}
              <input ref={photoInputRef} type="file" accept="image/*" multiple onChange={(e) => addFiles(e.target.files)} className="hidden" />
            </label>
            <label className="text-[12.5px] font-semibold py-2.5 rounded-xl flex items-center justify-center gap-1.5 cursor-pointer" style={{ background: "var(--surface)", border: "1px solid var(--line)" }}>
              <Paperclip size={15} />{t("homework_pick_file")}
              <input ref={docInputRef} type="file" accept=".pdf,.doc,.docx" multiple onChange={(e) => addFiles(e.target.files)} className="hidden" />
            </label>
          </div>
          {files.length > 0 && (
            <div className="space-y-1">
              {files.map((f, i) => (
                <div key={i} className="flex items-center gap-1.5 text-[11.5px] px-2.5 py-1.5 rounded-lg" style={{ background: "var(--surface-alt)" }}>
                  <Paperclip size={11} className="shrink-0" />
                  <span className="truncate flex-1">{f.name}</span>
                  <button onClick={() => removeFile(i)} className="shrink-0 opacity-60"><X size={13} /></button>
                </div>
              ))}
            </div>
          )}
          <textarea value={note} onChange={(e) => setNote(e.target.value)} placeholder={t("homework_note_placeholder")} rows={2} className="w-full text-[12.5px] px-3 py-2 rounded-xl outline-none" style={{ background: "var(--surface)", border: "1px solid var(--line)" }} />
          <div className="flex gap-2">
            <button onClick={handleSubmit} disabled={submitting || (files.length === 0 && !note.trim()) || (material.self && files.length === 0)} className="flex-1 text-[12.5px] font-semibold py-2 rounded-xl flex items-center justify-center gap-1.5 text-white disabled:opacity-50" style={{ background: RED }}>
              {submitting ? <Loader2 size={14} className="animate-spin" /> : <Upload size={14} />}{t("homework_send")}
            </button>
            <button onClick={() => { setExpanded(false); setFiles([]); setNote(""); }} className="px-3.5 py-2 rounded-xl text-[12.5px] font-medium" style={{ background: "var(--surface)" }}>{t("cancel")}</button>
          </div>
        </div>
      )}
    </div>
  );
}

// ------------------------------- Главная (дизайн «вариант 2») -------------------------------
// Красная фирменная шапка с балансом и монетами → белая карточка урока (заходит на шапку) →
// объявления → «Домашнее задание» (что сделать сейчас + все задания) → прогресс → сервис →
// мои группы → посещаемость и оценки. Вся прежняя логика сохранена, поменялся только вид и порядок.
const DAY_BY_INDEX = { 0: "Вс", 1: "Пн", 2: "Вт", 3: "Ср", 4: "Чт", 5: "Пт", 6: "Сб" };
function atTime(date, hhmm) {
  const [h, m] = String(hhmm || "00:00").split(":").map(Number);
  return new Date(date.getFullYear(), date.getMonth(), date.getDate(), h || 0, m || 0);
}
// Ближайшие уроки: все сегодняшние (если ещё не закончились) или самый близкий следующий.
function upcomingLessons(groups, now = new Date()) {
  const list = [];
  for (const g of groups || []) {
    for (let i = 0; i < 14; i++) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
      if (!(g.days || []).includes(DAY_BY_INDEX[d.getDay()])) continue;
      if (i === 0 && now >= atTime(d, g.end || g.start)) continue;
      list.push({ group: g, date: d, start: atTime(d, g.start), isToday: i === 0 });
      break;
    }
  }
  list.sort((a, b) => a.start - b.start);
  const today = list.filter((x) => x.isToday);
  return today.length ? today : list.slice(0, 1);
}
// Что ученику нужно сделать по ДЗ прямо сейчас (последние 3 недели): сдать, переделать, пройти мини-тест.
function computeHomeworkTasks(student) {
  const since = Date.now() - 21 * 24 * 3600 * 1000;
  const allMaterials = student.materials || [];
  const materials = [...allMaterials].filter((m) => !m.archived && new Date(m.date).getTime() >= since).sort((a, b) => new Date(b.date) - new Date(a.date));
  const subsOf = (mid) => (student.homework || []).filter((h) => h.materialId === mid).sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt));
  const isClosed = (h) => (h.closed !== undefined ? !!h.closed : (h.status === "reviewed" || h.status === "auto_accepted") && (!h.aiLesson || lessonState(h)?.done));
  const tasks = [];
  const seen = new Set();
  // 1) Мини-тесты, которые ещё не сданы (по любому ДЗ, даже старому) — это «закрыть ДЗ».
  for (const h of [...(student.homework || [])].sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt))) {
    if (seen.has(h.materialId)) continue;
    const st = lessonState(h);
    if (st && !st.done && !st.outOfAttempts) {
      seen.add(h.materialId);
      const m = allMaterials.find((x) => x.id === h.materialId) || { id: h.materialId, date: h.submittedAt, text: "" };
      tasks.push({ kind: "quiz", m, h });
    }
  }
  // 2) Свежие задания (3 недели): не сдано / переделать / проверяется / готовится повторение.
  for (const m of materials) {
    if (seen.has(m.id)) continue;
    const subs = subsOf(m.id);
    if (subs.some(isClosed)) continue;
    const latest = subs[0];
    if (!latest) tasks.push({ kind: "submit", m });
    else if (latest.aiStatus === "checking") tasks.push({ kind: "checking", m });
    else if (latest.aiLessonStatus === "generating" || latest.aiLessonStatus === "regenerating") tasks.push({ kind: "preparing", m, h: latest });
    else if (latest.status === "pending" && HW_REDO_REASONS.includes(latest.attention)) tasks.push({ kind: "redo", m });
  }
  const order = { quiz: 0, redo: 1, submit: 2, preparing: 3, checking: 4 };
  return tasks.sort((a, b) => order[a.kind] - order[b.kind]);
}
function homeBadgeCount(student) {
  if (!student) return 0;
  const tasks = computeHomeworkTasks(student).filter((x) => x.kind === "submit" || x.kind === "redo" || x.kind === "quiz").length;
  const blocked = (student.admission || []).filter((a) => a.blocked).length;
  const tests = (student.tests || []).filter((x) => x.canStart && ["new", "in_progress", "retake"].includes(x.status)).length;
  return tasks + blocked + tests;
}

function IconTile({ icon: Icon, bg, color, size = 38, iconSize = 19, radius = 13 }) {
  return (
    <div className="flex items-center justify-center shrink-0" style={{ width: size, height: size, borderRadius: radius, background: bg }}>
      <Icon size={iconSize} style={{ color }} strokeWidth={2.2} />
    </div>
  );
}
function SectionCard({ icon, iconBg, iconColor, title, right, children, id }) {
  return (
    <div id={id} className="rounded-[26px] p-4" style={{ background: "var(--surface)", boxShadow: "0 6px 20px rgba(26,26,23,0.07)" }}>
      <div className="flex items-center gap-2.5 mb-3">
        <IconTile icon={icon} bg={iconBg} color={iconColor} size={32} iconSize={17} radius={10} />
        <h3 className="text-[15px] font-extrabold flex-1 min-w-0">{title}</h3>
        {right}
      </div>
      {children}
    </div>
  );
}

// Строка-ссылка в минималистичных списках: иконка, заголовок, подпись, справа значок/стрелка.
function ListRow({ icon, tile, color, title, sub, right, onClick, last }) {
  return (
    <button onClick={() => { haptic("light"); onClick && onClick(); }} className="w-full flex items-center gap-3 py-3 text-left active:opacity-70 transition-opacity" style={{ borderBottom: last ? "none" : "1px solid var(--line)" }}>
      <IconTile icon={icon} bg={tile} color={color} size={38} iconSize={19} radius={12} />
      <div className="min-w-0 flex-1">
        <div className="text-[14.5px] font-bold leading-tight" style={{ color: "var(--ink)" }}>{title}</div>
        {sub && <div className="text-[11.5px] mt-0.5 truncate" style={{ color: "var(--ink-sub)" }}>{sub}</div>}
      </div>
      {right}
      <ChevronRight size={17} style={{ color: "var(--ink-3)" }} className="shrink-0" />
    </button>
  );
}
function Chip({ children, tone = "neutral" }) {
  const c = {
    neutral: ["var(--surface-alt)", "var(--ink-2)"], red: ["var(--soft-red-bg)", "var(--soft-red-fg)"], green: ["var(--soft-green-bg)", "var(--soft-green-fg)"],
    blue: ["var(--soft-blue-bg)", "var(--soft-blue-fg)"], purple: ["var(--soft-purple-bg)", "var(--soft-purple-fg)"], yellow: ["var(--soft-yellow-bg)", "var(--soft-yellow-fg)"],
  }[tone];
  return <span className="text-[11.5px] font-bold px-2.5 py-1 rounded-full shrink-0 inline-flex items-center gap-1" style={{ background: c[0], color: c[1] }}>{children}</span>;
}
function PlainCard({ children, className = "", style = {}, id }) {
  return <div id={id} className={`rounded-[24px] px-4 ${className}`} style={{ background: "var(--surface)", boxShadow: "0 4px 16px rgba(26,26,23,0.06)", ...style }}>{children}</div>;
}
function CardTitle({ children, right }) {
  return (
    <div className="flex items-center justify-between pt-4 pb-1">
      <h3 className="text-[12px] font-bold uppercase tracking-[0.06em]" style={{ color: "var(--ink-3)" }}>{children}</h3>
      {right}
    </div>
  );
}

// Квадратная плитка: иконка сверху, справа сверху — счётчик, внизу — название и короткая подпись.
function SquareTile({ icon, tile, color, title, sub, badge, onClick }) {
  return (
    <button onClick={() => { haptic("light"); onClick && onClick(); }} className="aspect-square rounded-[20px] p-3.5 flex flex-col justify-between text-left active:scale-[0.96] transition-transform" style={{ background: "var(--surface)", boxShadow: "0 4px 16px rgba(26,26,23,0.06)" }}>
      <div className="flex items-start justify-between w-full gap-1">
        <IconTile icon={icon} bg={tile} color={color} size={38} iconSize={19} radius={12} />
        {badge}
      </div>
      <div className="min-w-0 w-full">
        <div className="text-[13.5px] font-bold" style={{ color: "var(--ink)", lineHeight: 1.2 }}>{title}</div>
        {sub !== undefined && <div className="text-[11px] mt-1 truncate" style={{ color: "var(--ink-sub)" }}>{sub || "\u00A0"}</div>}
      </div>
    </button>
  );
}
function SectionLabel({ children, className = "" }) {
  return <div className={`text-[12px] font-bold uppercase tracking-[0.07em] px-1 mb-2.5 ${className}`} style={{ color: "var(--ink-3)" }}>{children}</div>;
}

// =============================== СЛОВА: САМОСТОЯТЕЛЬНОЕ ИЗУЧЕНИЕ ===============================
// Ученик сам выбирает учебник и юнит и учит слова: карточки, «выбери перевод», «напиши слово»,
// список слов. Интервальное повторение: каждое слово в «коробке» 0–5; верно — коробка +1 и слово
// вернётся позже (1, 2, 4, 8, 16 дней), ошибка — коробка 0 и слово нужно повторить сразу.
// Прогресс хранится на сервере (отдельная запись ученика), поэтому не теряется при смене телефона.
const VOC_DAYS = [0, 1, 2, 4, 8, 16];
const VOC_LEARNED = 3;
const VOC_ROUND = 15;
// Изучаемый язык (по предмету группы): голос для произношения и подписи «по-английски / по-немецки…».
const VOC_LANGS = {
  en: { tts: "en-GB", ru: "по-английски", en: "in English", uz: "inglizcha" },
  de: { tts: "de-DE", ru: "по-немецки", en: "in German", uz: "nemischa" },
  zh: { tts: "zh-CN", ru: "по-китайски", en: "in Chinese", uz: "xitoycha" },
  ko: { tts: "ko-KR", ru: "по-корейски", en: "in Korean", uz: "koreyscha" },
  fr: { tts: "fr-FR", ru: "по-французски", en: "in French", uz: "fransuzcha" },
  es: { tts: "es-ES", ru: "по-испански", en: "in Spanish", uz: "ispancha" },
  tr: { tts: "tr-TR", ru: "по-турецки", en: "in Turkish", uz: "turkcha" },
  ar: { tts: "ar-SA", ru: "по-арабски", en: "in Arabic", uz: "arabcha" },
  ru: { tts: "ru-RU", ru: "по-русски", en: "in Russian", uz: "ruscha" },
  uz: { tts: "uz-UZ", ru: "по-узбекски", en: "in Uzbek", uz: "o'zbekcha" },
};
const vocLangName = (lang, ui) => (VOC_LANGS[lang] || {})[ui] || (VOC_LANGS[lang] || {}).ru || "";
function vocNorm(s, lang) {
  let x = String(s || "").toLowerCase().replace(/[‘’ʼ`´]/g, "'");
  // немецкий: ß = ss, ä/ö/ü = ae/oe/ue (можно писать без немецкой клавиатуры)
  if (lang === "de") x = x.replace(/ß/g, "ss").replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue");
  x = x.replace(/[.,!?;:"«»„“”()…。，！？]/g, " ").replace(/[–—]/g, " ").replace(/\s+/g, " ").trim();
  if (!lang || lang === "en") x = x.replace(/^to /, "").replace(/^(a|an|the) /, "");
  if (lang === "zh") x = x.replace(/\s+/g, "");
  return x;
}
// Пиньинь без тонов: «nǐ hǎo», «ni3hao3», «nihao» — одно и то же; ü можно писать как v или u.
function vocPinyinKey(s) {
  return String(s || "").toLowerCase().replace(/[üǖǘǚǜ]/g, "u").replace(/v/g, "u").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z]/g, "");
}
function vocAccepts(w, given) {
  const g = vocNorm(given, w.lang);
  if (!g) return false;
  // китайский: можно написать иероглифами или пиньинем (тоны не обязательны)
  if (w.lang === "zh" && /[a-zA-Zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü]/.test(String(given))) {
    const pg = vocPinyinKey(given);
    return !!pg && String(w.tr || "").split(" · ")[0].split("/").some((p) => vocPinyinKey(p) === pg);
  }
  // английский: варианты через «/» — отдельные слова; другие языки: готовые варианты из файла (enAlts)
  const list = !w.lang || w.lang === "en"
    ? [...(w.enAlts || []), w.en].flatMap((x) => String(x || "").split("/"))
    : [...(w.enAlts || []), w.en];
  return list.some((x) => vocNorm(x, w.lang) === g);
}
// Размер шрифта под длину фразы: длинные немецкие фразы не должны вылезать за карточку.
const vocFont = (text, base) => { const n = String(text || "").length; return n > 90 ? Math.min(base, 16) : n > 55 ? Math.min(base, 19) : n > 30 ? Math.min(base, 23) : base; };
// ---- Произношение ----
// Голос телефона (speechSynthesis) есть не везде: на части Android его нет, на iPhone в беззвучном
// режиме он молчит. Поэтому сначала играем настоящий аудиофайл слова (сервер делает его один раз и
// хранит), если его ещё нет — голос Google, и только если и он не сработал — голос телефона.
const VocAudio = { el: null, urls: {}, pending: {}, seq: 0, unlocked: false };
const VOC_SILENT_WAV = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=";
// Чистим слово так же, как сервер. Английский: первый вариант до «/», без скобок и «sb/sth».
// Другие языки (немецкий…): читаем всю фразу — варианты через «/» по очереди, текст в скобках тоже.
function vocClean(text, lang = "en") {
  if (lang && lang !== "en") {
    return String(text || "").replace(/\s*\/\s*-?/g, ", ").replace(/[()]/g, "").replace(/…|\.\.\./g, " ").replace(/\s+/g, " ").replace(/\s+([,.!?])/g, "$1").trim().slice(0, 160);
  }
  return String(text || "").split("/")[0].replace(/\([^)]*\)/g, " ").replace(/\b(sb|sth|smb|smth)\b\.?/gi, " ").replace(/\s+/g, " ").trim().slice(0, 120);
}
const vocAudioKey = (lang, text, hint = "") => `${lang || "en"}|${vocClean(text, lang || "en").toLowerCase()}|${hint || ""}`;
// Подсказка чтения для озвучки: у китайских слов — пиньинь (过 guò и 过 guo звучат по-разному).
function vocHint(w) {
  return w && w.lang === "zh" ? String(w.tr || "").split(" · ")[0].replace(/\s+/g, " ").trim().slice(0, 60) : "";
}
function vocAudioEl() {
  if (!VocAudio.el) { try { const a = new Audio(); a.preload = "auto"; a.setAttribute("playsinline", ""); VocAudio.el = a; } catch { VocAudio.el = null; } }
  return VocAudio.el;
}
// iPhone разрешает звук только после нажатия пользователя: «будим» один и тот же плеер при первом нажатии.
function vocUnlockAudio() {
  if (VocAudio.unlocked) return;
  const a = vocAudioEl();
  if (!a) return;
  VocAudio.unlocked = true;
  try { a.muted = true; a.src = VOC_SILENT_WAV; const p = a.play(); if (p && p.then) p.then(() => { a.pause(); a.muted = false; }).catch(() => { a.muted = false; }); else a.muted = false; } catch { a.muted = false; }
}
function vocGoogleUrl(text, lang) {
  const tl = lang === "zh" ? "zh-CN" : lang || "en";
  return `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${encodeURIComponent(tl)}&q=${encodeURIComponent(text)}`;
}
function vocSynth(text, lang = "en") {
  try {
    const synth = window.speechSynthesis;
    if (!synth) return;
    synth.cancel();
    const code = (VOC_LANGS[lang] || VOC_LANGS.en).tts;
    const u = new SpeechSynthesisUtterance(text);
    u.lang = code; u.rate = 0.9;
    const pre = code.split("-")[0];
    const v = (synth.getVoices() || []).find((x) => new RegExp(`^${pre}(-|_|$)`, "i").test(x.lang));
    if (v) u.voice = v;
    synth.speak(u);
  } catch {}
}
function vocSpeak(text, lang = "en", hint = "") {
  const clean = vocClean(text, lang);
  if (!clean) return;
  try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch {}
  const a = vocAudioEl();
  if (!a) { vocSynth(clean, lang); return; }
  VocAudio.unlocked = true;
  const srcs = [VocAudio.urls[vocAudioKey(lang, clean, hint)], vocGoogleUrl(clean, lang)].filter(Boolean);
  const token = ++VocAudio.seq;
  let i = 0;
  const tryNext = () => {
    if (token !== VocAudio.seq) return;
    if (i >= srcs.length) { vocSynth(clean, lang); return; }
    const src = srcs[i++];
    let done = false;
    const fail = () => { if (done || token !== VocAudio.seq) return; done = true; clearTimeout(timer); tryNext(); };
    const timer = setTimeout(fail, 5000); // не загрузилось за 5 секунд — пробуем следующий способ
    a.onerror = fail;
    a.onplaying = () => { done = true; clearTimeout(timer); };
    try {
      a.muted = false;
      a.src = src;
      const p = a.play();
      if (p && p.catch) p.catch((e) => { if (e && e.name === "AbortError") return; fail(); });
    } catch { fail(); }
  };
  tryNext();
}
// Заранее просим у сервера аудиофайлы слов (по 12 за раз), чтобы при нажатии звук был сразу.
async function vocPrefetchAudio(api, studentId, words) {
  if (!api || !studentId || !words?.length) return;
  const byLang = {};
  words.forEach((w) => {
    const lang = w.lang || "en";
    const clean = vocClean(w.en, lang);
    const hint = vocHint(w);
    const key = vocAudioKey(lang, clean, hint);
    if (!clean || key in VocAudio.urls || VocAudio.pending[key]) return;
    VocAudio.pending[key] = true;
    (byLang[lang] = byLang[lang] || []).push({ text: clean, hint });
  });
  for (const [lang, list] of Object.entries(byLang)) {
    for (let k = 0; k < list.length; k += 12) {
      const chunk = list.slice(k, k + 12);
      try {
        const res = await api({ vocabStudy: { studentId, op: "audio", lang, items: chunk, texts: chunk.map((x) => x.text) } });
        const got = res?.vocab?.audio || {};
        chunk.forEach((x) => {
          const key = vocAudioKey(lang, x.text, x.hint);
          const url = got[`${x.text}|${x.hint}`] || got[x.text]; // новый сервер — «слово|пиньинь», старый — «слово»
          if (url) VocAudio.urls[key] = url;
          delete VocAudio.pending[key];
        });
      } catch {
        chunk.forEach((x) => { delete VocAudio.pending[vocAudioKey(lang, x.text, x.hint)]; });
      }
    }
  }
}
function vocShuffle(a) { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; }
function vocStatus(p, now) {
  if (!p) return "new";
  if (p.d && new Date(p.d).getTime() <= now) return "due";
  return (p.b || 0) >= VOC_LEARNED ? "learned" : "learning";
}
// Слова на раунд: сначала те, что пора повторить, потом новые, потом остальные (по дате повтора).
function vocPickRound(words, prog, n = Infinity) {
  const now = Date.now();
  const due = [], fresh = [], rest = [];
  words.forEach((w) => { const st = vocStatus(prog[w.id], now); (st === "due" ? due : st === "new" ? fresh : rest).push(w); });
  rest.sort((a, b) => new Date(prog[a.id]?.d || 0) - new Date(prog[b.id]?.d || 0));
  return [...vocShuffle(due), ...fresh, ...rest].slice(0, n);
}

function SpeakBtn({ text, lang, hint = "", size = 34, light, ghost }) {
  return (
    <button onClick={(e) => { e.stopPropagation(); haptic("light"); vocSpeak(text, lang, hint); }} aria-label="speak" className="rounded-full flex items-center justify-center shrink-0 active:scale-90 transition-transform"
      style={{ width: size, height: size, background: ghost ? "transparent" : light ? "rgba(255,255,255,0.2)" : "var(--soft-blue-bg)", color: light ? "#fff" : BLUE }}>
      <Volume2 size={Math.round(size * 0.5)} />
    </button>
  );
}
function VocBar({ value, total, color = GREEN_D, height = 6, soft = 0 }) {
  // value — выучено (яркая полоса), soft — ещё учу (бледная полоса следом).
  const pct = total ? Math.min(100, Math.round((value / total) * 100)) : 0;
  const pctSoft = total ? Math.min(100 - pct, Math.round((soft / total) * 100)) : 0;
  return (
    <div className="w-full rounded-full overflow-hidden flex" style={{ height, background: "var(--surface-alt)" }}>
      <div className="h-full transition-all duration-500" style={{ width: `${pct}%`, background: color }} />
      {pctSoft > 0 && <div className="h-full transition-all duration-500" style={{ width: `${pctSoft}%`, background: color, opacity: 0.3 }} />}
    </div>
  );
}

// Один раунд тренировки. mode: "cards" | "choice" | "type".
function VocabSession({ words, pool, mode, prog, onGrade, onExit, onAgain, t, ui = "ru" }) {
  const [queue, setQueue] = useState(() => words.map((w, i) => ({ w, k: i, dir: mode === "choice" ? (i % 2 ? "ru" : "en") : "en" })));
  const [pos, setPos] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [picked, setPicked] = useState(null);
  const [typed, setTyped] = useState("");
  const [checked, setChecked] = useState(null); // null | true | false
  const [stats, setStats] = useState({ ok: 0, bad: 0, firstOk: 0, newLearned: 0 });
  const [firstTry, setFirstTry] = useState({}); // { [wordId]: true/false } — результат первой попытки
  const inputRef = useRef(null);
  const cur = queue[pos];
  const done = pos >= queue.length;
  const uniqueTotal = words.length;
  const passed = Object.keys(firstTry).length;

  const options = useMemo(() => {
    if (!cur || mode !== "choice") return [];
    const field = cur.dir === "en" ? "ru" : "en";
    const others = vocShuffle((pool.length >= 4 ? pool : [...pool, ...words]).filter((x) => x.id !== cur.w.id && x[field] !== cur.w[field])).slice(0, 3);
    // В повторении слова из разных юнитов могут иметь одинаковый id — ключ делаем вместе с юнитом.
    return vocShuffle([cur.w, ...others]).map((x, i) => ({ id: x.id, key: `${x.testId || ""}:${x.id}:${i}`, text: x[field] }));
  }, [pos, queue]);

  useEffect(() => { if (mode === "type" && inputRef.current && !done) inputRef.current.focus(); }, [pos, done]);

  const answer = (ok) => {
    const w = cur.w;
    const first = !(w.id in firstTry);
    if (first) setFirstTry((f) => ({ ...f, [w.id]: ok }));
    const wasLearned = (prog[w.id]?.b || 0) >= VOC_LEARNED;
    const nb = onGrade(w, ok, first);
    setStats((s) => ({ ok: s.ok + (ok ? 1 : 0), bad: s.bad + (ok ? 0 : 1), firstOk: s.firstOk + (ok && first ? 1 : 0), newLearned: s.newLearned + (!wasLearned && nb >= VOC_LEARNED ? 1 : 0) }));
    haptic(ok ? "success" : "error");
    // Ошибка — слово вернётся через 3 карточки (или в конец), пока ученик не ответит верно.
    if (!ok) setQueue((q) => { const nq = [...q]; nq.splice(Math.min(pos + 4, nq.length), 0, { ...cur, k: cur.k + 1000 + pos }); return nq; });
  };
  const next = () => { setPos((p) => p + 1); setFlipped(false); setPicked(null); setTyped(""); setChecked(null); };

  if (done) {
    const firstOk = Object.values(firstTry).filter(Boolean).length;
    const pct = uniqueTotal ? Math.round((firstOk / uniqueTotal) * 100) : 0;
    return (
      <div className="anim-fade">
        <PlainCard className="py-6 text-center">
          <div className="text-[34px] leading-none">{pct >= 90 ? "🏆" : pct >= 60 ? "👏" : "💪"}</div>
          <div className="text-[20px] font-extrabold mt-2.5">{t("voc_done_title")}</div>
          <div className="text-[13.5px] mt-1" style={{ color: "var(--ink-sub)" }}>{t("voc_done_first", { c: firstOk, n: uniqueTotal })}</div>
          <div className="mt-4 px-6"><VocBar value={firstOk} total={uniqueTotal} height={8} color={pct >= 60 ? GREEN_D : "#EA580C"} /></div>
          {stats.newLearned > 0 && <div className="mt-3"><Chip tone="green">⭐ {t("voc_done_learned", { n: stats.newLearned })}</Chip></div>}
          <div className="text-[12px] mt-3 px-4" style={{ color: "var(--ink-3)" }}>{t("voc_done_hint")}</div>
        </PlainCard>
        <div className="grid grid-cols-2 gap-2.5 mt-3">
          <button onClick={() => { haptic("light"); onExit(); }} className="py-3.5 rounded-[18px] text-[14px] font-bold" style={{ background: "var(--surface)", color: "var(--ink)", boxShadow: "0 4px 16px rgba(26,26,23,0.06)" }}>{t("voc_back_unit")}</button>
          <button onClick={() => { haptic("light"); onAgain(); }} className="py-3.5 rounded-[18px] text-[14px] font-bold text-white" style={{ background: RED }}>{t("voc_again")}</button>
        </div>
      </div>
    );
  }

  const w = cur.w;
  // «Напиши слово»: длинную фразу или предложение печатать неудобно — такие показываем карточкой.
  const m = mode === "type" && w.only === "ru" ? "cards" : mode;
  const top = (
    <div className="flex items-center gap-3 mb-3">
      <button onClick={() => { haptic("light"); onExit(); }} className="w-9 h-9 rounded-full flex items-center justify-center shrink-0" style={{ background: "var(--surface)", boxShadow: "0 2px 8px rgba(26,26,23,0.08)" }} aria-label="close"><X size={17} /></button>
      <div className="flex-1"><VocBar value={passed} total={uniqueTotal} color={BLUE} height={8} /></div>
      <div className="text-[12.5px] font-bold shrink-0" style={{ color: "var(--ink-sub)" }}>{Math.min(passed + (w.id in firstTry ? 0 : 1), uniqueTotal)}/{uniqueTotal}</div>
    </div>
  );
  const repeatTag = cur.k >= 1000 ? <div className="text-center mb-2"><Chip tone="yellow">{t("voc_repeat_word")}</Chip></div> : null;

  if (m === "cards") {
    return (
      <div className="anim-fade">
        {top}{repeatTag}
        <div role="button" tabIndex={0} onClick={() => { haptic("light"); setFlipped((f) => !f); }} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setFlipped((f) => !f); } }} className="w-full rounded-[28px] px-5 py-8 text-center flex flex-col items-center justify-center active:scale-[0.99] transition-transform cursor-pointer select-none"
          style={{ minHeight: "min(52vh, 440px)", background: "var(--surface)", color: "var(--ink)", boxShadow: "0 8px 26px rgba(26,26,23,0.09)" }}>
          <div className="font-extrabold leading-tight break-words" style={{ fontSize: vocFont(w.en, 32) }}>{w.en}</div>
          {w.tr && <div className="text-[15px] mt-1.5" style={{ color: "var(--ink-3)" }}>{w.tr}</div>}
          <div className="mt-4"><SpeakBtn lang={w.lang} text={w.en} hint={vocHint(w)} size={40} /></div>
          {flipped ? (
            <div className="mt-6 pt-5 w-full anim-fade" style={{ borderTop: `1px solid ${LINE}` }}>
              <div className="font-bold leading-snug" style={{ color: GREEN_D, fontSize: vocFont(w.ru, 22) }}>{w.ru}</div>
            </div>
          ) : (
            <div className="mt-7 text-[12.5px]" style={{ color: "var(--ink-3)" }}>{t("voc_tap_flip")}</div>
          )}
        </div>
        <div className="grid grid-cols-2 gap-2.5 mt-3">
          <button onClick={() => { answer(false); next(); }} className="py-4 rounded-[18px] text-[15px] font-bold active:scale-[0.98] transition-transform" style={{ background: "var(--surface)", color: "var(--soft-red-fg)", boxShadow: "0 3px 12px rgba(26,26,23,0.06)" }}>{t("voc_dont_know")}</button>
          <button onClick={() => { answer(true); next(); }} className="py-4 rounded-[18px] text-[15px] font-bold text-white active:scale-[0.98] transition-transform" style={{ background: GREEN_D }}>{t("voc_know")}</button>
        </div>
      </div>
    );
  }

  if (mode === "choice") {
    const correctText = cur.dir === "en" ? w.ru : w.en;
    const choose = (o) => {
      if (picked) return;
      const ok = o.id === w.id;
      setPicked(o.id); answer(ok);
      setTimeout(next, ok ? 750 : 1700);
    };
    return (
      <div className="anim-fade">
        {top}{repeatTag}
        <PlainCard className="py-6 text-center">
          <div className="text-[11.5px] font-bold uppercase tracking-[0.06em]" style={{ color: "var(--ink-3)" }}>{cur.dir === "en" ? t("voc_choose_ru") : t("voc_choose_en", { l: vocLangName(w.lang, ui) })}</div>
          <div className="font-extrabold mt-2 leading-tight break-words" style={{ fontSize: vocFont(cur.dir === "en" ? w.en : w.ru, 26) }}>{cur.dir === "en" ? w.en : w.ru}</div>
          {cur.dir === "en" && w.tr && <div className="text-[15px] mt-1" style={{ color: "var(--ink-sub)" }}>{w.tr}</div>}
          {cur.dir === "en" && <div className="mt-3 flex justify-center"><SpeakBtn lang={w.lang} text={w.en} hint={vocHint(w)} /></div>}
        </PlainCard>
        <div className="space-y-2 mt-3">
          {options.map((o) => {
            const isRight = o.id === w.id;
            const st = !picked ? "idle" : isRight ? "right" : picked === o.id ? "wrong" : "dim";
            return (
              <button key={o.key} onClick={() => choose(o)} className="w-full px-4 py-3.5 rounded-[18px] text-left text-[15px] font-semibold flex items-center gap-2 transition-all active:scale-[0.98]"
                style={{ background: st === "right" ? "var(--soft-green-bg)" : st === "wrong" ? "var(--soft-red-bg)" : "var(--surface)", color: st === "right" ? "var(--soft-green-fg)" : st === "wrong" ? "var(--soft-red-fg)" : "var(--ink)", opacity: st === "dim" ? 0.5 : 1, boxShadow: "0 3px 12px rgba(26,26,23,0.06)", border: `1.5px solid ${st === "right" ? GREEN_D : st === "wrong" ? RED : "transparent"}` }}>
                <span className="flex-1 break-words">{o.text}</span>
                {st === "right" && <CheckCircle2 size={18} />}
                {st === "wrong" && <XCircle size={18} />}
              </button>
            );
          })}
        </div>
        {picked && picked !== w.id && <div className="text-center text-[12.5px] mt-3" style={{ color: "var(--ink-sub)" }}>{t("voc_right_is")} <b style={{ color: GREEN_D }}>{correctText}</b></div>}
      </div>
    );
  }

  // mode === "type": показываем перевод — ученик пишет слово на изучаемом языке.
  const check = () => {
    if (checked !== null) { next(); return; }
    if (!typed.trim()) return;
    const ok = vocAccepts(w, typed);
    setChecked(ok); answer(ok);
    if (ok) { vocSpeak(w.en, w.lang, vocHint(w)); setTimeout(next, 900); }
  };
  return (
    <div className="anim-fade">
      {top}{repeatTag}
      <PlainCard className="py-6 text-center">
        <div className="text-[11.5px] font-bold uppercase tracking-[0.06em]" style={{ color: "var(--ink-3)" }}>{t("voc_type_prompt", { l: vocLangName(w.lang, ui) })}</div>
        <div className="font-extrabold mt-2 leading-tight break-words" style={{ fontSize: vocFont(w.ru, 24) }}>{w.ru}</div>
        <div className="text-[12px] mt-1.5" style={{ color: "var(--ink-3)" }}>{w.lang === "zh" ? t("voc_zh_hint", { n: String(w.en || "").replace(/\s+/g, "").length }) : t("voc_first_letter", { l: String(w.en || "?").trim()[0] || "?", n: String(w.en || "").split("/")[0].trim().length })}</div>
      </PlainCard>
      <input ref={inputRef} value={typed} onChange={(e) => { if (checked === null) setTyped(e.target.value); }} onKeyDown={(e) => { if (e.key === "Enter") check(); }}
        autoCapitalize="none" autoCorrect="off" spellCheck={false} placeholder={w.lang === "zh" ? t("voc_type_ph_zh") : t("voc_type_ph", { l: vocLangName(w.lang, ui) })}
        className="w-full mt-3 px-4 py-4 rounded-[18px] text-[18px] font-semibold text-center outline-none"
        style={{ background: checked === true ? "var(--soft-green-bg)" : checked === false ? "var(--soft-red-bg)" : "var(--surface)", color: "var(--ink)", border: `1.5px solid ${checked === true ? GREEN_D : checked === false ? RED : LINE}` }} />
      {checked === false && (
        <div className="mt-3 p-3.5 rounded-[18px] flex items-center gap-3" style={{ background: "var(--surface)" }}>
          <div className="flex-1 min-w-0">
            <div className="text-[11.5px]" style={{ color: "var(--ink-3)" }}>{t("voc_right_is")}</div>
            <div className="font-extrabold break-words" style={{ color: GREEN_D, fontSize: vocFont(w.en, 19) }}>{w.en} <span className="text-[13px] font-medium" style={{ color: "var(--ink-sub)" }}>{w.tr}</span></div>
          </div>
          <SpeakBtn lang={w.lang} text={w.en} hint={vocHint(w)} />
        </div>
      )}
      {checked === null ? (
        <div className="grid grid-cols-2 gap-2.5 mt-3">
          <button onClick={() => { setChecked(false); answer(false); }} className="py-3.5 rounded-[18px] text-[14px] font-bold" style={{ background: "var(--surface)", color: "var(--ink-sub)" }}>{t("voc_show_answer")}</button>
          <button onClick={check} disabled={!typed.trim()} className="py-3.5 rounded-[18px] text-[14px] font-bold text-white" style={{ background: RED, opacity: !typed.trim() ? 0.5 : 1 }}>{t("voc_check")}</button>
        </div>
      ) : (
        <button onClick={next} className="w-full mt-3 py-3.5 rounded-[18px] text-[14px] font-bold text-white" style={{ background: "var(--ink)" }}>{t("voc_next")}</button>
      )}
    </div>
  );
}

function VocabScreen({ student, t, api, lang: ui = "ru" }) {
  const [lib, setLib] = useState(null);
  const [err, setErr] = useState("");
  const [book, setBook] = useState(null);
  const [unit, setUnit] = useState(null); // { testId, title, bookTitle, words, progress }
  const [prog, setProg] = useState({}); // прогресс открытого юнита / повторения: { [testId]: { [wordId]: p } }
  const [session, setSession] = useState(null); // { mode, words, pool, key }
  const [listOpen, setListOpen] = useState(false);
  const [loadingUnit, setLoadingUnit] = useState(null);
  // Ученик сам решает, что учить: все слова сразу, по 20/10 или только выбранные слова.
  const [pick, setPick] = useState(() => new Set());
  const [selecting, setSelecting] = useState(false);
  const [wordQ, setWordQ] = useState(""); // поиск слова в списке
  const listRef = useRef(null);
  const openSelect = () => { haptic("light"); setSelecting(true); setListOpen(true); setTimeout(() => { try { listRef.current && listRef.current.scrollIntoView({ behavior: "smooth", block: "start" }); } catch {} }, 60); };
  const [roundSize, setRoundSizeState] = useState(() => { try { return localStorage.getItem("gu_voc_round") || "all"; } catch { return "all"; } });
  const setRoundSize = (v) => { setRoundSizeState(v); try { localStorage.setItem("gu_voc_round", v); } catch {} };
  const pendingRef = useRef({}); // ещё не сохранённые изменения
  const timerRef = useRef(null);

  const loadLib = async () => {
    setErr("");
    const res = await api({ vocabStudy: { studentId: student.id, op: "library" } });
    if (res?.error) { setErr(res.error); return; }
    const v = res?.vocab || { books: [], totals: { due: 0, learned: 0 } };
    setLib(v);
    setBook((b) => b && v.books.some((x) => x.book === b) ? b : (v.books[0]?.book || null));
  };
  useEffect(() => { loadLib(); }, [student.id]);

  const flush = async () => {
    const changes = pendingRef.current;
    if (!Object.keys(changes).length) return;
    pendingRef.current = {};
    const res = await api({ vocabStudy: { studentId: student.id, op: "save", progress: changes } });
    if (res?.error) { // не получилось — вернём в очередь, сохраним в следующий раз
      Object.entries(changes).forEach(([tid, ws]) => { pendingRef.current[tid] = { ...ws, ...(pendingRef.current[tid] || {}) }; });
    }
  };
  useEffect(() => () => { clearTimeout(timerRef.current); flush(); }, []);
  const scheduleFlush = () => { clearTimeout(timerRef.current); timerRef.current = setTimeout(flush, 2500); };

  const grade = (w, ok, first) => {
    const tid = w.testId || unit?.testId;
    const p = (prog[tid] || {})[w.id] || { b: 0, n: 0, w: 0 };
    // Повторная попытка в том же раунде (после ошибки) коробку не поднимает — слово просто закрепляется.
    // Коробка растёт, только если слово новое или его как раз пора повторять — так «выучено»
    // означает, что слово вспомнилось через несколько дней, а не три раза подряд за вечер.
    const st = vocStatus((prog[tid] || {})[w.id], Date.now());
    const b = ok ? (first && (st === "new" || st === "due") ? Math.min(5, (p.b || 0) + 1) : Math.max(1, p.b || 0)) : 0;
    const d = new Date(Date.now() + VOC_DAYS[b] * 86400000 - (b === 0 ? 0 : 3600000)).toISOString();
    const np = { b, d, n: (p.n || 0) + 1, w: (p.w || 0) + (ok ? 0 : 1) };
    setProg((all) => ({ ...all, [tid]: { ...(all[tid] || {}), [w.id]: np } }));
    pendingRef.current[tid] = { ...(pendingRef.current[tid] || {}), [w.id]: np };
    scheduleFlush();
    return b;
  };

  const openUnit = async (u) => {
    haptic("light"); setLoadingUnit(u.testId); setErr("");
    const res = await api({ vocabStudy: { studentId: student.id, op: "unit", testId: u.testId } });
    setLoadingUnit(null);
    if (res?.error) { setErr(res.error); return; }
    setUnit(res.vocab); setProg((p) => ({ ...p, [res.vocab.testId]: { ...(res.vocab.progress || {}), ...(p[res.vocab.testId] || {}) } })); setListOpen(false);
    setPick(new Set()); setSelecting(false); setWordQ("");
    vocPrefetchAudio(api, student.id, res.vocab.words || []);
    try { window.scrollTo({ top: 0 }); } catch {}
  };
  const startReview = async () => {
    haptic("light"); setLoadingUnit("review"); setErr("");
    const res = await api({ vocabStudy: { studentId: student.id, op: "review" } });
    setLoadingUnit(null);
    if (res?.error) { setErr(res.error); return; }
    const v = res.vocab;
    if (!v.words?.length) { setErr(t("voc_nothing_due")); return; }
    setProg((p) => { const n = { ...p }; Object.entries(v.progress || {}).forEach(([tid, ws]) => { n[tid] = { ...ws, ...(p[tid] || {}) }; }); return n; });
    vocUnlockAudio();
    setSession({ mode: "choice", words: vocShuffle(v.words), pool: v.words, key: Date.now(), review: true });
    vocPrefetchAudio(api, student.id, v.words);
  };
  const roundWords = (sel) => {
    const up = prog[unit.testId] || {};
    if (sel && sel.length) { const set = new Set(sel); return unit.words.filter((w) => set.has(w.id)); }
    const n = roundSize === "all" ? Infinity : Number(roundSize) || Infinity;
    return vocPickRound(unit.words, up, n);
  };
  const startMode = (mode) => {
    haptic("light");
    vocUnlockAudio();
    const sel = pick.size ? [...pick] : null;
    const words = roundWords(sel);
    if (!words.length) return;
    setSession({ mode, words: sel ? vocShuffle(words) : words, pool: unit.words, key: Date.now(), sel });
    setSelecting(false);
    vocPrefetchAudio(api, student.id, words);
    try { window.scrollTo({ top: 0 }); } catch {}
  };
  const closeSession = async () => {
    const wasReview = session?.review;
    setSession(null);
    await flush();
    if (wasReview || !unit) loadLib();
  };
  const backToLibrary = async () => { haptic("light"); setUnit(null); await flush(); loadLib(); };

  // ---- Тренировка идёт ----
  if (session) {
    const flatProg = session.review ? Object.assign({}, ...Object.values(prog)) : (prog[unit?.testId] || {});
    // Тренировка — на весь экран, как тест: без шапки и нижнего меню, ничего не отвлекает.
    return createPortal(
      <div className={`${document.querySelector(".theme-dark") ? "theme-dark" : "theme-light"} fixed inset-0 z-[120] overflow-y-auto`} style={{ background: "var(--paper)", color: "var(--ink)" }}>
        <div className="max-w-md mx-auto px-4" style={{ paddingTop: "calc(14px + var(--gu-safe-top, env(safe-area-inset-top, 0px)))", paddingBottom: "calc(24px + var(--gu-safe-bottom, env(safe-area-inset-bottom, 0px)))" }}>
          <VocabSession key={session.key} words={session.words} pool={session.pool} mode={session.mode} prog={flatProg} onGrade={grade} t={t} ui={ui}
            onExit={closeSession}
            onAgain={() => setSession((s) => ({ ...s, key: Date.now(), words: s.review ? vocShuffle(s.pool) : s.sel ? vocShuffle(roundWords(s.sel)) : roundWords(null) }))} />
        </div>
      </div>,
      document.body
    );
  }

  // ---- Открыт юнит ----
  if (unit) {
    const up = prog[unit.testId] || {};
    const now = Date.now();
    const counts = { new: 0, learning: 0, learned: 0, due: 0 };
    unit.words.forEach((w) => { counts[vocStatus(up[w.id], now)]++; });
    const learnedTotal = unit.words.filter((w) => (up[w.id]?.b || 0) >= VOC_LEARNED).length;
    const modes = [
      { mode: "cards", icon: Layers, bg: "var(--soft-blue-bg)", color: BLUE, title: t("voc_mode_cards") },
      { mode: "choice", icon: ListChecks, bg: "var(--soft-purple-bg)", color: PURPLE, title: t("voc_mode_choice") },
      { mode: "type", icon: Keyboard, bg: "var(--soft-green-bg)", color: GREEN_D, title: t("voc_mode_type") },
    ];
    const dot = { new: "var(--line)", learning: "#EA580C", learned: GREEN_D, due: RED };
    const unitTitle = String(unit.title || "").replace(/\s*·\s*(Слова|Words|So'zlar)\s*$/i, "") || unit.title;
    const ql = selecting ? wordQ.trim().toLowerCase() : "";
    const shown = ql ? unit.words.filter((w) => String(w.en).toLowerCase().includes(ql) || String(w.ru).toLowerCase().includes(ql)) : unit.words;
    const filters = [
      ["all", t("voc_sel_all"), unit.words],
      ["new", t("voc_sel_new"), unit.words.filter((w) => vocStatus(up[w.id], now) === "new")],
      ["due", t("voc_sel_due"), unit.words.filter((w) => vocStatus(up[w.id], now) === "due")],
      ["hard", t("voc_sel_hard"), unit.words.filter((w) => (up[w.id]?.w || 0) > 0)],
      ["learning", t("voc_sel_learning"), unit.words.filter((w) => vocStatus(up[w.id], now) === "learning")],
    ].filter(([k, , list]) => k === "all" || list.length > 0);
    const sizes = [["all", t("voc_all_n", { n: unit.words.length })], ["20", "20"], ["10", "10"]].filter(([k]) => k === "all" || Number(k) < unit.words.length);
    return (
      <div className="anim-fade">
        <button onClick={backToLibrary} className="flex items-center gap-0.5 text-[13px] font-bold mb-2 -ml-1" style={{ color: "var(--ink-sub)" }}><ChevronLeft size={16} />{t("voc_all_units")}</button>

        {/* Заголовок и прогресс — одной строкой цифр, без лишних плашек */}
        <div className="px-1">
          <div className="text-[12px] font-semibold truncate" style={{ color: "var(--ink-3)" }}>{unit.bookTitle}</div>
          <div className="flex items-center gap-2">
            <div className="text-[24px] font-extrabold leading-tight flex-1 min-w-0 break-words">{unitTitle}</div>
            {counts.due > 0 && <Chip tone="red"><RotateCcw size={11} />{t("voc_due_n", { n: counts.due })}</Chip>}
          </div>
          <div className="mt-3"><VocBar value={learnedTotal} soft={counts.learning + counts.due} total={unit.words.length} height={6} /></div>
          <div className="text-[12px] mt-1.5" style={{ color: "var(--ink-sub)" }}>{t("voc_unit_line", { l: learnedTotal, s: counts.learning + counts.due, m: unit.words.length })}</div>
        </div>

        {/* Три способа — плитками в один ряд */}
        <div className="grid grid-cols-3 gap-2 mt-5">
          {modes.map((m) => (
            <button key={m.mode} onClick={() => startMode(m.mode)} className="rounded-[20px] pt-4 pb-3.5 px-1.5 flex flex-col items-center gap-2 active:scale-[0.97] transition-transform" style={{ background: "var(--surface)", boxShadow: "0 4px 16px rgba(26,26,23,0.06)" }}>
              <IconTile icon={m.icon} bg={m.bg} color={m.color} size={42} iconSize={20} radius={14} />
              <span className="text-[12.5px] font-bold leading-tight text-center" style={{ color: "var(--ink)" }}>{m.title}</span>
            </button>
          ))}
        </div>

        {/* Сколько слов за раз (или сколько выбрано) */}
        {pick.size === 0 ? (
          <div className="flex items-center justify-between gap-2 mt-3 pl-1">
            <span className="text-[12.5px]" style={{ color: "var(--ink-sub)" }}>{t("voc_round")}</span>
            <div className="flex p-1 rounded-full" style={{ background: "var(--surface-alt)" }}>
              {sizes.map(([k, label]) => {
                const active = roundSize === k || (k === "all" && roundSize !== "all" && Number(roundSize) >= unit.words.length);
                return (
                  <button key={k} onClick={() => { haptic("light"); setRoundSize(k); }} className="px-3 py-1.5 rounded-full text-[12.5px] font-bold transition-colors"
                    style={{ background: active ? "var(--surface)" : "transparent", color: active ? "var(--ink)" : "var(--ink-sub)", boxShadow: active ? "0 1px 4px rgba(26,26,23,0.1)" : "none" }}>{label}</button>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-2 mt-3 px-3.5 py-2.5 rounded-[16px]" style={{ background: "var(--soft-blue-bg)", color: BLUE }}>
            <CheckCircle2 size={16} className="shrink-0" />
            <div className="text-[13px] font-bold flex-1">{t("voc_will_sel", { n: pick.size })}</div>
            <button onClick={() => { haptic("light"); setPick(new Set()); }} className="text-[12px] font-bold shrink-0">{t("voc_sel_clear")}</button>
          </div>
        )}

        {/* Список слов — свёрнут, раскрывается по нажатию; там же выбор слов */}
        <div ref={listRef} className="mt-5 rounded-[22px] overflow-hidden" style={{ background: "var(--surface)", boxShadow: "0 4px 16px rgba(26,26,23,0.06)", scrollMarginTop: 12 }}>
          <div className="flex items-center gap-2 pl-4 pr-3 py-3">
            <button onClick={() => { haptic("light"); if (listOpen) { setSelecting(false); setWordQ(""); } setListOpen((v) => !v); }} className="flex-1 min-w-0 flex items-center gap-1.5 text-left">
              <span className="text-[14.5px] font-bold truncate" style={{ color: "var(--ink)" }}>{t("voc_word_list", { n: unit.words.length })}</span>
              <ChevronDownIcon size={16} className="shrink-0 transition-transform" style={{ color: "var(--ink-3)", transform: listOpen ? "rotate(180deg)" : "none" }} />
            </button>
            <button onClick={() => { if (selecting) { haptic("light"); setSelecting(false); setWordQ(""); } else openSelect(); }} className="text-[12.5px] font-bold px-3 py-1.5 rounded-full shrink-0" style={{ background: selecting ? BLUE : "var(--soft-blue-bg)", color: selecting ? "#fff" : BLUE }}>
              {selecting ? t("voc_select_done") : t("voc_choose_short")}
            </button>
          </div>
          {listOpen && selecting && (
            <div className="px-4 pb-2">
              <div className="flex gap-1.5 overflow-x-auto -mx-4 px-4 pb-1" style={{ scrollbarWidth: "none" }}>
                {filters.map(([k, label, list]) => (
                  <button key={k} onClick={() => { haptic("light"); setPick(new Set(list.map((w) => w.id))); }} className="shrink-0 px-3 py-1.5 rounded-full text-[12px] font-bold whitespace-nowrap" style={{ background: "var(--surface-alt)", color: "var(--ink)" }}>{label} · {list.length}</button>
                ))}
              </div>
              {unit.words.length > 12 && (
                <div className="mt-2 flex items-center gap-2 px-3 py-2 rounded-[14px]" style={{ background: "var(--surface-alt)" }}>
                  <Search size={15} style={{ color: "var(--ink-3)" }} />
                  <input value={wordQ} onChange={(e) => setWordQ(e.target.value)} placeholder={t("voc_search_ph")} className="flex-1 bg-transparent outline-none text-[14px] min-w-0" style={{ color: "var(--ink)" }} />
                  {wordQ && <button onClick={() => setWordQ("")} aria-label="clear"><X size={15} style={{ color: "var(--ink-3)" }} /></button>}
                </div>
              )}
            </div>
          )}
          {listOpen && (
            <div className="px-4 pb-1">
              {!shown.length && <div className="text-[13px] py-4 text-center" style={{ color: "var(--ink-3)" }}>{t("voc_search_none")}</div>}
              {shown.map((w) => {
                const st = vocStatus(up[w.id], now);
                const on = pick.has(w.id);
                const toggle = () => { haptic("light"); setPick((p) => { const n = new Set(p); if (n.has(w.id)) n.delete(w.id); else n.add(w.id); return n; }); };
                return (
                  <div key={w.id} onClick={selecting ? toggle : undefined} className={`flex items-center gap-3 py-2.5 ${selecting ? "cursor-pointer" : ""}`} style={{ borderTop: `1px solid ${LINE}` }}>
                    {selecting ? (
                      <span className="w-[22px] h-[22px] rounded-full shrink-0 flex items-center justify-center" style={{ background: on ? BLUE : "transparent", border: on ? "none" : `2px solid ${LINE}`, color: "#fff" }}>{on && <Check size={13} />}</span>
                    ) : (
                      <span className="w-2 h-2 rounded-full shrink-0" style={{ background: dot[st] }} />
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="text-[14.5px] font-bold break-words leading-snug">{w.en} {w.tr && <span className="text-[12px] font-medium" style={{ color: "var(--ink-3)" }}>{w.tr}</span>}</div>
                      <div className="text-[13px] break-words" style={{ color: "var(--ink-sub)" }}>{w.ru}</div>
                    </div>
                    <SpeakBtn lang={w.lang} text={w.en} hint={vocHint(w)} size={32} ghost />
                  </div>
                );
              })}
            </div>
          )}
        </div>
        {selecting && pick.size > 0 && (
          <div className="sticky z-20 mt-3" style={{ bottom: 96 }}>
            <div className="rounded-[20px] p-2 flex items-center gap-2" style={{ background: "var(--ink)", color: "var(--surface)", boxShadow: "0 10px 28px rgba(26,26,23,0.25)" }}>
              <div className="text-[13px] font-bold flex-1 pl-2 leading-tight">{t("voc_learn_sel", { n: pick.size })}</div>
              {modes.map((m) => (
                <button key={m.mode} onClick={() => startMode(m.mode)} aria-label={m.title} title={m.title} className="w-11 h-11 rounded-[14px] flex items-center justify-center shrink-0 active:scale-95 transition-transform" style={{ background: m.bg, color: m.color }}><m.icon size={20} /></button>
              ))}
            </div>
          </div>
        )}
        {err && <div className="text-[12.5px] mt-3 text-center" style={{ color: RED }}>{err}</div>}
      </div>
    );
  }

  // ---- Список учебников и юнитов ----
  if (!lib) {
    return err ? <PlainCard><EmptyState text={err} /></PlainCard> : <div className="flex justify-center py-16"><Loader2 size={24} className="animate-spin" style={{ color: RED }} /></div>;
  }
  if (!lib.books.length) return <PlainCard><EmptyState text={t("voc_empty")} emoji="📚" /></PlainCard>;
  const cur = lib.books.find((b) => b.book === book) || lib.books[0];
  const due = lib.totals?.due || 0;
  const multiCourse = (lib.courses || []).length > 1;
  const bookLabel = (b) => {
    const title = String(b.bookTitle).replace(/^New Headway\s*/i, "") || b.bookTitle;
    const level = b.level && !String(title).toUpperCase().includes(String(b.level).toUpperCase()) ? ` ${b.level}` : "";
    return `${multiCourse ? `${String(b.course || "").replace(/\s*язык\s*$/i, "")} · ` : ""}${title}${level}`;
  };
  return (
    <div className="anim-fade">
      {/* Итог и повторение — одна строка */}
      <div className="flex items-center gap-3 rounded-[22px] pl-4 pr-2 py-2" style={{ background: "var(--surface)", boxShadow: "0 4px 16px rgba(26,26,23,0.06)" }}>
        <div className="min-w-0 flex-1 py-1.5">
          <div className="text-[22px] font-extrabold leading-none">{lib.totals?.learned || 0}</div>
          <div className="text-[12px] mt-1" style={{ color: "var(--ink-sub)" }}>{t("voc_learned_words")}</div>
        </div>
        {due > 0 ? (
          <button onClick={startReview} disabled={loadingUnit === "review"} className="px-4 py-3 rounded-[16px] text-[13.5px] font-bold text-white flex items-center gap-2 active:scale-[0.97] transition-transform shrink-0" style={{ background: PURPLE }}>
            {loadingUnit === "review" ? <Loader2 size={15} className="animate-spin" /> : <RotateCcw size={15} />}
            {t("voc_review_btn", { n: due })}
          </button>
        ) : (
          <div className="text-[12px] pr-2 text-right" style={{ color: "var(--ink-3)" }}>{t("voc_review_none")}</div>
        )}
      </div>

      {/* Учебник: переключатель, если их несколько; иначе — просто название */}
      {lib.books.length > 1 ? (
        <div className="flex gap-1.5 overflow-x-auto mt-4 -mx-4 px-4 pb-1" style={{ scrollbarWidth: "none" }}>
          {lib.books.map((b) => {
            const active = cur.book === b.book;
            return (
              <button key={b.book} onClick={() => { haptic("light"); setBook(b.book); }} className="shrink-0 px-3.5 py-2 rounded-full text-[12.5px] font-bold whitespace-nowrap flex items-center gap-1"
                style={{ background: active ? "var(--ink)" : "var(--surface)", color: active ? "var(--surface)" : "var(--ink-2)" }}>
                {bookLabel(b)}{b.recommended && <span style={{ color: active ? "#FACC15" : "#CA8A04" }}>★</span>}
              </button>
            );
          })}
        </div>
      ) : (
        <div className="text-[12px] font-semibold mt-4 px-1" style={{ color: "var(--ink-3)" }}>{cur.bookTitle}{cur.recommended ? ` · ${t("voc_my_level")}` : ""}</div>
      )}
      {err && <div className="text-[12.5px] mt-3 text-center" style={{ color: RED }}>{err}</div>}

      {/* Юниты — одним списком: название, тонкая полоса, справа «пора повторить» и счёт */}
      <div className="mt-3 rounded-[22px] overflow-hidden" style={{ background: "var(--surface)", boxShadow: "0 4px 16px rgba(26,26,23,0.06)" }}>
        {cur.units.map((u, i) => {
          const allDone = u.total > 0 && u.learned >= u.total;
          const title = String(u.title || "").replace(/\s*·\s*(Слова|Words|So'zlar)\s*$/i, "") || `Unit ${u.unit}`;
          return (
            <button key={u.testId} onClick={() => openUnit(u)} className="w-full flex items-center gap-3 px-4 py-3 text-left active:opacity-60 transition-opacity" style={{ borderTop: i ? `1px solid ${LINE}` : "none" }}>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <span className="text-[15px] font-bold truncate" style={{ color: "var(--ink)" }}>{title}</span>
                  {allDone && <Check size={15} className="shrink-0" style={{ color: GREEN_D }} />}
                </div>
                <div className="mt-2"><VocBar value={u.learned} soft={Math.max(0, u.seen - u.learned)} total={u.total} height={4} /></div>
              </div>
              <div className="shrink-0 flex flex-col items-end gap-1 min-w-[52px]">
                {loadingUnit === u.testId ? <Loader2 size={15} className="animate-spin" style={{ color: PURPLE }} />
                  : u.due > 0 ? <span className="text-[11px] font-bold px-2 py-0.5 rounded-full inline-flex items-center gap-1" style={{ background: "var(--soft-red-bg)", color: "var(--soft-red-fg)" }}><RotateCcw size={10} />{u.due}</span>
                  : u.seen === 0 ? <span className="text-[11px] font-bold" style={{ color: BLUE }}>{t("voc_new_chip")}</span>
                  : <span className="h-[18px]" />}
                <span className="text-[11.5px] tabular-nums" style={{ color: "var(--ink-3)" }}>{u.learned}/{u.total}</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// =============================== ТЕСТЫ ПО ЮНИТАМ ===============================
// Учитель открывает тест группе → ученик проходит его по упражнениям (у каждого — объяснение, что
// делать) → сервер проверяет и считает баллы → отдельный экран результата. Проходной — 80%.
// Не сдал — повторяет материал (правила + свои ошибки) и пересдаёт; всего 3 попытки.
// Меньше 50% — пересдача откроется после повторного занятия с учителем.
async function miniAppRequest(initData, phone, password, extra, timeoutMs = 20000) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  let curLang = "ru";
  try { curLang = localStorage.getItem("gu_lang") || "ru"; } catch {}
  try {
    const res = await fetch(EDGE_FUNCTION_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: ANON_KEY, Authorization: `Bearer ${ANON_KEY}` },
      body: JSON.stringify({ initData, phone, password, ...extra }),
      signal: controller.signal,
    });
    return await res.json();
  } catch (e) {
    if (e.name === "AbortError") return { error: translate(curLang, "server_timeout") };
    return { error: translate(curLang, "server_unreachable", { msg: String(e?.message || e) }) };
  } finally {
    clearTimeout(timeout);
  }
}

const TEST_TONE = { new: "blue", in_progress: "purple", retake: "yellow", needs_teacher: "red", checking: "blue", passed: "green", failed_final: "red" };
function testGradeFromPct(pct) { return pct >= 90 ? 5 : pct >= 80 ? 4 : pct >= 60 ? 3 : 2; }
function fmtClock(sec) {
  const s = Math.max(0, Math.round(sec || 0));
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = s % 60;
  return h ? `${h}:${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}` : `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
}
function fmtMinutes(sec, t) {
  const m = Math.max(1, Math.round((sec || 0) / 60));
  return t("test_minutes", { n: m });
}
function sectionItems(section) {
  return Array.isArray(section.parts) ? section.parts.flatMap((p) => p.items || []) : section.items || [];
}
// Изучаемый язык теста — по названию предмета (как на сервере): подсказки «пиши по-немецки», клавиатура.
function testLangOf(course) {
  const s = String(course || "").toLowerCase();
  if (/немец|german|deutsch|nemis/.test(s)) return "de";
  if (/кита|chinese|xitoy|mandarin/.test(s)) return "zh";
  if (/коре|korean|koreys/.test(s)) return "ko";
  if (/француз|french|fransuz/.test(s)) return "fr";
  if (/испан|spanish|ispan/.test(s)) return "es";
  if (/турец|turkish|turk/.test(s)) return "tr";
  if (/араб|arabic|arab/.test(s)) return "ar";
  return "en";
}
// Сколько слов в тексте. В китайском пробелов нет — каждый иероглиф считаем за слово.
function countWords(text) {
  const s = String(text || "");
  const cjk = (s.match(/[\u3400-\u9fff\uf900-\ufaff]/g) || []).length;
  const rest = s.replace(/[\u3400-\u9fff\uf900-\ufaff]/g, " ").split(/\s+/).filter((w) => /[0-9A-Za-z\u00C0-\u024F\u0400-\u04FF]/.test(w)).length;
  return cjk + rest;
}
// Пункт с несколькими пропусками («Vom hoh___ Turm … toll___ Blick»): ответы пропусков хранятся через « … ».
const GAP_JOIN = " … ";
const splitGaps = (v, n) => { const a = String(v || "").split("…").map((x) => x.trim()); while (a.length < n) a.push(""); return a.slice(0, n); };
const joinGaps = (arr) => (arr.every((x) => !String(x || "").trim()) ? "" : arr.map((x) => String(x || "").replace(/…/g, "").trim()).join(GAP_JOIN));
// Слова для «Составь предложение»: какие уже использованы в ответе (без учёта регистра, повторы считаем).
const chipTokens = (s) => (String(s || "").toLowerCase().match(/[0-9a-z\u00C0-\u024F\u0400-\u04FF'’-]+|[?!.,;:]/g) || []);
function usedChips(chips, value, cjk) {
  const used = new Set();
  const order = chips.map((c, i) => [String(c), i]).sort((a, b) => b[0].length - a[0].length);
  if (cjk) {
    let rest = String(value || "");
    for (const [c, i] of order) {
      const k = rest.indexOf(c);
      if (c && k >= 0) { used.add(i); rest = rest.slice(0, k) + "\u0000".repeat(c.length) + rest.slice(k + c.length); }
    }
    return used;
  }
  const toks = chipTokens(value);
  const taken = toks.map(() => false);
  for (const [c, i] of order) {
    const ct = chipTokens(c);
    if (!ct.length) continue;
    for (let k = 0; k + ct.length <= toks.length; k++) {
      let ok = true;
      for (let j = 0; j < ct.length; j++) if (taken[k + j] || toks[k + j] !== ct[j]) { ok = false; break; }
      if (ok) { for (let j = 0; j < ct.length; j++) taken[k + j] = true; used.add(i); break; }
    }
  }
  return used;
}
function appendChip(value, chip, cjk) {
  const v = String(value || "");
  if (cjk) return v + chip;
  if (/^[?!.,;:]+$/.test(chip)) return v.replace(/\s+$/, "") + chip;
  if (!v.trim()) return chip.charAt(0).toUpperCase() + chip.slice(1);
  return v.replace(/\s+$/, "") + " " + chip;
}
function removeLastChip(value, chips, cjk) {
  const v = String(value || "").replace(/\s+$/, "");
  if (!v) return "";
  const lower = v.toLowerCase();
  const hit = chips.map(String).filter((c) => c && lower.endsWith(c.toLowerCase())).sort((a, b) => b.length - a.length)[0];
  if (hit) return v.slice(0, v.length - hit.length).replace(/\s+$/, "");
  if (cjk) return v.slice(0, -1);
  return v.replace(/\s*\S+$/, "");
}
function WordChips({ chips, value, cjk, disabled, onChange, t }) {
  const used = usedChips(chips, value, cjk);
  return (
    <div className="mt-2">
      <div className="flex flex-wrap gap-1.5">
        {chips.map((c, i) => {
          const on = used.has(i);
          return (
            <button key={i} disabled={disabled || on} onClick={() => { haptic("light"); onChange(appendChip(value, c, cjk)); }}
              className="px-2.5 py-1.5 rounded-lg text-[14.5px] font-semibold active:scale-95 transition-transform"
              style={{ background: on || disabled ? "var(--surface-alt)" : "var(--soft-blue-bg)", color: on || disabled ? "var(--ink-3)" : "var(--soft-blue-fg)", textDecoration: on && !disabled ? "line-through" : "none", border: "1px solid var(--line)" }}>
              {c}
            </button>
          );
        })}
      </div>
      {!disabled && (
        <div className="flex items-center gap-3 mt-1.5 text-[12px] font-bold" style={{ color: "var(--ink-3)" }}>
          <span className="flex-1 font-medium">{t("test_chips_hint")}</span>
          {String(value || "").trim() && <button onClick={() => { haptic("light"); onChange(removeLastChip(value, chips, cjk)); }} style={{ color: BLUE }}>⌫ {t("test_chips_undo")}</button>}
          {String(value || "").trim() && <button onClick={() => { haptic("light"); onChange(""); }} style={{ color: RED }}>{t("test_chips_clear")}</button>}
        </div>
      )}
    </div>
  );
}
function isAnswered(section, item, answers) {
  if (item.example) return true;
  const v = answers?.[section.id]?.[item.id];
  if (section.type === "choice") return v !== undefined && v !== null;
  return String(v ?? "").trim() !== "";
}
function countUnanswered(test, answers) {
  let n = 0;
  for (const s of test.sections || []) {
    if (s.type === "writing") { if (countWords(answers?.[s.id]?.text) < 3) n++; continue; }
    for (const it of sectionItems(s)) if (!isAnswered(s, it, answers)) n++;
  }
  return n;
}
function sectionDone(section, answers) {
  if (section.type === "writing") return countWords(answers?.[section.id]?.text) >= 3;
  return sectionItems(section).every((it) => isAnswered(section, it, answers));
}
const testHelp = (obj, lang) => (obj ? obj[lang] || obj.ru || "" : "");

// ---------- Поля ввода ----------
function GapInput({ value, onChange, onFocus, disabled, width = 120, focused, lang }) {
  return (
    <input
      lang={lang}
      value={value || ""}
      onChange={(e) => onChange(e.target.value)}
      onFocus={onFocus}
      disabled={disabled}
      autoCapitalize="none"
      autoCorrect="off"
      autoComplete="off"
      spellCheck={false}
      className="inline-block align-baseline mx-0.5 px-2 py-1 rounded-lg outline-none font-semibold text-center"
      style={{ width, background: disabled ? "var(--surface-alt)" : "var(--soft-blue-bg)", color: disabled ? "var(--ink-2)" : "var(--ink)", border: `1.5px solid ${focused ? BLUE : "transparent"}`, fontSize: 16 }}
    />
  );
}
function OptionPill({ text, selected, onClick, disabled }) {
  return (
    <button onClick={onClick} disabled={disabled} className="px-3 py-2 rounded-xl text-[14px] font-semibold transition-colors active:scale-95"
      style={{ background: selected ? BLUE : "var(--surface-soft)", color: selected ? "#fff" : "var(--ink)", border: `1.5px solid ${selected ? BLUE : "var(--line)"}`, opacity: disabled && !selected ? 0.5 : 1 }}>
      {text}
    </button>
  );
}

// Одно упражнение. answersS — ответы этого упражнения { itemId: value }, setItem(itemId, value).
function TestSection({ section, answersS, setItem, lang, t, focus, setFocus, tlang = "en", wide }) {
  const s = section;
  const cjk = tlang === "zh";
  // «по-немецки», «по-китайски» — в подсказках полей ввода
  const ln = vocLangName(tlang, lang);
  const usedValues = new Set(Object.values(answersS || {}).map((v) => String(v || "").trim().toLowerCase()).filter(Boolean));
  (s.bankUsed || []).forEach((w) => usedValues.add(String(w).toLowerCase()));
  const items = sectionItems(s);
  const fillFromBank = (word) => {
    haptic("light");
    const target = focus && focus.sid === s.id && items.find((it) => it.id === focus.iid && !it.example)
      ? focus.iid
      : (items.find((it) => !it.example && !String(answersS?.[it.id] ?? "").trim()) || {}).id;
    // «must (x3)» в рамке — вставляем только само слово
    if (target) setItem(target, String(word).replace(/\s*\(x\d+\)\s*$/i, ""));
  };
  // Поле растёт под длину ответа (длинные фразы из рамки не обрезаются).
  const autoW = (it, base) => {
    const v = String((it.example ? it.answer : answersS?.[it.id]) || "");
    return Math.min(300, Math.max(base, Math.round(v.length * 8.6) + 26));
  };
  const gapProps = (it) => ({
    lang: tlang,
    value: it.example ? it.answer : answersS?.[it.id],
    disabled: !!it.example,
    focused: focus && focus.sid === s.id && focus.iid === it.id,
    onFocus: () => setFocus({ sid: s.id, iid: it.id }),
    onChange: (v) => setItem(it.id, v),
  });

  return (
    <div className="space-y-3">
      {s.image && (
        <div className="rounded-[18px] p-2" style={{ background: "#fff", boxShadow: "0 2px 10px rgba(26,26,23,0.05)" }}>
          <img src={s.image} alt="" className="w-full rounded-xl object-contain" style={{ maxHeight: 340 }} />
        </div>
      )}
      {s.reading && (
        <div className="rounded-[18px] p-3.5 text-[14.5px] leading-relaxed whitespace-pre-line" style={{ background: "var(--soft-yellow-bg-2)", border: "1px solid var(--soft-yellow-border)", color: "var(--ink)" }}>{s.reading}</div>
      )}
      {Array.isArray(s.bank) && s.bank.length > 0 && (
        <div className="rounded-[18px] p-3" style={{ background: "var(--surface)", border: "1px dashed var(--line)" }}>
          <div className="text-[11px] font-bold uppercase tracking-[0.06em] mb-2" style={{ color: "var(--ink-3)" }}>{t("test_bank")}</div>
          <div className="flex flex-wrap gap-1.5">
            {s.bank.map((w, i) => {
              const used = !s.bankReusable && usedValues.has(String(w).toLowerCase());
              return (
                <button key={i} onClick={() => fillFromBank(w)} className="px-2.5 py-1.5 rounded-lg text-[13.5px] font-semibold active:scale-95 transition-transform"
                  style={{ background: used ? "var(--surface-alt)" : "var(--soft-blue-bg)", color: used ? "var(--ink-3)" : "var(--soft-blue-fg)", textDecoration: used ? "line-through" : "none" }}>
                  {w}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {s.type === "picture" && (
        <div className={`grid ${wide ? "grid-cols-3" : "grid-cols-2"} gap-2.5`}>
          {items.map((it) => (
            <div key={it.id} className="rounded-[18px] p-2.5" style={{ background: "var(--surface)", boxShadow: "0 2px 10px rgba(26,26,23,0.05)" }}>
              <img src={it.image} alt="" className="w-full aspect-square object-contain rounded-xl" style={{ background: "#fff" }} />
              <div className="flex items-center gap-1.5 mt-2">
                <span className="text-[12px] font-bold w-5 shrink-0" style={{ color: "var(--ink-3)" }}>{it.n}</span>
                <GapInput {...gapProps(it)} width="100%" />
              </div>
            </div>
          ))}
        </div>
      )}

      {s.type === "gap" && (
        <div className="space-y-2">
          {items.map((it) => {
            const parts = String(it.text || "").split("___");
            const nGaps = parts.length - 1;
            const multi = nGaps > 1;
            const vals = multi ? splitGaps(it.example ? it.answer : answersS?.[it.id], nGaps) : null;
            return (
              <div key={it.id} className="rounded-[16px] px-3.5 py-3 text-[15px] leading-[2.1]" style={{ background: "var(--surface)" }}>
                <span className="text-[12px] font-bold mr-1.5" style={{ color: "var(--ink-3)" }}>{it.n}</span>
                {parts.map((p, i) => (
                  <React.Fragment key={i}>{p}{i < parts.length - 1 && (multi ? (
                    <GapInput {...gapProps(it)} value={vals[i]} width={Math.min(300, Math.max(70, Math.round(String(vals[i] || "").length * 8.6) + 26))}
                      onChange={(v) => { const a = [...vals]; a[i] = v; setItem(it.id, joinGaps(a)); }} />
                  ) : <GapInput {...gapProps(it)} width={autoW(it, 96)} />)}</React.Fragment>
                ))}
              </div>
            );
          })}
        </div>
      )}

      {s.type === "gap_text" && (
        <div className="rounded-[18px] p-4 text-[15px] leading-[2.3] whitespace-pre-line" style={{ background: "var(--surface)" }}>
          {String(s.passage || "").split(/\{(\d+)\}/).map((chunk, i) => {
            if (i % 2 === 0) return <React.Fragment key={i}>{chunk}</React.Fragment>;
            const it = items.find((x) => String(x.n) === chunk);
            if (!it) return null;
            return (
              <span key={i} className="whitespace-nowrap">
                <sup className="text-[10px] font-bold" style={{ color: "var(--ink-3)" }}>{it.n}</sup>
                <GapInput {...gapProps(it)} width={autoW(it, 104)} />
              </span>
            );
          })}
        </div>
      )}

      {s.type === "choice" && (Array.isArray(s.parts) ? s.parts : [{ items: s.items }]).map((part, pi) => (
        <div key={pi} className="space-y-2">
          {Array.isArray(part.passage) && (
            <div className="rounded-[18px] p-3.5 text-[14.5px] leading-relaxed space-y-1" style={{ background: "var(--soft-yellow-bg-2)", border: "1px solid var(--soft-yellow-border)" }}>
              {part.passage.map((line, li) => <div key={li}>{line}</div>)}
            </div>
          )}
          {(part.items || []).map((it) => {
            const val = it.example ? it.options.indexOf(it.answer) : answersS?.[it.id];
            const textParts = it.text ? String(it.text).split("___") : null;
            return (
              <div key={it.id} data-item={it.id} className="rounded-[16px] px-3.5 py-3" style={{ background: "var(--surface)" }}>
                {it.image && <img src={it.image} alt="" className="w-28 h-20 object-contain rounded-lg mb-2" style={{ background: "#fff" }} />}
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[12px] font-bold w-5 shrink-0" style={{ color: "var(--ink-3)" }}>{it.n}</span>
                  {textParts && (
                    <span className="text-[15px] mr-1">
                      {textParts.map((p, i) => {
                        const picked = val !== undefined && val !== null && val >= 0 ? String(it.options[val] ?? "") : null;
                        const pieces = picked && textParts.length > 2 && picked.includes("…") ? picked.split("…") : null;
                        return <React.Fragment key={i}>{p}{i < textParts.length - 1 && <b style={{ color: picked !== null ? BLUE : "var(--ink-3)" }}>{picked !== null ? (pieces ? (pieces[i] ?? "").trim() : picked) : "___"}</b>}</React.Fragment>;
                      })}
                    </span>
                  )}
                  <div className="flex flex-wrap gap-1.5">
                    {it.options.map((opt, oi) => (
                      <OptionPill key={oi} text={opt} selected={val === oi} disabled={!!it.example} onClick={() => { haptic("light"); setItem(it.id, oi); }} />
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ))}

      {s.type === "match" && (
        <>
          <div className="rounded-[18px] p-3.5 space-y-1.5" style={{ background: "var(--soft-yellow-bg-2)", border: "1px solid var(--soft-yellow-border)" }}>
            {(s.options || []).map((o) => (
              <div key={o.key} className="flex gap-2 text-[14px]"><b className="w-4 shrink-0" style={{ color: "#B45309" }}>{o.key}</b><span>{o.text}</span></div>
            ))}
          </div>
          {items.map((it) => {
            const val = it.example ? it.answer : answersS?.[it.id];
            const takenByOthers = new Set(items.filter((x) => x.id !== it.id).map((x) => (x.example ? x.answer : answersS?.[x.id])).filter(Boolean));
            const opt = (s.options || []).find((o) => o.key === val);
            return (
              <div key={it.id} data-item={it.id} className="rounded-[16px] px-3.5 py-3" style={{ background: "var(--surface)" }}>
                <div className="text-[15px] font-semibold"><span className="text-[12px] font-bold mr-1.5" style={{ color: "var(--ink-3)" }}>{it.n}</span>{it.text}</div>
                <div className="text-[12.5px] mt-0.5 min-h-[18px]" style={{ color: opt ? BLUE : "var(--ink-3)" }}>{opt ? `→ ${opt.text}` : t("test_pick_letter")}</div>
                <div className="grid gap-1 mt-2" style={{ gridTemplateColumns: `repeat(${Math.min(9, (s.options || []).length)}, minmax(0, 1fr))` }}>
                  {(s.options || []).map((o) => (
                    <button key={o.key} disabled={!!it.example} onClick={() => { haptic("light"); setItem(it.id, val === o.key ? "" : o.key); }}
                      className="h-9 rounded-xl text-[14px] font-bold active:scale-95 transition-transform"
                      style={{ background: val === o.key ? BLUE : "var(--surface-soft)", color: val === o.key ? "#fff" : takenByOthers.has(o.key) ? "var(--ink-3)" : "var(--ink)", border: `1.5px solid ${val === o.key ? BLUE : "var(--line)"}` }}>
                      {o.key}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </>
      )}

      {s.type === "vocab" && (
        <div className="space-y-2">
          {items.map((it, idx) => (
            <div key={it.id} className="rounded-[16px] px-3.5 py-3" style={{ background: "var(--surface)" }}>
              <div className="flex items-baseline gap-2 flex-wrap">
                <span className="text-[12px] font-bold w-6 shrink-0" style={{ color: "var(--ink-3)" }}>{it.n}</span>
                <span className="text-[16px] font-bold">{it.prompt}</span>
                {it.hint && <span className="text-[12px]" style={{ color: "var(--ink-sub)" }}>{it.hint}</span>}
              </div>
              <input
                data-vocab-idx={idx}
                value={answersS?.[it.id] || ""}
                onChange={(e) => setItem(it.id, e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); const next = document.querySelector(`[data-vocab-idx="${idx + 1}"]`); if (next) next.focus(); else e.currentTarget.blur(); } }}
                lang={s.dir === "ru" ? "ru" : tlang}
                enterKeyHint="next"
                autoCapitalize="none" autoCorrect="off" autoComplete="off" spellCheck={false}
                placeholder={s.dir === "ru" ? t("vocab_ph_ru") : tlang === "en" ? t("vocab_ph_en") : t("voc_type_ph", { l: ln })}
                className="mt-2 w-full px-3 py-2.5 rounded-xl outline-none font-semibold"
                style={{ background: "var(--soft-blue-bg)", color: "var(--ink)", border: "1.5px solid transparent", fontSize: 16 }}
              />
            </div>
          ))}
        </div>
      )}

      {s.type === "write" && (
        <div className="space-y-2">
          {items.map((it) => {
            const tr = s.mode === "tr";
            const val = it.example ? it.answer : answersS?.[it.id];
            const chips = Array.isArray(it.chips) && it.chips.length > 1 ? it.chips : null;
            return (
              <div key={it.id} className="rounded-[16px] px-3.5 py-3" style={{ background: "var(--surface)" }}>
                <div className="flex gap-2 text-[15px] leading-snug items-start">
                  <span className="text-[12px] font-bold w-5 shrink-0 pt-0.5" style={{ color: "var(--ink-3)" }}>{it.n}</span>
                  {it.image && <img src={it.image} alt="" className="w-24 h-20 object-contain rounded-lg shrink-0" style={{ background: "#fff" }} />}
                  {chips ? (
                    <div className="min-w-0 flex-1 -mt-2"><WordChips chips={chips} value={val} cjk={cjk} disabled={!!it.example} onChange={(v) => setItem(it.id, v)} t={t} /></div>
                  ) : (
                    <span className="min-w-0" style={{ color: "var(--ink-2)" }}>{it.text}</span>
                  )}
                </div>
                <textarea
                  value={val || ""}
                  disabled={!!it.example}
                  onChange={(e) => setItem(it.id, e.target.value.replace(/\n/g, " "))}
                  onFocus={() => setFocus({ sid: s.id, iid: it.id })}
                  rows={Math.max(tr ? 2 : 1, Math.ceil(String(val || "").length / 30))}
                  lang={tr ? "ru" : tlang}
                  autoCapitalize="sentences"
                  autoCorrect="off"
                  autoComplete="off"
                  spellCheck={false}
                  placeholder={tr ? t("test_tr_placeholder") : it.open ? t("test_open_ph", { l: ln }) : t("test_tgt_ph", { l: ln })}
                  className="w-full mt-2 rounded-xl px-3 py-2.5 outline-none leading-snug resize-none font-semibold"
                  style={{ background: it.example ? "var(--surface-alt)" : "var(--soft-blue-bg)", color: it.example ? "var(--ink-2)" : "var(--ink)", border: `1.5px solid ${focus && focus.sid === s.id && focus.iid === it.id ? BLUE : "transparent"}`, fontSize: 16, minHeight: tr ? 64 : 46 }}
                />
              </div>
            );
          })}
        </div>
      )}

      {s.type === "writing" && (
        <div className="rounded-[18px] p-3" style={{ background: "var(--surface)" }}>
          <textarea
            value={answersS?.text || ""}
            onChange={(e) => setItem("text", e.target.value)}
            rows={9}
            lang={tlang}
            autoCapitalize="sentences"
            autoCorrect="off"
            autoComplete="off"
            spellCheck={false}
            placeholder={t("test_writing_ph", { l: ln })}
            className="w-full rounded-xl p-3 outline-none leading-relaxed"
            style={{ background: "var(--surface-soft)", border: "1px solid var(--line)", color: "var(--ink)", fontSize: 16 }}
          />
          <div className="text-[11.5px] mt-1.5 text-right" style={{ color: "var(--ink-3)" }}>{t("test_words", { n: countWords(answersS?.text) })}</div>
        </div>
      )}
    </div>
  );
}

// ---------- Прохождение теста (на весь экран) ----------
function TestPlayer({ test, info, studentId, lang, t, onClose, onSubmit, wide }) {
  const W = wide ? "max-w-3xl" : "max-w-md"; // на компьютере тест шире
  const no = info?.inProgress?.no || (info?.attempts?.length || 0) + 1;
  const key = `gu_test_${studentId}_${info.groupId}_${test.id}_${no}`;
  const saved0 = useMemo(() => { try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : null; } catch { return null; } }, []);
  const [answers, setAnswers] = useState(saved0?.answers || {});
  const [si, setSi] = useState(saved0?.si || 0);
  const [activeSec, setActiveSec] = useState(saved0?.activeSec || 0);
  const [focus, setFocus] = useState(null);
  const [confirm, setConfirm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  // Честность теста: сколько раз ученик уходил из приложения (и на сколько секунд), сколько раз
  // пытался копировать/вставлять. Хранится вместе с прогрессом и уходит учителю вместе с ответами.
  const [integrity, setIntegrity] = useState(() => cleanTestIntegrity(saved0?.integrity));
  const [notice, setNotice] = useState(null); // { kind: "away" | "paste" | "copy", n }
  const [showRules, setShowRules] = useState(!saved0);
  const awayAtRef = useRef(null);
  const integrityRef = useRef(integrity);
  integrityRef.current = integrity;
  const scrollRef = useRef(null);
  const hydrated = useRef(!!saved0);
  const sections = test.sections || [];
  const s = sections[si];
  // Последнее состояние — через ref: обработчики ухода из приложения создаются один раз и иначе
  // сохранили бы старые ответы поверх новых.
  const stateRef = useRef(null);
  stateRef.current = { answers, si, activeSec };
  const progressOf = (extra) => JSON.stringify({ ...stateRef.current, integrity: integrityRef.current, ...(extra || {}) });

  // Прогресс — на телефоне и в облаке Telegram: вышел посреди теста — продолжит с того же места.
  useEffect(() => {
    if (hydrated.current) return;
    storageGet(key).then((raw) => {
      if (hydrated.current || !raw) return;
      try { const p = JSON.parse(raw); hydrated.current = true; setAnswers(p.answers || {}); setSi(p.si || 0); setActiveSec(p.activeSec || 0); setIntegrity(cleanTestIntegrity(p.integrity)); setShowRules(false); countAwayFrom(p.awayAt); } catch {}
    });
  }, []);
  useEffect(() => {
    const id = setInterval(() => { if (document.visibilityState === "visible") setActiveSec((x) => x + 1); }, 1000);
    return () => clearInterval(id);
  }, []);
  const saveRef = useRef(0);
  useEffect(() => {
    hydrated.current = true;
    const now = Date.now();
    if (now - saveRef.current < 4000 && activeSec % 5 !== 0) { try { localStorage.setItem(key, progressOf()); } catch {} return; }
    saveRef.current = now;
    storageSet(key, progressOf());
  }, [answers, si, activeSec, integrity]);

  // Уход из приложения во время теста (свернул, переключился на переводчик/браузер, закрыл тест и
  // вернулся позже). Короткие мигания меньше 2 секунд не считаем.
  const flash = (kind, n) => { setNotice({ kind, n, k: Date.now() }); };
  useEffect(() => { if (!notice) return; const id = setTimeout(() => setNotice(null), notice.kind === "away" ? 6000 : 3000); return () => clearTimeout(id); }, [notice]);
  function countAwayFrom(at) {
    const t0 = Number(at) || 0;
    if (!t0) return;
    const sec = Math.round((Date.now() - t0) / 1000);
    if (sec < 2) return;
    setIntegrity((x) => ({ ...x, away: x.away + 1, awaySec: x.awaySec + Math.min(sec, 6 * 3600) }));
    flash("away", integrityRef.current.away + 1);
  }
  useEffect(() => {
    if (saved0?.awayAt) countAwayFrom(saved0.awayAt);
    const leave = () => {
      if (awayAtRef.current) return;
      awayAtRef.current = Date.now();
      try { localStorage.setItem(key, progressOf({ awayAt: awayAtRef.current })); } catch {}
    };
    const back = () => {
      const at = awayAtRef.current;
      if (!at) return;
      awayAtRef.current = null;
      countAwayFrom(at);
    };
    const onVis = () => (document.visibilityState === "hidden" ? leave() : back());
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("blur", leave);
    window.addEventListener("focus", back);
    const tg = window.Telegram && window.Telegram.WebApp;
    try { tg && tg.onEvent && tg.onEvent("deactivated", leave); tg && tg.onEvent && tg.onEvent("activated", back); } catch {}
    return () => {
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("blur", leave);
      window.removeEventListener("focus", back);
      try { tg && tg.offEvent && tg.offEvent("deactivated", leave); tg && tg.offEvent && tg.offEvent("activated", back); } catch {}
    };
  }, []);
  // Закрыл тест крестиком, не сдав, — это тоже выход: при следующем открытии он будет посчитан.
  const submittedRef = useRef(false);
  const closeTest = () => {
    if (!submittedRef.current && !showRules) { try { const v = progressOf({ awayAt: Date.now() }); localStorage.setItem(key, v); storageSet(key, v); } catch {} }
    onClose();
  };
  // Копирование, вырезание, вставка и меню «Копировать/Перевести» во время теста отключены.
  const blockCopy = (e) => { e.preventDefault(); setIntegrity((x) => ({ ...x, copyTry: x.copyTry + 1 })); flash("copy"); };
  const blockPaste = (e) => { e.preventDefault(); setIntegrity((x) => ({ ...x, pasteTry: x.pasteTry + 1 })); flash("paste"); haptic("warning"); };
  // Вставка с клавиатуры телефона (кнопка «Вставить» из буфера) приходит как beforeinput — ловим и её.
  const rootRef = useRef(null);
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const onBefore = (e) => { if (/^insertFrom(Paste|Drop|PasteAsQuotation)$/.test(e.inputType || "")) blockPaste(e); };
    el.addEventListener("beforeinput", onBefore);
    return () => el.removeEventListener("beforeinput", onBefore);
  }, []);
  useEffect(() => { scrollRef.current?.scrollTo?.(0, 0); setFocus(null); }, [si]);
  useEffect(() => { const prev = document.body.style.overflow; document.body.style.overflow = "hidden"; return () => { document.body.style.overflow = prev; }; }, []);

  const setItem = (iid, v) => setAnswers((a) => ({ ...a, [s.id]: { ...(a[s.id] || {}), [iid]: v } }));
  const unanswered = countUnanswered(test, answers);
  const doSubmit = async () => {
    setConfirm(false);
    setSubmitting(true);
    const res = await onSubmit(answers, activeSec, integrityRef.current);
    setSubmitting(false);
    if (res) { submittedRef.current = true; storageRemove(key); }
  };
  const sectionPoints = (sec) => (sec.type === "writing" ? sec.maxPoints : (sectionItems(sec).filter((x) => !x.example).length * (sec.points || 1)));

  return createPortal(
    <div className={`${document.querySelector(".theme-dark") ? "theme-dark" : "theme-light"} gu-test-lock notranslate fixed inset-0 z-[120] flex flex-col`} translate="no" style={{ background: "var(--paper)", color: "var(--ink)" }}
      ref={rootRef} onCopy={blockCopy} onCut={blockCopy} onPaste={blockPaste} onDrop={blockPaste} onContextMenu={(e) => e.preventDefault()} onDragStart={(e) => e.preventDefault()}>
      <style>{`.gu-test-lock{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}.gu-test-lock input,.gu-test-lock textarea{-webkit-user-select:text;user-select:text}`}</style>
      <div className="shrink-0 px-4 pb-3" style={{ background: "var(--surface)", borderBottom: "1px solid var(--line)", paddingTop: "calc(14px + var(--gu-safe-top, env(safe-area-inset-top, 0px)))" }}>
        <div className={`flex items-center gap-3 ${W} mx-auto`}>
          <button onClick={closeTest} className="w-9 h-9 rounded-full flex items-center justify-center shrink-0" style={{ background: "var(--surface-alt)" }} aria-label={t("close")}><X size={16} /></button>
          <div className="min-w-0 flex-1">
            <div className="text-[15px] font-extrabold truncate">{test.title}</div>
            <div className="text-[11.5px]" style={{ color: "var(--ink-sub)" }}>{t("test_attempt_n", { n: no, m: info.maxAttempts || 3 })}</div>
          </div>
          <div className="flex items-center gap-1 text-[13px] font-bold px-2.5 py-1.5 rounded-full mono" style={{ background: "var(--surface-alt)" }}><Clock size={13} />{fmtClock(activeSec)}</div>
        </div>
        <div className={`flex gap-1 mt-3 ${W} mx-auto`}>
          {sections.map((sec, i) => (
            <button key={sec.id} onClick={() => setSi(i)} className="flex-1 h-7 rounded-lg text-[11.5px] font-bold transition-colors"
              style={{ background: i === si ? BLUE : sectionDone(sec, answers) ? "var(--soft-green-bg)" : "var(--surface-alt)", color: i === si ? "#fff" : sectionDone(sec, answers) ? "var(--soft-green-fg)" : "var(--ink-2)" }}>
              {i + 1}
            </button>
          ))}
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4">
        <div className={`${W} mx-auto space-y-3`}>
          <div>
            <div className="flex items-center justify-between">
              <div className="text-[11.5px] font-bold uppercase tracking-[0.06em]" style={{ color: "var(--ink-3)" }}>{t("test_exercise_n", { n: si + 1, m: sections.length })}</div>
              <Chip tone="blue">{s.type === "vocab" ? t("test_words_n", { n: sectionItems(s).length }) : t("test_points_n", { n: sectionPoints(s) })}</Chip>
            </div>
            <div className="text-[17px] font-extrabold leading-snug mt-1.5">{s.title}</div>
            {testHelp(s.help, lang) && (
              <div className="mt-2.5 p-3 rounded-[16px] text-[13px] leading-relaxed flex gap-2" style={{ background: "var(--soft-purple-bg)", color: "var(--soft-purple-fg)" }}>
                <Lightbulb size={16} className="shrink-0 mt-0.5" /><span>{testHelp(s.help, lang)}</span>
              </div>
            )}
          </div>
          <TestSection key={s.id} section={s} answersS={answers[s.id] || {}} setItem={setItem} lang={lang} t={t} focus={focus} setFocus={setFocus} tlang={testLangOf(test.course)} wide={wide} />
        </div>
      </div>

      <div className="shrink-0 px-4 pt-3" style={{ background: "var(--surface)", borderTop: "1px solid var(--line)", paddingBottom: "calc(12px + var(--gu-safe-bottom, env(safe-area-inset-bottom, 0px)))" }}>
        <div className={`${W} mx-auto flex gap-2`}>
          <button onClick={() => setSi(Math.max(0, si - 1))} disabled={si === 0} className="px-4 py-3.5 rounded-2xl text-[14px] font-semibold disabled:opacity-40" style={{ background: "var(--surface-alt)" }}><ChevronLeft size={18} /></button>
          {si < sections.length - 1 ? (
            <button onClick={() => setSi(si + 1)} className="flex-1 py-3.5 rounded-2xl text-[15px] font-bold text-white flex items-center justify-center gap-1" style={{ background: BLUE }}>{t("quiz_next")}<ChevronRight size={18} /></button>
          ) : (
            <button onClick={() => setConfirm(true)} disabled={submitting} className="flex-1 py-3.5 rounded-2xl text-[15px] font-bold text-white flex items-center justify-center gap-2" style={{ background: GREEN_D }}>
              {submitting ? <Loader2 size={17} className="animate-spin" /> : <Check size={18} />}{submitting ? t("test_checking") : t("test_submit")}
            </button>
          )}
        </div>
      </div>

      {confirm && (
        <div className="fixed inset-0 z-[130] flex items-end justify-center" style={{ background: "rgba(0,0,0,0.45)" }} onClick={() => setConfirm(false)}>
          <div className="anim-pop w-full max-w-md rounded-t-3xl p-6" style={{ background: "var(--surface)", paddingBottom: "calc(24px + var(--gu-safe-bottom, 0px))" }} onClick={(e) => e.stopPropagation()}>
            <div className="text-[17px] font-extrabold">{t("test_confirm_title")}</div>
            <div className="text-[13.5px] mt-1.5" style={{ color: "var(--ink-2)" }}>{unanswered > 0 ? t("test_confirm_unanswered", { n: unanswered }) : t("test_confirm_all")}</div>
            <div className="text-[12.5px] mt-1" style={{ color: "var(--ink-sub)" }}>{t("test_time_spent", { time: fmtClock(activeSec) })}</div>
            <div className="flex gap-2 mt-5">
              <button onClick={() => setConfirm(false)} className="flex-1 py-3.5 rounded-2xl text-[14px] font-semibold" style={{ background: "var(--surface-alt)" }}>{t("test_back_to_test")}</button>
              <button onClick={doSubmit} className="flex-1 py-3.5 rounded-2xl text-[14px] font-bold text-white" style={{ background: GREEN_D }}>{t("test_submit")}</button>
            </div>
          </div>
        </div>
      )}
      {submitting && (
        <div className="fixed inset-0 z-[140] flex items-center justify-center" style={{ background: "rgba(0,0,0,0.35)" }}>
          <div className="rounded-3xl px-6 py-5 flex items-center gap-3 text-[14px] font-semibold" style={{ background: "var(--surface)" }}><Loader2 size={20} className="animate-spin" style={{ color: BLUE }} />{t("test_checking_long")}</div>
        </div>
      )}
      {notice && (
        <div key={notice.k} data-test-notice={notice.kind} className={`anim-pop fixed left-4 right-4 z-[135] ${W} mx-auto rounded-2xl px-4 py-3 text-[13px] font-semibold flex items-start gap-2 shadow-lg`}
          style={{ top: "calc(86px + var(--gu-safe-top, env(safe-area-inset-top, 0px)))", background: notice.kind === "away" ? "var(--soft-red-bg)" : "var(--soft-yellow-bg)", color: notice.kind === "away" ? "var(--soft-red-fg)" : "var(--soft-yellow-fg)" }}>
          <AlertTriangle size={16} className="shrink-0 mt-0.5" />
          <span>{notice.kind === "away" ? t("test_away_warn", { n: notice.n }) : notice.kind === "paste" ? t("test_paste_blocked") : t("test_copy_blocked")}</span>
        </div>
      )}
      {showRules && (
        <div className="fixed inset-0 z-[138] flex items-end justify-center" style={{ background: "rgba(0,0,0,0.45)" }}>
          <div className="anim-pop w-full max-w-md rounded-t-3xl p-6" style={{ background: "var(--surface)", paddingBottom: "calc(24px + var(--gu-safe-bottom, 0px))" }}>
            <div className="text-[17px] font-extrabold flex items-center gap-2"><ShieldCheck size={20} style={{ color: BLUE }} />{t("test_rules_title")}</div>
            <ul className="mt-3 space-y-2 text-[13.5px] leading-snug" style={{ color: "var(--ink-2)" }}>
              <li>• {t("test_rule_own")}</li>
              <li>• {t("test_rule_copy")}</li>
              <li>• {t("test_rule_away")}</li>
              <li>• {t("test_rule_keyboard")}</li>
            </ul>
            <button onClick={() => setShowRules(false)} className="w-full mt-5 py-3.5 rounded-2xl text-[15px] font-bold text-white" style={{ background: BLUE }}>{t("test_rules_ok")}</button>
          </div>
        </div>
      )}
    </div>,
    document.body
  );
}

function cleanTestIntegrity(x) {
  const n = (v) => Math.max(0, Math.round(Number(v) || 0));
  return { away: n(x && x.away), awaySec: n(x && x.awaySec), copyTry: n(x && x.copyTry), pasteTry: n(x && x.pasteTry) };
}

// Текст вопроса для разбора ошибок.
function reviewItemLabel(section, item) {
  if (!item) return "";
  if (section.type === "vocab") return item.prompt;
  if (section.type === "gap" || section.type === "choice") return item.text || (section.parts ? `(${item.n})` : "");
  if (section.type === "match") return item.text;
  if (section.type === "gap_text") return `(${item.n})`;
  if (section.type === "write") return item.text;
  return "";
}
function givenText(section, item, given) {
  if (given === null || given === undefined || given === "") return null;
  if (section.type === "choice") return item?.options?.[given] ?? String(given);
  if (section.type === "match") { const o = (section.options || []).find((x) => x.key === given); return o ? `${given} — ${o.text}` : String(given); }
  return String(given);
}

// ---------- Экран результата + повторение материала ----------
function TestResultView({ test, result, info, lang, t, onClose, onRetake, wide }) {
  const W = wide ? "max-w-3xl" : "max-w-md";
  const [mode, setMode] = useState("result"); // result | restudy
  const [openSec, setOpenSec] = useState(null);
  const scrollRef = useRef(null);
  useEffect(() => { scrollRef.current?.scrollTo?.(0, 0); }, [mode]);
  useEffect(() => { const prev = document.body.style.overflow; document.body.style.overflow = "hidden"; return () => { document.body.style.overflow = prev; }; }, []);
  const sections = test.sections || [];
  const secById = Object.fromEntries(sections.map((s) => [s.id, s]));
  const itemOf = (sid, iid) => sectionItems(secById[sid] || {}).find((x) => x.id === iid);
  const status = result.status;
  const passed = status === "passed";
  const pct = result.pct || 0;
  const color = passed ? GREEN_D : status === "checking" ? BLUE : pct < 50 ? RED_D : BRICK;
  // пункты, которые ещё проверяет учитель, ошибками не показываем
  const mistakes = (result.review || []).filter((r) => !r.correct && !r.needsTeacher);
  const attemptsLeft = Math.max(0, (info?.maxAttempts || 3) - (info?.attempts?.length || result.no || 1));
  const canRetake = info?.canStart && (status === "retake" || (status === "needs_teacher" && info?.restudyDoneAt));
  const statusText = {
    passed: t("test_res_passed"), retake: t("test_res_retake", { p: result.passPct || 80 }), needs_teacher: t("test_res_needs_teacher"),
    checking: t("test_res_checking"), failed_final: t("test_res_failed_final"),
  }[status] || "";
  const r = 54, c = 2 * Math.PI * r;
  const writing = result.writing;
  const secWithMistakes = sections.filter((s) => (result.sections || []).some((x) => x.id === s.id && x.got < x.max));

  return createPortal(
    <div className={`${document.querySelector(".theme-dark") ? "theme-dark" : "theme-light"} fixed inset-0 z-[125] flex flex-col`} style={{ background: "var(--paper)", color: "var(--ink)" }}>
      <div className="shrink-0 px-4 pb-3" style={{ background: "var(--surface)", borderBottom: "1px solid var(--line)", paddingTop: "calc(14px + var(--gu-safe-top, env(safe-area-inset-top, 0px)))" }}>
        <div className={`flex items-center gap-3 ${W} mx-auto`}>
          <button onClick={mode === "restudy" ? () => setMode("result") : onClose} className="w-9 h-9 rounded-full flex items-center justify-center shrink-0" style={{ background: "var(--surface-alt)" }}>{mode === "restudy" ? <ChevronLeft size={18} /> : <X size={16} />}</button>
          <div className="min-w-0 flex-1">
            <div className="text-[15px] font-extrabold truncate">{mode === "restudy" ? t("test_restudy_title") : t("test_result_title")}</div>
            <div className="text-[11.5px] truncate" style={{ color: "var(--ink-sub)" }}>{test.title} · {t("test_attempt_n", { n: result.no, m: info?.maxAttempts || 3 })}</div>
          </div>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-5">
        <div className={`${W} mx-auto space-y-3`}>
          {mode === "result" && (
            <>
              <div className="rounded-[26px] p-5 text-center" style={{ background: "var(--surface)", boxShadow: "0 6px 20px rgba(26,26,23,0.07)" }}>
                <div className="relative mx-auto" style={{ width: 132, height: 132 }}>
                  <svg width="132" height="132" style={{ transform: "rotate(-90deg)" }}>
                    <circle cx="66" cy="66" r={r} stroke="var(--surface-alt)" strokeWidth="12" fill="none" />
                    <circle cx="66" cy="66" r={r} stroke={color} strokeWidth="12" fill="none" strokeDasharray={c} strokeDashoffset={c - (Math.min(100, pct) / 100) * c} strokeLinecap="round" />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <div className="text-[30px] font-black leading-none" style={{ color }}>{result.score}</div>
                    <div className="text-[12px] font-semibold mt-1" style={{ color: "var(--ink-3)" }}>{t("test_of_max", { m: result.max })}</div>
                  </div>
                </div>
                <div className="text-[19px] font-extrabold mt-3" style={{ color }}>{passed ? t("test_passed_big") : status === "checking" ? t("test_checking_big") : t("test_failed_big")}</div>
                <div className="text-[13px] mt-1.5 leading-relaxed" style={{ color: "var(--ink-2)" }}>{statusText}</div>
                <div className="flex justify-center gap-2 mt-3 flex-wrap">
                  <Chip tone="neutral"><Clock size={12} />{fmtClock(result.activeSec)}</Chip>
                  <Chip tone="neutral">{pct}%</Chip>
                  {(passed || status === "failed_final") && <Chip tone={passed ? "green" : "red"}><Star size={12} />{t("test_grade_n", { n: testGradeFromPct(pct) })}</Chip>}
                </div>
              </div>

              <PlainCard className="pb-2">
                <CardTitle>{t("test_by_exercise")}</CardTitle>
                {(result.sections || []).map((x, i) => {
                  const sec = secById[x.id];
                  const full = x.got === x.max;
                  return (
                    <div key={x.id} className="py-2.5" style={{ borderBottom: i === result.sections.length - 1 ? "none" : "1px solid var(--line)" }}>
                      <div className="flex items-center justify-between gap-2">
                        <div className="text-[13.5px] font-semibold min-w-0 truncate">{i + 1}. {sec?.title}</div>
                        <div className="text-[13.5px] font-extrabold shrink-0" style={{ color: full ? GREEN_D : x.got === 0 ? RED_D : BRICK }}>{x.got}/{x.max}</div>
                      </div>
                      <div className="h-1.5 rounded-full mt-1.5 overflow-hidden" style={{ background: "var(--surface-alt)" }}><div className="h-full rounded-full" style={{ width: `${x.max ? (x.got / x.max) * 100 : 0}%`, background: full ? GREEN_D : BRICK }} /></div>
                    </div>
                  );
                })}
              </PlainCard>

              {writing && (
                <PlainCard className="pb-4">
                  <CardTitle right={writing.pending ? <Chip tone="blue">{t("test_writing_pending_chip")}</Chip> : <Chip tone="purple">{writing.points}/{writing.max}</Chip>}>{t("test_writing_title")}</CardTitle>
                  {writing.pending ? <p className="text-[13px]" style={{ color: "var(--ink-2)" }}>{t("test_writing_pending")}</p> : (
                    <>
                      {writing.feedback && <p className="text-[13.5px] leading-relaxed">{writing.feedback}</p>}
                      {writing.teacherComment && <p className="text-[13px] mt-2 p-2.5 rounded-xl" style={{ background: "var(--soft-green-bg)" }}><MessageCircle size={13} className="inline -mt-0.5 mr-1" />{writing.teacherComment}</p>}
                      {(writing.corrections || []).length > 0 && (
                        <div className="mt-2 space-y-1">
                          {writing.corrections.map((cr, i) => <div key={i} className="text-[13px]"><span className="line-through" style={{ color: BRICK }}>{cr.wrong}</span> → <b style={{ color: GREEN_D }}>{cr.right}</b></div>)}
                        </div>
                      )}
                    </>
                  )}
                </PlainCard>
              )}

              {mistakes.length > 0 && (
                <PlainCard className="pb-3">
                  <CardTitle right={<Chip tone="red">{mistakes.length}</Chip>}>{t("test_mistakes")}</CardTitle>
                  {sections.filter((s) => mistakes.some((m) => m.sectionId === s.id)).map((s) => {
                    const list = mistakes.filter((m) => m.sectionId === s.id);
                    const open = openSec === s.id;
                    return (
                      <div key={s.id} className="py-1" style={{ borderTop: "1px solid var(--line)" }}>
                        <button onClick={() => setOpenSec(open ? null : s.id)} className="w-full flex items-center justify-between py-2 text-left">
                          <span className="text-[13.5px] font-semibold">{t("test_exercise_short", { n: sections.indexOf(s) + 1 })} · {list.length}</span>
                          <ChevronDownIcon size={16} style={{ transform: open ? "rotate(180deg)" : "none", color: "var(--ink-3)" }} />
                        </button>
                        {open && (
                          <div className="space-y-2 pb-2">
                            {list.map((m) => {
                              const it = itemOf(m.sectionId, m.itemId);
                              const given = givenText(s, it, m.given);
                              return (
                                <div key={m.itemId} className="p-3 rounded-[14px] flex gap-3" style={{ background: "var(--surface-soft)" }}>
                                  {it?.image && <img src={it.image} alt="" className="w-14 h-14 rounded-lg object-contain shrink-0" style={{ background: "#fff" }} />}
                                  <div className="min-w-0 text-[13px]">
                                    <div className="font-semibold"><span style={{ color: "var(--ink-3)" }}>{it?.n}. </span>{reviewItemLabel(s, it)}</div>
                                    <div className="mt-1"><span style={{ color: "var(--ink-sub)" }}>{t("quiz_your_answer")}: </span><b style={{ color: BRICK }}>{given ?? t("quiz_no_answer")}</b></div>
                                    <div><span style={{ color: "var(--ink-sub)" }}>{s.type === "write" && !m.aiRight ? t("test_sample") : t("quiz_correct_answer")}: </span><b style={{ color: GREEN_D }}>{m.aiRight || m.correctAnswer}</b></div>
                                    {m.got > 0 && <div className="text-[12px] mt-0.5" style={{ color: "var(--ink-sub)" }}>{t("test_part_points", { n: m.got, m: m.max })}</div>}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </PlainCard>
              )}
            </>
          )}

          {mode === "restudy" && (
            <>
              <div className="p-3.5 rounded-[18px] text-[13px] leading-relaxed" style={{ background: "var(--soft-purple-bg)", color: "var(--soft-purple-fg)" }}>{t("test_restudy_intro")}</div>
              {secWithMistakes.map((s) => {
                const list = mistakes.filter((m) => m.sectionId === s.id);
                return (
                  <PlainCard key={s.id} className="pb-4">
                    <CardTitle>{t("test_exercise_short", { n: sections.indexOf(s) + 1 })}</CardTitle>
                    <div className="text-[14px] font-bold">{s.title}</div>
                    {testHelp(s.rule, lang) && (
                      <div className="mt-2.5 p-3 rounded-[14px] text-[13.5px] leading-relaxed" style={{ background: "var(--soft-blue-bg)" }}>
                        <div className="text-[11px] font-bold uppercase tracking-[0.06em] mb-1" style={{ color: "var(--soft-blue-fg)" }}><Pin size={12} className="inline -mt-0.5 mr-1" />{t("lesson_rule")}</div>
                        {testHelp(s.rule, lang)}
                      </div>
                    )}
                    {list.length > 0 && (
                      <div className="mt-2.5 space-y-1.5">
                        {list.map((m) => {
                          const it = itemOf(m.sectionId, m.itemId);
                          return (
                            <div key={m.itemId} className="text-[13px]">
                              <span style={{ color: "var(--ink-3)" }}>{it?.n}. </span>{reviewItemLabel(s, it) && <span>{reviewItemLabel(s, it)} </span>}
                              <span className="line-through" style={{ color: BRICK }}>{givenText(s, it, m.given) || "—"}</span> → <b style={{ color: GREEN_D }}>{m.aiRight || m.correctAnswer}</b>
                            </div>
                          );
                        })}
                      </div>
                    )}
                    {s.type === "writing" && writing?.feedback && <p className="text-[13px] mt-2">{writing.feedback}</p>}
                  </PlainCard>
                );
              })}
            </>
          )}
        </div>
      </div>

      <div className="shrink-0 px-4 pt-3" style={{ background: "var(--surface)", borderTop: "1px solid var(--line)", paddingBottom: "calc(12px + var(--gu-safe-bottom, env(safe-area-inset-bottom, 0px)))" }}>
        <div className={`${W} mx-auto space-y-2`}>
          {mode === "result" && status === "failed_final" && info?.restudyPlan && <RestudyPlanNote plan={info.restudyPlan} t={t} lang={lang} />}
          {mode === "result" && (passed || status === "checking" || status === "failed_final") && (
            <button onClick={onClose} className="w-full py-3.5 rounded-2xl text-[15px] font-bold text-white" style={{ background: passed ? GREEN_D : BLUE }}>{t("quiz_done")}</button>
          )}
          {mode === "result" && (status === "retake" || status === "needs_teacher") && (
            <>
              {status === "needs_teacher" && !info?.restudyDoneAt && (info?.restudyPlan ? <RestudyPlanNote plan={info.restudyPlan} t={t} lang={lang} /> : <div className="text-[12.5px] text-center" style={{ color: "var(--ink-2)" }}>{t("test_wait_teacher")}</div>)}
              <button onClick={() => setMode("restudy")} className="w-full py-3.5 rounded-2xl text-[15px] font-bold text-white flex items-center justify-center gap-2" style={{ background: BLUE }}><BookOpen size={17} />{t("test_restudy_btn")}</button>
            </>
          )}
          {mode === "restudy" && (canRetake ? (
            <button onClick={onRetake} className="w-full py-3.5 rounded-2xl text-[15px] font-bold text-white flex items-center justify-center gap-2" style={{ background: GREEN_D }}><RotateCcw size={17} />{t("test_retake_btn", { n: (result.no || 1) + 1, m: info?.maxAttempts || 3 })}</button>
          ) : (
            <div className="w-full py-3.5 rounded-2xl text-[13.5px] font-semibold text-center" style={{ background: "var(--surface-alt)", color: "var(--ink-2)" }}>{status === "needs_teacher" ? t("test_wait_teacher") : t("test_no_retakes")}</div>
          ))}
          {mode === "result" && attemptsLeft > 0 && status === "retake" && <div className="text-[11.5px] text-center" style={{ color: "var(--ink-sub)" }}>{t("test_attempts_left", { n: attemptsLeft })}</div>}
        </div>
      </div>
    </div>,
    document.body
  );
}

// Повторное занятие, которое назначил учитель: дата, время и что повторить.
function RestudyPlanNote({ plan, t, lang, titleKey = "test_restudy_plan" }) {
  if (!plan || !plan.at) return null;
  const locale = LOCALE_OF[lang] || "ru-RU";
  const hasTime = String(plan.at).length > 10;
  const d = new Date(hasTime ? plan.at : `${plan.at}T00:00`);
  const text = Number.isNaN(d.getTime()) ? String(plan.at) : d.toLocaleString(locale, { weekday: "short", day: "numeric", month: "long", ...(hasTime ? { hour: "2-digit", minute: "2-digit" } : {}) });
  return (
    <div className="mt-2 p-2.5 rounded-[14px] text-[12.5px] leading-snug flex gap-2" style={{ background: "var(--soft-blue-bg)", color: "var(--soft-blue-fg)" }} data-restudy-plan>
      <CalendarClock size={16} className="shrink-0 mt-0.5" />
      <div><b>{t(titleKey, { d: text })}</b>{plan.note && <div className="mt-0.5" style={{ color: "var(--ink-2)" }}>{t("test_restudy_note", { n: plan.note })}</div>}</div>
    </div>
  );
}

// ---------- Экран «Тесты» ----------
function TestsScreen({ student, t, lang, api, desktop, onResultClosed }) {
  const locale = LOCALE_OF[lang] || "ru-RU";
  const tests = student.tests || [];
  const [busy, setBusy] = useState(null);
  const [player, setPlayer] = useState(null); // { test, info }
  const [view, setView] = useState(null); // { test, result, info }
  const [err, setErr] = useState("");
  const infoOf = (x) => (student.tests || []).find((y) => y.testId === x.testId && y.groupId === x.groupId) || x;

  // Вышел посреди теста — при входе открываем его сразу.
  const resumedRef = useRef(false);
  useEffect(() => {
    if (resumedRef.current) return;
    const cur = tests.find((x) => x.inProgress && x.canStart);
    resumedRef.current = true;
    if (cur) start(cur);
  }, []);

  const start = async (x) => {
    setErr(""); setBusy(x.testId + x.groupId);
    const res = await api({ startTest: { studentId: student.id, groupId: x.groupId, testId: x.testId } });
    setBusy(null);
    if (res?.error) { setErr(res.error); return; }
    if (res?.test && res.started) setPlayer({ test: res.test, info: infoOf(x), groupId: x.groupId });
    else if (res?.test) openResult(x);
  };
  const openResult = async (x) => {
    setErr(""); setBusy(x.testId + x.groupId);
    const res = await api({ testReview: { studentId: student.id, groupId: x.groupId, testId: x.testId } });
    setBusy(null);
    if (res?.error) { setErr(res.error); return; }
    setView({ test: res.test, result: res.testResult, key: x });
  };
  const submit = async (answers, activeSec, integrity) => {
    const x = player.info;
    const res = await api({ submitTest: { studentId: student.id, groupId: x.groupId, testId: x.testId, answers, activeSec, lang, integrity } }, 90000);
    if (res?.error) { setErr(res.error); haptic("error"); return null; }
    haptic(res.testResult?.status === "passed" ? "success" : "warning");
    setPlayer(null);
    setView({ test: player.test, result: res.testResult, key: x, fresh: true });
    return res;
  };

  const todo = tests.filter((x) => (!x.closed || (x.retakeOpen && x.canStart)) && ["new", "in_progress", "retake", "needs_teacher", "checking"].includes(x.status));
  const done = tests.filter((x) => !todo.includes(x));
  const renderCard = (x) => {
    const best = (x.attempts || []).reduce((b, a) => (!b || a.pct > b.pct ? a : b), null);
    const last = (x.attempts || [])[(x.attempts || []).length - 1];
    const isBusy = busy === x.testId + x.groupId;
    let btn = null;
    if (x.canStart && x.inProgress) btn = { label: t("test_btn_continue"), act: () => start(x), color: PURPLE };
    else if (x.canStart && x.status === "new") btn = { label: t("test_btn_start"), act: () => start(x), color: BLUE };
    else if (x.canStart && (x.status === "retake" || x.status === "needs_teacher")) btn = { label: t("test_btn_retake"), act: () => openResult(x), color: BRICK };
    else if ((x.attempts || []).length) btn = { label: t("test_btn_result"), act: () => openResult(x), color: "var(--ink-2)", ghost: true };
    return (
      <PlainCard key={x.testId + x.groupId} className={desktop ? "py-4 h-full flex flex-col" : "py-3.5"}>
        <div className={`flex items-start gap-3 ${desktop ? "flex-1" : ""}`}>
          <IconTile icon={x.kind === "vocab" ? Pencil : ClipboardList} bg={x.kind === "vocab" ? "var(--soft-purple-bg)" : "var(--soft-blue-bg)"} color={x.kind === "vocab" ? PURPLE : BLUE} />
          <div className="min-w-0 flex-1">
            <div className="text-[15px] font-extrabold leading-tight">{x.title}</div>
            <div className="text-[11.5px] mt-0.5 truncate" style={{ color: "var(--ink-sub)" }}>{[x.bookTitle, t("test_pass_short", { p: x.passPct || 80 })].filter(Boolean).join(" · ")}</div>
            <div className="flex items-center gap-1.5 mt-2 flex-wrap">
              <Chip tone={TEST_TONE[x.status] || "neutral"}>{t(`test_st_${x.status}`)}</Chip>
              {best && <Chip tone="neutral">{t("test_best", { s: best.score, m: best.max })}</Chip>}
              {last && <Chip tone="neutral"><Clock size={11} />{fmtMinutes(last.activeSec, t)}</Chip>}
              {(x.attempts || []).length > 0 && x.status !== "passed" && <Chip tone="neutral">{t("test_attempts_used", { n: x.attempts.length, m: x.maxAttempts || 3 })}</Chip>}
            </div>
            {x.retakePlan ? <RestudyPlanNote plan={x.retakePlan} t={t} lang={lang} titleKey="test_retake_plan" />
              : x.restudyPlan ? <RestudyPlanNote plan={x.restudyPlan} t={t} lang={lang} />
              : x.status === "needs_teacher" && !x.restudyDoneAt && <div className="text-[12px] mt-2" style={{ color: "var(--soft-red-fg)" }}>{t("test_wait_teacher")}</div>}
            {x.retakeOpen && x.canStart && !x.retakePlan && <div className="text-[12px] mt-2 font-semibold" style={{ color: "var(--soft-blue-fg)" }} data-retake-open>🔁 {t("test_retake_open")}</div>}
            {x.extraAttempts > 0 && x.status === "retake" && x.canStart && <div className="text-[12px] mt-2 font-semibold" style={{ color: "var(--soft-green-fg)" }}>{t("test_extra_attempt")}</div>}
          </div>
        </div>
        {btn && (
          <button onClick={btn.act} disabled={isBusy} className="w-full mt-3 py-2.5 rounded-xl text-[13.5px] font-bold flex items-center justify-center gap-1.5 active:scale-[0.98] transition-transform"
            style={btn.ghost ? { background: "var(--surface-alt)", color: "var(--ink)" } : { background: btn.color, color: "#fff" }}>
            {isBusy && <Loader2 size={15} className="animate-spin" />}{btn.label}
          </button>
        )}
      </PlainCard>
    );
  };

  const overlays = (
    <>
      {player && <TestPlayer test={player.test} info={player.info} studentId={student.id} lang={lang} t={t} onClose={() => setPlayer(null)} onSubmit={submit} wide={desktop} />}
      {view && (
        <TestResultView
          test={view.test} result={view.result} info={infoOf(view.key)} lang={lang} t={t} wide={desktop}
          onClose={() => { const fresh = view.fresh; setView(null); if (fresh && onResultClosed) onResultClosed(); }}
          onRetake={() => { const k = view.key; setView(null); start(infoOf(k)); }}
        />
      )}
    </>
  );

  // Компьютерная версия: тесты по каждому предмету (группе) отдельным блоком, карточки сеткой.
  if (desktop) {
    const groups = student.groups || [];
    return (
      <div className="space-y-7">
        {err && <div className="p-3 rounded-[16px] text-[13.5px]" style={{ background: "var(--soft-red-bg)", color: "var(--soft-red-fg)" }}>{err}</div>}
        {groups.length === 0 && <PlainCard><EmptyState text={t("tests_empty")} icon={ClipboardList} /></PlainCard>}
        {groups.map((g) => {
          const list = tests.filter((x) => x.groupId === g.id);
          const ordered = [...list.filter((x) => todo.includes(x)), ...list.filter((x) => !todo.includes(x))];
          const [c1] = courseColor(g.course || g.name || "");
          return (
            <section key={g.id} data-kiosk-group={g.id}>
              <div className="flex items-center gap-2.5 mb-3 flex-wrap">
                <span className="w-3 h-3 rounded-full shrink-0" style={{ background: c1 }} />
                <h2 className="text-[19px] font-extrabold">{g.course || g.name}</h2>
                <span className="text-[13.5px]" style={{ color: "var(--ink-sub)" }}>{[g.course ? g.name : "", g.teacherName ? t("kiosk_teacher", { n: g.teacherName }) : ""].filter(Boolean).join(" · ")}</span>
                {list.some((x) => todo.includes(x)) && <Chip tone="red">{t("tests_todo")}: {list.filter((x) => todo.includes(x)).length}</Chip>}
              </div>
              {list.length === 0
                ? <div className="rounded-[20px] px-5 py-4 text-[14px]" style={{ background: "var(--surface)", color: "var(--ink-sub)", border: "1px dashed var(--line)" }}>{t("kiosk_no_tests")}</div>
                : <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">{ordered.map(renderCard)}</div>}
            </section>
          );
        })}
        {overlays}
      </div>
    );
  }

  return (
    <div className="space-y-3 pt-1.5">
      {err && <div className="p-3 rounded-[16px] text-[13px]" style={{ background: "var(--soft-red-bg)", color: "var(--soft-red-fg)" }}>{err}</div>}
      {tests.length === 0 && <PlainCard><EmptyState text={t("tests_empty")} icon={ClipboardList} /></PlainCard>}
      {todo.length > 0 && <SectionLabel>{t("tests_todo")}</SectionLabel>}
      {todo.map(renderCard)}
      {done.length > 0 && <SectionLabel className="mt-4">{t("tests_done")}</SectionLabel>}
      {done.map(renderCard)}
      {overlays}
    </div>
  );
}

// ------------------------------- Главная (минималистичная) -------------------------------
// На главной — только самое нужное: деньги, ближайший урок, срочное, «Учёба» (ДЗ и прогресс — открываются
// отдельным экраном) и «Сервис». Всё подробное (задания, посещаемость, группы, объявления) — на своих экранах.
function HomeTab({ student, notifications = [], t, lang, onRequestService, onOpenScreen }) {
  const locale = LOCALE_OF[lang] || "ru-RU";
  const [showCoinsInfo, setShowCoinsInfo] = useState(false);
  const [showDebt, setShowDebt] = useState(false);
  const [serviceModalType, setServiceModalType] = useState(null);
  const hasDebt = (student.debt || 0) > 0;
  const currency = lang === "ru" ? "сум" : lang === "uz" ? "so'm" : "UZS";
  const urgent = notifications.filter((n) => n.urgent);
  const normal = notifications.filter((n) => !n.urgent);
  const [now, setNow] = useState(() => new Date());
  useEffect(() => { const id = setInterval(() => setNow(new Date()), 30000); return () => clearInterval(id); }, []);
  const lessons = upcomingLessons(student.groups, now);
  const admissionOf = (gid) => (student.admission || []).find((a) => a.groupId === gid);
  const tasks = computeHomeworkTasks(student);
  const actionable = tasks.filter((x) => x.kind !== "checking" && x.kind !== "preparing");
  const inProgress = tasks.length - actionable.length;
  const blocked = (student.admission || []).filter((a) => a.blocked);
  const warned = (student.admission || []).filter((a) => !a.blocked && a.mode !== "off" && a.streak >= Math.max(1, a.limit - 1));
  const log = student.attendanceLog || [];
  const attPct = log.length ? Math.round((log.filter((r) => r.present).length / log.length) * 100) : null;
  const grades = [...log.filter((r) => r.grade).map((r) => r.grade), ...extraGrades(student).map((g) => g.value)];
  const avg = grades.length ? (grades.reduce((a, b) => a + b, 0) / grades.length).toFixed(1) : null;
  const hwSub = actionable.length ? t("hw_sub_todo") : inProgress ? t("hw_sub_checking") : (student.materials || []).length ? t("hw_sub_done") : null;
  const testsList = student.tests || [];
  const testsTodo = testsList.filter((x) => x.canStart && ["new", "in_progress", "retake", "needs_teacher"].includes(x.status)).length;
  const testsWaiting = testsList.some((x) => x.status === "checking" || (x.status === "needs_teacher" && !x.restudyDoneAt));
  const testsAll = testsList.length;
  const testsSub = testsTodo ? t("tests_sub_todo") : testsWaiting ? t("tests_sub_wait") : testsAll ? t("tests_sub_done") : t("tests_sub_none");
  const progSub = [attPct != null && `${attPct}%`, avg && `${t("avg_short")} ${avg}`].filter(Boolean).join(" · ") || null;
  const glass = { background: "rgba(255,255,255,0.14)", border: "1px solid rgba(255,255,255,0.2)", backdropFilter: "blur(8px)" };

  return (
    <div className="flex flex-col">
      {/* Ближайший урок — крупно прямо на красной шапке (вариант D) */}
      <div id="gu-home-hero" className="text-white pt-4">
        {(student.groups || []).length === 0 || lessons.length === 0 ? (
          <div className="py-3">
            <div className="text-[11px] font-semibold uppercase tracking-wide" style={{ color: "rgba(255,255,255,0.72)" }}>{t("next_lesson_label")}</div>
            <div className="text-[17px] font-extrabold mt-1">{(student.groups || []).length === 0 ? t("no_group") : t("no_schedule")}</div>
          </div>
        ) : (() => {
          const { group: g, date, isToday, start } = lessons[0];
          const adm = admissionOf(g.id);
          const isBlocked = !!adm?.blocked;
          const end = atTime(date, g.end || g.start);
          const mins = Math.round((start - now) / 60000);
          const when = now >= start && now < end ? t("lesson_now") : mins <= 0 ? "" : mins < 60 ? t("lesson_in_min", { m: mins }) : isToday ? t("lesson_in_hm", { h: Math.floor(mins / 60), m: mins % 60 }) : null; // отсчёт — только для сегодняшнего урока
          const dayLabel = isToday ? t("today_short") : date.toLocaleDateString(locale, { weekday: "long", day: "numeric", month: "short" });
          return (
            <>
              <div className="flex items-end justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-[11px] font-bold uppercase tracking-[0.06em] truncate" style={{ color: "rgba(255,255,255,0.75)" }}>{dayLabel} · {g.name}</div>
                  <div className="text-[48px] font-black leading-none mt-2" style={{ letterSpacing: "-1.5px" }}>{g.start}</div>
                  <div className="text-[12.5px] mt-2 truncate" style={{ color: "rgba(255,255,255,0.82)" }}>{[g.room && `${t("room_short")} ${g.room}`, g.teacherName, when].filter(Boolean).join(" · ")}</div>
                </div>
                {adm && adm.mode !== "off" && (
                  <span className="text-[12px] font-bold px-3 py-1.5 rounded-full shrink-0 inline-flex items-center gap-1" style={{ background: "#fff", color: isBlocked ? RED_D : GREEN_D }}>
                    {isBlocked ? <Ban size={12} /> : <Check size={12} />}{isBlocked ? t("adm_chip_no") : t("adm_chip_yes")}
                  </span>
                )}
              </div>
              {lessons.length > 1 && (
                <div className="text-[11.5px] mt-2.5 truncate" style={{ color: "rgba(255,255,255,0.75)" }}>
                  {t("lesson_also")}: {lessons.slice(1).map((x) => `${x.group.start} ${x.group.name}`).join(", ")}
                </div>
              )}
            </>
          );
        })()}
      </div>

      {/* Деньги — белые карточки, наполовину заходят на шапку */}
      <div id="gu-band-anchor" className="grid grid-cols-2 gap-3 mt-6">
        <button onClick={() => (hasDebt ? setShowDebt(true) : null)} className="rounded-[20px] px-3.5 py-3 flex items-center gap-3 text-left active:scale-[0.98] transition-transform" style={{ background: "var(--surface)", boxShadow: "0 8px 24px rgba(26,26,23,0.10)" }}>
          <IconTile icon={Wallet} bg={hasDebt ? "var(--soft-red-bg)" : "var(--soft-green-bg)"} color={hasDebt ? RED_D : GREEN_D} size={38} iconSize={18} radius={12} />
          <div className="min-w-0">
            <div className="text-[10.5px] font-semibold uppercase tracking-[0.05em] mb-0.5" style={{ color: "var(--ink-3)" }}>{hasDebt ? t("debt") : t("balance")}</div>
            <div className="text-[16px] font-extrabold leading-tight truncate" style={{ color: hasDebt ? RED_D : "var(--ink)" }}>{fmt(hasDebt ? student.debt : (student.prepaidCredit || 0))} <span className="text-[11px] font-semibold" style={{ color: "var(--ink-3)" }}>{currency}</span></div>
          </div>
        </button>
        <button onClick={() => setShowCoinsInfo(true)} className="rounded-[20px] px-3.5 py-3 flex items-center gap-3 text-left active:scale-[0.98] transition-transform" style={{ background: "var(--surface)", boxShadow: "0 8px 24px rgba(26,26,23,0.10)" }}>
          <IconTile icon={CoinsIcon} bg="var(--soft-orange-bg)" color="#C2410C" size={38} iconSize={18} radius={12} />
          <div className="min-w-0 flex-1">
            <div className="text-[10.5px] font-semibold uppercase tracking-[0.05em] mb-0.5" style={{ color: "var(--ink-3)" }}>GlobalCoins</div>
            <div className="text-[16px] font-extrabold leading-tight" style={{ color: "var(--ink)" }}>{student.coins} <span className="text-[11px] font-semibold" style={{ color: "var(--ink-3)" }}>GC</span></div>
          </div>
          <Info size={15} className="shrink-0" style={{ color: "var(--ink-3)" }} />
        </button>
      </div>

      {/* Срочное — коротко, по нажатию открывается подробно */}
      {(blocked.length > 0 || warned.length > 0 || urgent.length > 0) && (
        <div className="space-y-2.5 mt-4">
          {blocked.map((a) => (
            <button key={"b" + a.groupId} onClick={() => onOpenScreen("homework")} className="w-full rounded-[20px] px-4 py-3.5 flex items-center gap-3 text-left" style={{ background: "var(--soft-red-bg)", color: "var(--soft-red-fg)" }}>
              <Ban size={18} className="shrink-0" />
              <div className="min-w-0 flex-1"><div className="text-[13.5px] font-bold leading-tight">{t("adm_home_blocked")}</div><div className="text-[11.5px] opacity-60 mt-0.5">{t("adm_home_blocked_short")}</div></div>
              <ChevronRight size={16} className="shrink-0 opacity-70" />
            </button>
          ))}
          {warned.map((a) => (
            <button key={"w" + a.groupId} onClick={() => onOpenScreen("homework")} className="w-full rounded-[20px] px-4 py-3.5 flex items-center gap-3 text-left" style={{ background: "var(--soft-yellow-bg)", color: "var(--soft-yellow-fg)" }}>
              <AlertTriangle size={18} className="shrink-0" />
              <div className="min-w-0 flex-1"><div className="text-[13.5px] font-bold">{a.overridden && a.streak >= a.limit ? t("adm_home_override") : t("adm_home_warn", { n: a.streak })}</div><div className="text-[11.5px] opacity-60 mt-0.5">{t("adm_home_warn_short")}</div></div>
              <ChevronRight size={16} className="shrink-0 opacity-70" />
            </button>
          ))}
          {urgent.slice(0, 1).map((n) => (
            <button key={n.id} onClick={() => onOpenScreen("notices")} className="w-full rounded-[20px] px-4 py-3.5 flex items-center gap-3 text-left text-white" style={{ background: `linear-gradient(135deg, ${RED}, ${RED_D})` }}>
              <Megaphone size={18} className="shrink-0" />
              <div className="min-w-0 flex-1"><div className="text-[10.5px] font-bold uppercase tracking-[0.05em]" style={{ color: "rgba(255,255,255,0.75)" }}>{t("important_notice")}</div><div className="text-[13.5px] font-semibold leading-tight truncate mt-0.5">{n.text}</div></div>
              <ChevronRight size={16} className="shrink-0 opacity-80" />
            </button>
          ))}
        </div>
      )}

      {/* Учёба: квадратные плитки — каждая открывает свой экран */}
      <SectionLabel className="mt-7">{t("study_title")}</SectionLabel>
      <div className="grid grid-cols-3 gap-3">
        <SquareTile icon={BookOpen} tile="var(--soft-purple-bg)" color={PURPLE} title={t("homework_short")} sub={hwSub} onClick={() => onOpenScreen("homework")}
          badge={actionable.length > 0 ? <Chip tone="red">{actionable.length}</Chip> : inProgress > 0 ? <Loader2 size={15} className="animate-spin" style={{ color: BLUE }} /> : (student.materials || []).length ? <CheckCircle2 size={17} style={{ color: GREEN_D }} /> : null} />
        <SquareTile icon={ClipboardList} tile="var(--soft-blue-bg)" color={BLUE} title={t("tests_title")} sub={testsSub} onClick={() => onOpenScreen("tests")}
          badge={testsTodo > 0 ? <Chip tone="red">{testsTodo}</Chip> : testsAll > 0 && testsTodo === 0 && !testsWaiting ? <CheckCircle2 size={17} style={{ color: GREEN_D }} /> : null} />
        <SquareTile icon={TrendingUp} tile="var(--soft-green-bg)" color={GREEN_D} title={t("progress_short")} sub={progSub} onClick={() => onOpenScreen("progress")} />
      </div>
      <button onClick={() => { haptic("light"); onOpenScreen("words"); }} className="w-full mt-3 rounded-[20px] px-4 py-3.5 flex items-center gap-3 text-left active:scale-[0.98] transition-transform" style={{ background: "var(--surface)", boxShadow: "0 4px 16px rgba(26,26,23,0.06)" }}>
        <IconTile icon={Languages} bg="var(--soft-purple-bg)" color={PURPLE} size={42} iconSize={21} radius={13} />
        <div className="min-w-0 flex-1">
          <div className="text-[14.5px] font-bold">{t("voc_home_title")}</div>
          <div className="text-[11.5px] mt-0.5 truncate" style={{ color: "var(--ink-sub)" }}>{t("voc_home_sub")}</div>
        </div>
        <ChevronRight size={18} style={{ color: "var(--ink-3)" }} />
      </button>

      {/* Сервис — тоже квадратные плитки */}
      <SectionLabel className="mt-6">{t("service_section_title")}</SectionLabel>
      <div className="grid grid-cols-3 gap-3">
        {[
          { type: "support_lesson", icon: LifeBuoy, tile: "var(--soft-red-bg)", color: RED_D },
          { type: "topic_reexplain", icon: RefreshCw, tile: "var(--soft-blue-bg)", color: BLUE },
          { type: "materials_only", icon: Paperclip, tile: "var(--soft-green-bg)", color: GREEN_D },
        ].map((x) => (
          <SquareTile key={x.type} icon={x.icon} tile={x.tile} color={x.color} title={t(`service_${x.type}_short`)} onClick={() => setServiceModalType(x.type)} />
        ))}
      </div>

      {serviceModalType && (
        <ServiceRequestModal type={serviceModalType} student={student} onClose={() => setServiceModalType(null)} onSubmit={(groupId, topic) => onRequestService(serviceModalType, groupId, topic)} t={t} />
      )}
      {showCoinsInfo && <CoinsInfoPopup onClose={() => setShowCoinsInfo(false)} t={t} />}
      {showDebt && <DebtPopup amount={student.debt} adminTelegram={student.adminTelegram} lang={lang} onClose={() => setShowDebt(false)} t={t} />}
    </div>
  );
}

// ------------------------------- Экран «Домашнее задание» -------------------------------
// Архив проверенных ДЗ: все сдачи, по которым есть результат (проверил учитель, приняла или разобрала
// нейросеть), сгруппированные по заданию, новые сверху. Не зависит от того, есть ли ещё само задание.
function checkedHomeworkGroups(student) {
  const isChecked = (h) => h.status === "reviewed" || h.status === "auto_accepted" || (h.aiStatus === "done" && h.aiReview) || !!h.teacherComment;
  const mats = Object.fromEntries((student.materials || []).map((m) => [m.id, m]));
  const groupsById = Object.fromEntries((student.groups || []).map((g) => [g.id, g]));
  const byKey = new Map();
  for (const h of [...(student.homework || [])].sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt))) {
    const key = h.materialId || `sub-${h.id}`;
    if (!byKey.has(key)) byKey.set(key, []);
    byKey.get(key).push(h);
  }
  const out = [];
  for (const [key, subs] of byKey) {
    if (!subs.some(isChecked)) continue;
    const m = mats[key] || subs[0].material || {};
    out.push({ key, subs, date: m.date || subs[0].submittedAt, text: m.text || "", link: m.link || "", groupId: subs[0].groupId || null, groupName: groupsById[subs[0].groupId]?.name || "", latest: subs[0].submittedAt });
  }
  return out.sort((a, b) => new Date(b.latest) - new Date(a.latest));
}

// v38: ДЗ без задания учителя. Учитель не всегда добавляет задание в приложение — тогда ученик сдаёт работу сам:
// выбирает предмет и юнит учебника своей группы (или пишет тему), прикладывает фото — работа уходит учителю
// на проверку (и нейросети, если она включена). Повторная сдача того же юнита — новая попытка той же работы.
function SelfHomeworkSheet({ student, api, onSubmitHomework, onClose, t }) {
  const groups = student.groups || [];
  const lastKey = `gu_selfhw_group_${student.id}`;
  const [groupId, setGroupIdRaw] = useState(() => { let v = null; try { v = localStorage.getItem(lastKey); } catch {} return groups.some((g) => g.id === v) ? v : (groups[0]?.id || ""); });
  const [unitsByGroup, setUnitsByGroup] = useState(null); // null — ещё грузятся
  const [bookId, setBookId] = useState(null);
  const [unit, setUnit] = useState(null); // { n, label, topic, bookId, book }
  const [other, setOther] = useState(false); // «Другая тема» — своя тема вместо юнита
  const [topic, setTopic] = useState("");
  const [files, setFiles] = useState([]);
  const [note, setNote] = useState("");
  const [sending, setSending] = useState(false);
  const photoInputRef = useRef(null);
  const docInputRef = useRef(null);
  useEffect(() => {
    let off = false;
    (async () => {
      let res = null;
      try { res = await api({ hwUnits: { studentId: student.id } }); } catch { res = null; }
      if (off) return;
      // Не загрузилось (нет связи, старая версия сервера) — форма всё равно работает: номер юнита или своя тема.
      setUnitsByGroup(res && Array.isArray(res.hwUnits) ? Object.fromEntries(res.hwUnits.map((x) => [x.groupId, x.books || []])) : {});
    })();
    return () => { off = true; };
  }, [student.id]);
  const setGroupId = (id) => { haptic("light"); setGroupIdRaw(id); setUnit(null); setOther(false); setTopic(""); setBookId(null); };
  const group = groups.find((g) => g.id === groupId) || null;
  const books = unitsByGroup ? (unitsByGroup[groupId] || []) : [];
  const book = books.find((b) => b.book === bookId) || books[0] || null;
  // Юниты, которые этот ученик уже сдавал сам, — с галочкой.
  const doneUnits = new Set((student.materials || []).filter((m) => m.self && m.groupId === groupId && m.selfUnit && m.selfUnit.n).map((m) => `${m.selfUnit.bookId || "-"}:${m.selfUnit.n}`));
  const pickUnit = (u) => { haptic("light"); setOther(false); setUnit(u); };
  const chosen = other ? (topic.trim() ? { topic: topic.trim() } : null) : unit;
  const canSend = !!group && !!chosen && files.length > 0 && !sending;
  const addFiles = (picked) => setFiles((prev) => [...prev, ...Array.from(picked || [])].slice(0, 5));
  const send = async () => {
    if (!canSend) return;
    setSending(true);
    const res = await onSubmitHomework({ groupId, materialId: null, selfUnit: chosen, note, fileList: files });
    setSending(false);
    if (res && res.ok) { try { localStorage.setItem(lastKey, groupId); } catch {} onClose(); }
  };
  const aiOn = !!student.features?.aiHomework;
  const box = { background: "var(--surface-soft)", border: "1px solid var(--line)" };
  const label = (txt) => <div className="text-[12px] font-bold mb-1.5" style={{ color: "var(--ink-3)" }}>{txt}</div>;
  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-5" style={{ background: "rgba(0,0,0,0.45)", paddingTop: "var(--gu-safe-top, 0px)" }} onClick={onClose} data-self-hw>
      <div className="anim-pop w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl p-5 max-h-[92vh] overflow-y-auto" style={{ background: "var(--surface)", paddingBottom: "calc(20px + var(--gu-safe-bottom, 0px))" }} onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-1.5">
          <h2 className="text-[16px] font-bold flex items-center gap-2"><Camera size={19} style={{ color: RED }} />{t("hw_self_title")}</h2>
          <button onClick={onClose} className="w-8 h-8 rounded-full flex items-center justify-center shrink-0" style={{ background: "var(--surface-alt)" }} aria-label={t("cancel")}><X size={15} /></button>
        </div>
        <p className="text-[12.5px] mb-4" style={{ color: "var(--ink-sub)" }}>{t("hw_self_desc")}</p>

        {groups.length > 1 && (
          <div className="mb-4">
            {label(t("hw_self_subject"))}
            <div className="flex flex-wrap gap-1.5">
              {groups.map((g) => {
                const active = g.id === groupId;
                const [c1] = courseColor(g.course || g.name || "");
                return (
                  <button key={g.id} onClick={() => setGroupId(g.id)} className="text-[12.5px] font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5" style={{ background: active ? c1 : "var(--surface)", color: active ? "#fff" : "var(--ink-2)", border: `1px solid ${active ? "transparent" : "var(--line)"}` }} data-self-group={g.id}>
                    {!active && <span className="w-1.5 h-1.5 rounded-full" style={{ background: c1 }} />}{g.course || g.name}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className="mb-4">
          {label(t("hw_self_unit"))}
          {unitsByGroup === null ? (
            <div className="text-[12.5px] py-3 flex items-center gap-2" style={{ color: "var(--ink-sub)" }}><Loader2 size={15} className="animate-spin" />{t("hw_self_loading")}</div>
          ) : (
            <>
              {books.length > 1 && (
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {books.map((b) => (
                    <button key={b.book} onClick={() => { setBookId(b.book); setUnit(null); }} className="text-[11.5px] font-semibold px-2.5 py-1 rounded-full" style={{ background: book && book.book === b.book ? "var(--ink)" : "var(--surface)", color: book && book.book === b.book ? "var(--surface)" : "var(--ink-2)", border: "1px solid var(--line)" }}>{b.bookTitle}</button>
                  ))}
                </div>
              )}
              {book ? (
                <>
                  {books.length === 1 && <div className="text-[11.5px] mb-1.5 flex items-center gap-1" style={{ color: "var(--ink-sub)" }}><BookOpen size={12} />{book.bookTitle}</div>}
                  <div className="grid grid-cols-2 gap-1.5 max-h-[34vh] overflow-y-auto pr-0.5" data-self-units>
                    {book.units.map((u) => {
                      const active = !other && unit && unit.n === u.n && unit.bookId === book.book;
                      const done = doneUnits.has(`${book.book}:${u.n}`);
                      return (
                        <button key={u.n} onClick={() => pickUnit({ n: u.n, label: u.label, topic: u.topic || "", bookId: book.book, book: book.bookTitle })} className="text-left px-2.5 py-2 rounded-xl min-w-0" style={active ? { background: RED, color: "#fff", border: `1px solid ${RED}` } : box} data-self-unit={u.n}>
                          <div className="text-[13px] font-bold flex items-center gap-1">{u.label}{done && <Check size={13} style={{ color: active ? "#fff" : GREEN_D }} />}</div>
                          {u.topic && <div className="text-[11px] truncate" style={{ opacity: active ? 0.9 : 0.6 }}>{u.topic}</div>}
                        </button>
                      );
                    })}
                  </div>
                </>
              ) : (
                <div className="grid grid-cols-6 gap-1.5" data-self-units>
                  {Array.from({ length: 30 }, (_, i) => i + 1).map((n) => {
                    const active = !other && unit && unit.n === n && !unit.bookId;
                    const done = doneUnits.has(`-:${n}`);
                    return (
                      <button key={n} onClick={() => pickUnit({ n, label: `Unit ${n}`, topic: "", bookId: null, book: "" })} className="py-2 rounded-xl text-[13.5px] font-bold relative" style={active ? { background: RED, color: "#fff", border: `1px solid ${RED}` } : box} data-self-unit={n}>
                        {n}{done && <Check size={10} className="absolute top-1 right-1" style={{ color: active ? "#fff" : GREEN_D }} />}
                      </button>
                    );
                  })}
                </div>
              )}
              <button onClick={() => { haptic("light"); setOther((v) => !v); setUnit(null); }} className="mt-2 text-[12.5px] font-semibold px-3 py-2 rounded-xl w-full text-left flex items-center gap-1.5" style={other ? { background: "var(--soft-red-bg)", color: RED, border: `1px solid ${RED}` } : box} data-self-other>
                <Pencil size={13} />{t("hw_self_other")}
              </button>
              {other && (
                <input value={topic} onChange={(e) => setTopic(e.target.value)} placeholder={t("hw_self_topic_ph")} maxLength={120} autoFocus className="mt-1.5 w-full text-[13px] px-3 py-2.5 rounded-xl outline-none" style={{ background: "var(--surface)", border: "1px solid var(--line)" }} data-self-topic />
              )}
            </>
          )}
        </div>

        <div className="mb-3">
          {label(t("hw_self_photos"))}
          <div className="grid grid-cols-2 gap-2">
            <label className="text-[12.5px] font-semibold py-2.5 rounded-xl flex items-center justify-center gap-1.5 cursor-pointer" style={{ background: "var(--surface)", border: "1px solid var(--line)" }}>
              <ImageIcon size={15} />{t("homework_pick_photo")}
              <input ref={photoInputRef} type="file" accept="image/*" multiple onChange={(e) => addFiles(e.target.files)} className="hidden" data-self-photo-input />
            </label>
            <label className="text-[12.5px] font-semibold py-2.5 rounded-xl flex items-center justify-center gap-1.5 cursor-pointer" style={{ background: "var(--surface)", border: "1px solid var(--line)" }}>
              <Paperclip size={15} />{t("homework_pick_file")}
              <input ref={docInputRef} type="file" accept=".pdf,.doc,.docx" multiple onChange={(e) => addFiles(e.target.files)} className="hidden" />
            </label>
          </div>
          {files.length > 0 && (
            <div className="space-y-1 mt-1.5">
              {files.map((f, i) => (
                <div key={i} className="flex items-center gap-1.5 text-[11.5px] px-2.5 py-1.5 rounded-lg" style={{ background: "var(--surface-alt)" }}>
                  <Paperclip size={11} className="shrink-0" /><span className="truncate flex-1">{f.name}</span>
                  <button onClick={() => setFiles((prev) => prev.filter((_, j) => j !== i))} className="shrink-0 opacity-60"><X size={13} /></button>
                </div>
              ))}
            </div>
          )}
        </div>
        <textarea value={note} onChange={(e) => setNote(e.target.value)} placeholder={t("homework_note_placeholder")} rows={2} className="w-full text-[12.5px] px-3 py-2 rounded-xl outline-none mb-3" style={{ background: "var(--surface)", border: "1px solid var(--line)" }} />

        {group && (() => {
          const [c1] = courseColor(group.course || group.name || "");
          return (
            <div className="text-[12px] px-2.5 py-2 rounded-lg font-semibold flex items-center gap-1.5 mb-2" style={{ background: `${c1}12`, color: "var(--ink)", border: `1px solid ${c1}40` }} data-submit-to>
              <span className="w-2 h-2 rounded-full shrink-0" style={{ background: c1 }} />
              <span className="min-w-0">{t("hw_submit_to", { c: [group.course, group.name, group.teacherName ? t("hw_teacher_short", { n: group.teacherName }) : ""].filter(Boolean).join(" · ") })}</span>
            </div>
          );
        })()}
        {aiOn && <div className="text-[11.5px] p-2 rounded-lg mb-2" style={{ background: "var(--soft-blue-bg, #DBEAFE)" }}><Bot size={13} className="inline -mt-0.5 mr-1" />{t("ai_submit_hint")}</div>}
        <button onClick={send} disabled={!canSend} className="w-full py-3 rounded-full text-[14px] font-bold text-white flex items-center justify-center gap-2 transition-opacity" style={{ background: RED, opacity: canSend ? 1 : 0.4 }} data-self-send>
          {sending ? <Loader2 size={16} className="animate-spin" /> : <Upload size={16} />}{t("homework_send")}
        </button>
        {!canSend && !sending && <div className="text-[11.5px] text-center mt-2" style={{ color: "var(--ink-sub)" }}>{!chosen ? t("hw_self_need_unit") : files.length === 0 ? t("hw_self_need_photo") : ""}</div>}
      </div>
    </div>
  );
}

function HomeworkScreen({ student, t, lang, api, onSubmitHomework, onSubmitQuiz }) {
  // Открытый тест запоминаем: если ученик вышел из приложения посреди теста, при входе он откроется снова.
  const openKey = `gu_open_lesson_${student.id}`;
  const restoredRef = useRef(false); // true — тест открыт автоматически при входе, а не нажатием
  const [lessonSubId, setLessonSubIdRaw] = useState(() => { try { const v = localStorage.getItem(openKey) || null; if (v) restoredRef.current = true; return v; } catch { return null; } });
  const setLessonSubId = (id) => { restoredRef.current = false; setLessonSubIdRaw(id); if (id) storageSet(openKey, id); else storageRemove(openKey); };
  useEffect(() => {
    if (lessonSubId) return;
    let cancelled = false;
    storageGet(openKey).then((id) => { if (!cancelled && id) { restoredRef.current = true; setLessonSubIdRaw(id); } });
    return () => { cancelled = true; };
  }, [openKey]);
  const lessonSub0 = lessonSubId ? (student.homework || []).find((h) => h.id === lessonSubId) : null;
  // При входе заново открываем только НЕзавершённый тест. Решаем один раз — в момент восстановления.
  const restoredButFinished = restoredRef.current && lessonSub0 && (() => { const x = lessonState(lessonSub0); return !x || x.done || x.outOfAttempts; })();
  if (restoredRef.current && lessonSub0 && !restoredButFinished) restoredRef.current = false;
  const lessonSub = lessonSub0 && lessonSub0.aiLesson && !restoredButFinished ? lessonSub0 : null;
  useEffect(() => { if (restoredButFinished) setLessonSubId(null); }, [restoredButFinished]);

  const locale = LOCALE_OF[lang] || "ru-RU";
  const [showOld, setShowOld] = useState(false);
  const [openMaterialId, setOpenMaterialId] = useState(null);
  const [selfOpen, setSelfOpen] = useState(false); // v38: «Сдать ДЗ без задания»
  // Вкладки: «Задания» и «Проверенные» — архив всех проверенных работ с разбором, доступен всегда.
  const hwTabKey = `gu_hw_tab_${student.id}`;
  const [hwTab, setHwTabRaw] = useState(() => { try { return localStorage.getItem(hwTabKey) || "tasks"; } catch { return "tasks"; } });
  const setHwTab = (v) => { haptic("light"); setHwTabRaw(v); try { localStorage.setItem(hwTabKey, v); } catch {} };
  // Несколько предметов — фильтр «Все предметы / Английский / Китайский…» и подпись предмета у каждого задания.
  const hwGroups = (student.groups || []).filter((g) => (student.materials || []).some((m) => m.groupId === g.id));
  const multiCourse = (student.groups || []).length > 1;
  const courseKey = `gu_hw_course_${student.id}`;
  const [courseRaw, setCourseRaw] = useState(() => { try { return localStorage.getItem(courseKey) || "all"; } catch { return "all"; } });
  const course = courseRaw !== "all" && hwGroups.some((g) => g.id === courseRaw) ? courseRaw : "all";
  const setCourse = (v) => { haptic("light"); setCourseRaw(v); try { localStorage.setItem(courseKey, v); } catch {} };
  const inCourse = (gid) => course === "all" || gid === course;
  const checked = checkedHomeworkGroups(student).filter((g) => !g.groupId || inCourse(g.groupId));
  const materials = [...(student.materials || [])].filter((m) => inCourse(m.groupId)).sort((a, b) => new Date(b.date) - new Date(a.date));
  const tasks = computeHomeworkTasks(student).filter((x) => inCourse(x.m.groupId || (x.h && x.h.groupId)));
  const openTask = (task) => {
    haptic("light");
    if (task.kind === "quiz") { setLessonSubId(task.h.id); return; }
    if (materials[0] && materials[0].id !== task.m.id) setShowOld(true);
    setOpenMaterialId(task.m.id);
  };
  const [latest, ...older] = materials;
  const renderItem = (m) => (
    <PlainCard key={m.id} className="py-3.5">
      {multiCourse && hwGroupOf(student, m.groupId) && <div className="mb-1.5"><CourseTag group={hwGroupOf(student, m.groupId)} /></div>}
      <div className="text-[11.5px] font-semibold flex items-center gap-1.5" style={{ color: "var(--ink-3)" }}><Calendar size={12} />{new Date(m.date).toLocaleDateString(locale, { weekday: "short", day: "numeric", month: "long" })}</div>
      {m.self && <div className="text-[11px] font-bold mt-1 inline-flex items-center gap-1 px-2 py-0.5 rounded-full" style={{ background: "var(--soft-red-bg)", color: "var(--soft-red-fg)" }} data-self-tag><Camera size={11} />{t("hw_self_tag")}</div>}
      {m.text && <div className="text-[14.5px] font-semibold mt-1 leading-snug" style={{ color: "var(--ink)" }}>{m.text}</div>}
      {m.self && m.book && <div className="text-[11.5px] mt-0.5 flex items-center gap-1" style={{ color: "var(--ink-sub)" }}><BookOpen size={11} />{m.book}</div>}
      {m.link && (safeHref(m.link) ? <a href={safeHref(m.link)} target="_blank" rel="noreferrer" className="text-[12.5px] mt-1.5 font-semibold inline-flex items-center gap-1" style={{ color: BLUE }}><Link2 size={13} />{t("open_material")}</a> : <div className="text-[12.5px] mt-1.5 break-words" style={{ color: "var(--ink-3)" }}>{m.link}</div>)}
      <HomeworkSubmitBox material={m} student={student} onSubmitHomework={onSubmitHomework} onOpenLesson={(h) => setLessonSubId(h.id)} autoOpen={openMaterialId === m.id} onAutoOpened={() => setOpenMaterialId(null)} t={t} locale={locale} />
    </PlainCard>
  );
  const courseChips = hwGroups.length > 1 && (
    <div className="flex flex-wrap gap-1.5" data-course-filter>
      {[{ id: "all", label: t("hw_all_courses") }, ...hwGroups.map((g) => ({ id: g.id, label: g.course || g.name, g }))].map((x) => {
        const active = course === x.id;
        const [c1] = x.g ? courseColor(x.g.course || x.g.name || "") : [null];
        return (
          <button key={x.id} onClick={() => setCourse(x.id)} className="shrink-0 text-[12.5px] font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5 transition-colors"
            style={{ background: active ? (c1 || "var(--ink)") : "var(--surface)", color: active ? "#fff" : "var(--ink-2)", border: `1px solid ${active ? "transparent" : "var(--line)"}` }}>
            {c1 && !active && <span className="w-1.5 h-1.5 rounded-full" style={{ background: c1 }} />}{x.label}
          </button>
        );
      })}
    </div>
  );
  const tabs = (
    <>
    <div className="flex gap-1 p-1 rounded-2xl" style={{ background: "var(--surface-alt)" }}>
      {[["tasks", t("hw_tab_tasks"), null], ["checked", t("hw_tab_checked"), checked.length]].map(([k, label, n]) => (
        <button key={k} onClick={() => setHwTab(k)} className="flex-1 py-2 rounded-xl text-[13px] font-bold flex items-center justify-center gap-1.5 transition-colors"
          style={{ background: hwTab === k ? "var(--surface)" : "transparent", color: hwTab === k ? "var(--ink)" : "var(--ink-sub)", boxShadow: hwTab === k ? "0 1px 6px rgba(26,26,23,0.08)" : "none" }}>
          {label}{n ? <span className="text-[11px] font-bold px-1.5 rounded-full" style={{ background: "var(--soft-green-bg)", color: "var(--soft-green-fg)" }}>{n}</span> : null}
        </button>
      ))}
    </div>
    {courseChips}
    </>
  );
  if (hwTab === "checked") {
    return (
      <div className="space-y-3">
        {tabs}
        {lessonSub && lessonSub.aiLesson && <TopicReviewSheet key={lessonSub.id} h={lessonSub} t={t} onClose={() => setLessonSubId(null)} onSubmitQuiz={onSubmitQuiz} />}
        {checked.length === 0 ? (
          <PlainCard><EmptyState text={t("hw_checked_empty")} icon={ClipboardList} /></PlainCard>
        ) : (
          <>
            <div className="text-[11.5px] px-1" style={{ color: "var(--ink-sub)" }}>{t("hw_checked_hint")}</div>
            {checked.map((g) => (
              <PlainCard key={g.key} className="py-3.5">
                <div className="text-[11.5px] font-semibold flex items-center gap-1.5" style={{ color: "var(--ink-3)" }}>
                  <Calendar size={12} />{g.date ? new Date(g.date).toLocaleDateString(locale, { weekday: "short", day: "numeric", month: "long" }) : ""}
                  {g.groupName && <span className="truncate">· {g.groupName}</span>}
                </div>
                {g.text && <div className="text-[14.5px] font-semibold mt-1 leading-snug" style={{ color: "var(--ink)" }}>{g.text}</div>}
                {g.link && (safeHref(g.link) ? <a href={safeHref(g.link)} target="_blank" rel="noreferrer" className="text-[12.5px] mt-1.5 font-semibold inline-flex items-center gap-1" style={{ color: BLUE }}><Link2 size={13} />{t("open_material")}</a> : <div className="text-[12.5px] mt-1.5 break-words" style={{ color: "var(--ink-3)" }}>{g.link}</div>)}
                <div className="mt-2.5 pt-2.5" style={{ borderTop: "1px dashed var(--soft-yellow-border)" }}>
                  {g.subs.map((h, i) => <HomeworkStatusCard key={h.id} h={h} isLatest={i === 0} t={t} locale={locale} onOpenLesson={(x) => setLessonSubId(x.id)} />)}
                </div>
              </PlainCard>
            ))}
          </>
        )}
      </div>
    );
  }
  const selfCta = (student.groups || []).length > 0 && (
    <button onClick={() => { haptic("light"); setSelfOpen(true); }} className="w-full rounded-[20px] px-4 py-3 flex items-center gap-3 text-left active:scale-[0.99] transition-transform" style={{ background: "var(--surface)", border: "1.5px dashed var(--line)" }} data-self-hw-open>
      <IconTile icon={Camera} bg="var(--soft-red-bg)" color={RED} size={38} iconSize={18} radius={12} />
      <div className="min-w-0 flex-1">
        <div className="text-[14px] font-bold" style={{ color: "var(--ink)" }}>{t("hw_self_title")}</div>
        <div className="text-[11.5px] leading-snug" style={{ color: "var(--ink-sub)" }}>{t("hw_self_sub")}</div>
      </div>
      <ChevronRight size={18} style={{ color: "var(--ink-3)" }} className="shrink-0" />
    </button>
  );
  const selfSheet = selfOpen && <SelfHomeworkSheet student={student} api={api} onSubmitHomework={onSubmitHomework} onClose={() => setSelfOpen(false)} t={t} />;
  return (
    <div className="space-y-3">
      {tabs}
      {selfSheet}
      <AdmissionBanner student={student} t={t} locale={locale} />
      {tasks.length > 0 ? (
        <PlainCard>
          <CardTitle right={<Chip tone="red">{tasks.filter((x) => x.kind !== "checking" && x.kind !== "preparing").length}</Chip>}>{t("hw_todo_now")}</CardTitle>
          {tasks.map((task, i) => {
            const meta = {
              submit: { icon: Camera, tile: "var(--soft-red-bg)", color: RED, btn: t("hw_btn_submit"), sub: t("hw_task_submit_sub") },
              redo: { icon: RotateCcw, tile: "var(--soft-orange-bg)", color: BRICK, btn: t("hw_btn_redo"), sub: t("hw_task_redo_sub") },
              quiz: { icon: ClipboardList, tile: "var(--soft-purple-bg)", color: PURPLE, btn: t("hw_btn_quiz"), sub: t("hw_task_quiz_sub") },
              checking: { icon: Bot, tile: "var(--soft-blue-bg)", color: BLUE, btn: null, sub: t("hw_task_checking_sub") },
              preparing: { icon: Hourglass, tile: "var(--soft-blue-bg)", color: BLUE, btn: null, sub: t("hw_task_preparing_sub") },
            }[task.kind];
            const title = task.kind === "quiz" && task.h?.aiLesson ? `${t("hw_task_quiz_title")}: ${task.h.aiLesson.topics.map((x) => x.topic).join(", ")}` : (task.m.text || t("homework"));
            return (
              <div key={task.kind + task.m.id} className="flex items-center gap-3 py-3" style={{ borderBottom: i === tasks.length - 1 ? "none" : "1px solid var(--line)" }}>
                <IconTile icon={meta.icon} bg={meta.tile} color={meta.color} size={38} iconSize={18} radius={12} />
                <div className="min-w-0 flex-1">
                  <div className="text-[14px] font-bold truncate" style={{ color: "var(--ink)" }}>{title}</div>
                  <div className="text-[11.5px] truncate" style={{ color: "var(--ink-sub)" }}>{new Date(task.m.date).toLocaleDateString(locale, { day: "numeric", month: "short" })}{multiCourse && hwGroupOf(student, task.m.groupId) ? ` · ${hwGroupOf(student, task.m.groupId).course || hwGroupOf(student, task.m.groupId).name}` : ""}</div>
                </div>
                {meta.btn ? <button onClick={() => openTask(task)} className="text-[12.5px] font-bold text-white px-3.5 py-2 rounded-xl shrink-0 active:scale-95 transition-transform" style={{ background: meta.color }}>{meta.btn}</button> : <Loader2 size={17} className="animate-spin shrink-0" style={{ color: BLUE }} />}
              </div>
            );
          })}
        </PlainCard>
      ) : materials.length > 0 && (
        <PlainCard className="py-3.5 flex items-center gap-3">
          <IconTile icon={Trophy} bg="var(--soft-green-bg)" color={GREEN_D} />
          <div><div className="text-[14px] font-bold" style={{ color: "var(--ink)" }}>{t("hw_all_closed_title")}</div><div className="text-[11.5px]" style={{ color: "var(--ink-sub)" }}>{t("hw_all_closed_sub_short")}</div></div>
        </PlainCard>
      )}
      {lessonSub && lessonSub.aiLesson && <TopicReviewSheet key={lessonSub.id} h={lessonSub} t={t} onClose={() => setLessonSubId(null)} onSubmitQuiz={onSubmitQuiz} />}
      {selfCta}
      {materials.length === 0 ? (
        <PlainCard><EmptyState text={t("no_homework")} icon={PartyPopper} /></PlainCard>
      ) : (
        <>
          <div className="text-[12px] font-bold uppercase tracking-[0.06em] px-1 pt-2" style={{ color: "var(--ink-3)" }}>{t("hw_all_tasks")}</div>
          {renderItem(latest)}
          {older.length > 0 && (
            <>
              <button onClick={() => setShowOld((v) => !v)} className="w-full text-[12.5px] font-semibold py-2 flex items-center justify-center gap-1.5" style={{ color: "var(--ink-2)" }}>
                {showOld ? t("homework_hide_old") : t("homework_show_old", { n: older.length })}
                <ChevronDownIcon size={14} style={{ transform: showOld ? "rotate(180deg)" : "none", transition: "transform .15s" }} />
              </button>
              {showOld && older.map(renderItem)}
            </>
          )}
        </>
      )}
    </div>
  );
}

// v37: «Оценки за тесты» — в дневнике ученика (экран «Мой прогресс»): тест, дата, процент, оценка.
// Пока тест можно пересдать — помечено «можно пересдать», после пересдачи оценка обновится.
function TestGradesCard({ student, t, lang }) {
  const locale = LOCALE_OF[lang] || "ru-RU";
  const list = testGradesOf(student);
  if (!list.length) return null;
  const gradeColors = { 1: BRICK, 2: "#EA580C", 3: GOLD, 4: "#65A30D", 5: GREEN_D };
  return (
    <div data-test-grades><PlainCard className="pb-2">
      <CardTitle>{t("test_grades_title")}</CardTitle>
      {list.map((g, i) => (
        <div key={g.id} className="flex items-center gap-3 py-2.5" style={{ borderBottom: i === list.length - 1 ? "none" : "1px solid var(--line)" }} data-test-grade={g.value}>
          <div className="w-9 h-9 rounded-full flex items-center justify-center text-[15px] font-extrabold text-white shrink-0" style={{ background: gradeColors[g.value] || "var(--ink-3)" }}>{g.value}</div>
          <div className="min-w-0 flex-1">
            <div className="text-[13.5px] font-bold leading-tight truncate" style={{ color: "var(--ink)" }}>{g.title}</div>
            <div className="text-[11.5px] mt-0.5" style={{ color: "var(--ink-sub)" }}>
              {g.date ? ruDate(g.date, locale) : ""}{` · ${g.pct}%`}{g.pending ? ` · ${t("test_grade_can_retake")}` : ""}
            </div>
          </div>
        </div>
      ))}
    </PlainCard></div>
  );
}

// ------------------------------- Экран «Мой прогресс» -------------------------------
function ProgressScreen({ student, t, lang }) {
  const locale = LOCALE_OF[lang] || "ru-RU";
  const [showAll, setShowAll] = useState(false);
  const log = [...(student.attendanceLog || [])].sort((a, b) => new Date(b.date) - new Date(a.date));
  const pct = log.length ? Math.round((log.filter((r) => r.present).length / log.length) * 100) : null;
  const recent = log.slice(0, showAll ? 30 : 8);
  const gradeColors = { 1: BRICK, 2: "#EA580C", 3: GOLD, 4: "#65A30D", 5: GREEN_D };
  return (
    <div className="space-y-3">
      <ProgressCard log={log} generalGrades={extraGrades(student)} materials={student.materials || []} homework={student.homework || []} coins={student.coins} t={t} />
      <TestGradesCard student={student} t={t} lang={lang} />
      <PlainCard className="pb-4">
        <CardTitle right={pct !== null && <Chip tone={pct >= 90 ? "green" : pct >= 80 ? "yellow" : "red"}>{pct}%</Chip>}>{t("attendance_grades")}</CardTitle>
        {recent.length === 0 ? <EmptyState text={t("no_attendance")} icon={Calendar} /> : (
          <>
            {log.length >= 4 && (
              <div className="flex items-end gap-[3px] my-3 h-8">
                {[...log].reverse().slice(-30).map((r, i) => (
                  <div key={i} className="flex-1 rounded-sm" style={{ height: r.present ? "100%" : r.excused ? "55%" : "30%", background: r.present ? GREEN_D : r.excused ? BLUE : BRICK, opacity: 0.85, minWidth: 2 }} />
                ))}
              </div>
            )}
            <div className="flex gap-2 overflow-x-auto pb-1">
              {recent.map((r, i) => (
                <div key={i} className="shrink-0 w-16 rounded-2xl p-2 text-center" style={{ background: r.present ? "var(--soft-green-bg)" : r.excused ? "var(--soft-blue-bg)" : "var(--soft-orange-bg)" }}>
                  <div className="text-[10px] font-semibold mono" style={{ color: "var(--ink-2)" }}>{ruDate(r.date, locale)}</div>
                  <div className="my-1">{r.present ? <CheckCircle2 size={16} style={{ color: GREEN_D, display: "inline" }} /> : r.excused ? <Clock size={16} style={{ color: BLUE, display: "inline" }} /> : <XCircle size={16} style={{ color: BRICK, display: "inline" }} />}</div>
                  {r.grade ? <div className="text-[11px] font-bold text-white rounded-full px-1.5 py-0.5 inline-block" style={{ background: gradeColors[r.grade] }}>{r.grade}</div> : <div className="text-[10px]" style={{ color: "var(--ink-3)" }}>—</div>}
                </div>
              ))}
            </div>
            {log.length > 8 && (
              <button onClick={() => setShowAll((v) => !v)} className="w-full mt-2 text-[12.5px] font-semibold py-1.5 flex items-center justify-center gap-1" style={{ color: "var(--ink-2)" }}>
                {showAll ? t("attendance_less") : t("attendance_more")}<ChevronDownIcon size={14} style={{ transform: showAll ? "rotate(180deg)" : "none" }} />
              </button>
            )}
          </>
        )}
      </PlainCard>
      {(student.groups || []).length > 0 && (
        <PlainCard className="pb-2">
          <CardTitle>{t("my_groups_title")}</CardTitle>
          {student.groups.map((g, i) => {
            const [c1] = courseColor(g.course);
            return (
              <div key={g.id} className="flex items-center gap-3 py-3" style={{ borderBottom: i === student.groups.length - 1 ? "none" : "1px solid var(--line)" }}>
                <div className="w-1.5 self-stretch rounded-full" style={{ background: c1 }} />
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] font-semibold uppercase tracking-wide" style={{ color: c1 }}>{g.course}</div>
                  <div className="text-[14.5px] font-bold" style={{ color: "var(--ink)" }}>{g.name}</div>
                  <div className="text-[11.5px] mt-0.5" style={{ color: "var(--ink-sub)" }}>{[scheduleText(g, t("no_schedule")), g.room && `${t("room_short")} ${g.room}`, g.teacherName].filter(Boolean).join(" · ")}</div>
                </div>
              </div>
            );
          })}
        </PlainCard>
      )}
    </div>
  );
}

// ------------------------------- Экран «Объявления» -------------------------------
function NoticesScreen({ notifications = [], t, lang }) {
  const locale = LOCALE_OF[lang] || "ru-RU";
  if (notifications.length === 0) return <PlainCard><EmptyState text={t("notices_none")} icon={Bell} /></PlainCard>;
  return (
    <div className="space-y-2.5">
      {notifications.map((n) => (
        <PlainCard key={n.id} className="py-3.5" style={n.urgent ? { borderLeft: `4px solid ${RED}` } : {}}>
          {n.urgent && <div className="text-[10.5px] font-bold uppercase tracking-wide mb-1 flex items-center gap-1" style={{ color: RED }}><Megaphone size={12} />{t("important_notice")}</div>}
          <div className="text-[14px] font-medium leading-snug" style={{ color: "var(--ink)" }}>{n.text}</div>
          <div className="text-[11.5px] mt-1.5" style={{ color: "var(--ink-3)" }}>{n.senderName} · {ruDate(n.date, locale)}</div>
        </PlainCard>
      ))}
    </div>
  );
}

/* ------------------------------- Рейтинг ------------------------------- */
const WEEK_DAYS = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];
function ScheduleTab({ student, t, lang }) {
  const TODAY_DAY_NAMES = { 0: "Вс", 1: "Пн", 2: "Вт", 3: "Ср", 4: "Чт", 5: "Пт", 6: "Сб" };
  const todayDayName = TODAY_DAY_NAMES[new Date().getDay()];
  const dayLabels = { "Пн": t("mon"), "Вт": t("tue"), "Ср": t("wed"), "Чт": t("thu"), "Пт": t("fri"), "Сб": t("sat"), "Вс": t("sun") };
  const groups = student.groups || [];

  return (
    <div className="space-y-3">
      <h2 className="text-[15px] font-bold px-1">{t("tab_schedule")}</h2>
      {groups.length === 0 ? (
        <EmptyState text={t("no_group")} icon={Calendar} />
      ) : (
        WEEK_DAYS.map((day) => {
          const dayGroups = groups.filter((g) => (g.days || []).includes(day));
          const isToday = day === todayDayName;
          return (
            <div key={day}>
              <div className="flex items-center gap-2 px-1 mb-1.5">
                <span className="text-[12.5px] font-bold" style={{ color: isToday ? RED_D : "var(--ink)" }}>{dayLabels[day]}</span>
                {isToday && <span className="text-[9.5px] font-bold px-1.5 py-0.5 rounded-full text-white" style={{ background: RED }}>{t("today_badge")}</span>}
              </div>
              {dayGroups.length === 0 ? (
                <div className="px-3 py-2.5 rounded-xl text-[12px] opacity-40" style={{ background: "var(--surface-soft)" }}>{t("no_lessons_day")}</div>
              ) : (
                <div className="space-y-1.5">
                  {dayGroups.sort((a, b) => (a.start || "").localeCompare(b.start || "")).map((g) => {
                    const [c1] = courseColor(g.course);
                    return (
                      <div key={g.id} className="flex items-center gap-3 p-3 rounded-2xl" style={{ background: isToday ? "var(--soft-yellow-bg-2)" : "var(--surface)", border: `1px solid ${isToday ? "var(--soft-yellow-border)" : "var(--line)"}` }}>
                        <div className="text-center shrink-0 w-12">
                          <div className="text-[13px] font-extrabold" style={{ color: c1 }}>{g.start}</div>
                          <div className="text-[9.5px] opacity-45">{g.end}</div>
                        </div>
                        <div className="w-1 self-stretch rounded-full shrink-0" style={{ background: c1 }} />
                        <div className="min-w-0 flex-1">
                          <div className="text-[13.5px] font-semibold truncate">{g.name}</div>
                          <div className="text-[11px] opacity-50 flex items-center gap-1 mt-0.5"><MapPin size={10} />{g.room}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })
      )}
    </div>
  );
}

function FinanceTab({ student, t, lang }) {
  const locale = LOCALE_OF[lang] || "ru-RU";
  const hasDebt = (student.debt || 0) > 0;
  const currency = lang === "ru" ? "сум" : lang === "uz" ? "so'm" : "UZS";
  return (
    <div className="space-y-3">
      <div className="rounded-3xl p-5 text-white relative overflow-hidden" style={{ background: hasDebt ? `linear-gradient(135deg, ${RED}, ${RED_D})` : `linear-gradient(135deg, ${GREEN}, ${GREEN_D})` }}>
        <div className="absolute -right-6 -top-6 w-28 h-28 rounded-full" style={{ background: "rgba(255,255,255,0.08)" }} />
        <p className="text-[11px] font-medium opacity-85 uppercase tracking-wide flex items-center gap-1.5"><Wallet size={13} />{hasDebt ? t("debt_label") : t("no_debt")}</p>
        <div className="text-[26px] font-extrabold mt-1">{fmt(student.debt || 0)} <span className="text-[13px] font-medium opacity-80">{currency}</span></div>
        {student.discount > 0 && (
          <div className="text-[11.5px] font-semibold mt-2 px-2.5 py-1 rounded-full inline-flex items-center gap-1" style={{ background: "rgba(255,255,255,0.2)" }}><PartyPopper size={12} /> {t("discount_label", { pct: student.discount })}</div>
        )}
        {(student.prepaidCredit || 0) > 0 && (
          <div className="text-[11.5px] font-semibold mt-2 px-2.5 py-1 rounded-full inline-flex items-center gap-1" style={{ background: "rgba(255,255,255,0.2)" }}><PiggyBank size={12} /> {t("credit_note", { sum: fmt(student.prepaidCredit) })}</div>
        )}
      </div>

      <Card className="p-4">
        <h3 className="text-[13.5px] font-bold mb-2.5">{t("month_breakdown")}</h3>
        {(student.monthlyDebts || []).length === 0 ? (
          <EmptyState text={t("no_finance_data")} icon={Receipt} />
        ) : (
          <div className="space-y-1.5">
            {[...student.monthlyDebts].sort((a, b) => b.month.localeCompare(a.month)).map((md) => (
              <div key={md.month} className="flex items-center justify-between text-[12.5px] px-3 py-2 rounded-xl" style={{ background: "var(--surface-soft)" }}>
                <span className="capitalize">{new Date(md.month + "-01").toLocaleDateString(locale, { month: "long", year: "numeric" })}</span>
                <span className="font-semibold">{fmt(md.amount)} {currency}</span>
              </div>
            ))}
          </div>
        )}
      </Card>

      <Card className="p-4">
        <h3 className="text-[13.5px] font-bold mb-2.5">{t("recent_payments")}</h3>
        {(student.payments || []).length === 0 ? (
          <EmptyState text={t("no_payments_yet")} icon={CreditCard} />
        ) : (
          <div className="space-y-1.5">
            {[...student.payments].sort((a, b) => new Date(b.date) - new Date(a.date)).map((p, i) => (
              <div key={i} className="flex items-center justify-between text-[12.5px]">
                <span className="opacity-55 mono">{ruDate(p.date, locale)}</span>
                <span className="font-semibold" style={{ color: GREEN_D }}>+{fmt(p.amount)} {currency}</span>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}

function SingleGroupRating({ group, student, t }) {
  const list = group.students || [];
  const myIndex = list.findIndex((m) => m.id === student.id);
  // Место в рейтинге ИМЕННО в этой группе — своя запись в памяти телефона на каждую группу
  // отдельно (иначе смена места в одном предмете перепутывалась бы со сменой в другом).
  const [rankChange] = useState(() => {
    if (myIndex < 0) return null;
    try {
      const key = `gu_last_rank_${student.id}_${group.groupId}`;
      const prevRaw = localStorage.getItem(key);
      localStorage.setItem(key, String(myIndex));
      if (prevRaw === null) return null;
      const prevRank = Number(prevRaw);
      if (prevRank === myIndex) return "same";
      return prevRank > myIndex ? "up" : "down";
    } catch { return null; }
  });
  const podiumBg = ["linear-gradient(135deg,#FCD34D,#F59E0B)", "linear-gradient(135deg,#D1D5DB,#9CA3AF)", "linear-gradient(135deg,#FCA5A5,#EA580C)"];
  return (
    <div className="space-y-3">
      <div className="rounded-3xl p-5 text-white text-center" style={{ background: `linear-gradient(135deg, ${GOLD}, #B45309)` }}>
        <Trophy size={26} className="mx-auto" />
        <h2 className="text-[16px] font-bold mt-1">{group.groupName}</h2>
        <p className="text-[12px] opacity-85 mt-0.5">{group.course}</p>
        {rankChange && rankChange !== "same" && (
          <div className="inline-flex items-center gap-1 mt-2 px-2.5 py-1 rounded-full text-[11px] font-bold" style={{ background: "rgba(255,255,255,0.2)" }}>
            {rankChange === "up" ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
            {rankChange === "up" ? t("rank_up") : t("rank_down")}
          </div>
        )}
      </div>
      {list.length === 0 ? (
        <EmptyState text={t("rating_empty")} icon={Users} />
      ) : (
        <Card className="p-2">
          {list.map((m, i) => {
            const isMe = m.id === student.id;
            return (
              <div key={m.id} className="flex items-center gap-3 px-2.5 py-2.5 rounded-2xl" style={{ background: isMe ? RED_L : "transparent" }}>
                <div className="w-7 text-center shrink-0">
                  {i < 3 ? (
                    <div className="w-7 h-7 rounded-full flex items-center justify-center text-[13px] font-bold text-white mx-auto" style={{ background: podiumBg[i] }}>{i + 1}</div>
                  ) : (
                    <span className="text-[13px] font-semibold opacity-40">{i + 1}</span>
                  )}
                </div>
                <Avatar name={m.name} size={36} avatarUrl={m.avatarUrl} />
                <div className="flex-1 min-w-0">
                  <div className="text-[13.5px] font-semibold truncate" style={{ color: isMe ? RED_D : INK }}>{m.name}{isMe && t("you_suffix")}</div>
                  {m.avgGrade !== null && m.avgGrade !== undefined && (
                    <div className="text-[11px] opacity-50 mt-0.5">{t("avg_grade_line", { value: m.avgGrade })}</div>
                  )}
                </div>
                <div className="text-[13.5px] font-bold px-2.5 py-1 rounded-full shrink-0 flex items-center gap-1" style={{ background: "var(--soft-yellow-bg)", color: "var(--soft-yellow-fg)" }}><CoinsIcon size={12} />{m.coins} GC</div>
              </div>
            );
          })}
        </Card>
      )}
    </div>
  );
}
function RatingTab({ student, t }) {
  const ratingByGroup = student.ratingByGroup || [];
  const [activeGroupId, setActiveGroupId] = useState(ratingByGroup[0]?.groupId || "");
  if (ratingByGroup.length === 0) return <EmptyState text={t("rating_no_group")} icon={Trophy} />;
  const activeGroup = ratingByGroup.find((g) => g.groupId === activeGroupId) || ratingByGroup[0];
  return (
    <div className="space-y-3">
      {ratingByGroup.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {ratingByGroup.map((g) => (
            <button
              key={g.groupId}
              onClick={() => { haptic("light"); setActiveGroupId(g.groupId); }}
              className="shrink-0 px-3.5 py-2 rounded-full text-[12.5px] font-semibold transition-colors"
              style={{ background: activeGroup.groupId === g.groupId ? RED : "var(--surface-soft)", color: activeGroup.groupId === g.groupId ? "#fff" : "var(--ink)" }}
            >
              {g.groupName}
            </button>
          ))}
        </div>
      )}
      <SingleGroupRating group={activeGroup} student={student} t={t} />
    </div>
  );
}

/* -------------------------------- Магазин -------------------------------- */
function ShopTab({ student, shopItems, onRedeem, redeeming, t, lang }) {
  const locale = LOCALE_OF[lang] || "ru-RU";
  const [confirmId, setConfirmId] = useState(null);
  const [showCoinsInfo, setShowCoinsInfo] = useState(false);
  const sorted = [...shopItems].sort((a, b) => (student.coins >= a.cost) === (student.coins >= b.cost) ? a.cost - b.cost : (student.coins >= a.cost ? -1 : 1));
  const orders = [...(student.myOrders || [])].sort((a, b) => new Date(b.date) - new Date(a.date));
  return (
    <div className="space-y-3">
      <div className="rounded-3xl p-5 text-white flex items-center justify-between" style={{ background: `linear-gradient(135deg, ${RED}, ${RED_D})` }}>
        <div>
          <p className="text-[11px] font-medium opacity-80 uppercase tracking-wide">{t("your_balance")}</p>
          <h2 className="text-[26px] font-extrabold mt-0.5">{student.coins} <span className="text-[15px] font-semibold opacity-90">GC</span></h2>
        </div>
        <div className="flex flex-col items-center gap-1.5">
          <CoinsIcon size={30} className="opacity-90" />
          <button onClick={() => setShowCoinsInfo(true)} className="anim-info-pulse w-8 h-8 rounded-full flex items-center justify-center shrink-0 active:scale-90 transition-transform" style={{ background: "#fff", boxShadow: "0 2px 6px rgba(0,0,0,0.2)" }}>
            <Info size={17} strokeWidth={2.5} style={{ color: RED_D }} />
          </button>
        </div>
      </div>
      {showCoinsInfo && <CoinsInfoPopup onClose={() => setShowCoinsInfo(false)} t={t} />}
      {(() => {
        const nextItem = [...shopItems].filter((i) => i.cost > student.coins).sort((a, b) => a.cost - b.cost)[0];
        if (!nextItem) return null;
        const pct = Math.min(100, Math.round((student.coins / nextItem.cost) * 100));
        return (
          <Card className="p-4">
            <div className="flex items-center justify-between text-[12.5px]">
              <span className="opacity-60">{t("next_reward_label")}</span>
              <span className="font-bold">{nextItem.name}</span>
            </div>
            <div className="h-2.5 rounded-full mt-2 overflow-hidden" style={{ background: "var(--surface-soft)" }}>
              <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, background: `linear-gradient(90deg, ${GOLD}, #B45309)` }} />
            </div>
            <div className="text-[11px] opacity-50 mt-1.5">{t("coins_left_to_go", { n: nextItem.cost - student.coins })}</div>
          </Card>
        );
      })()}
      {shopItems.length === 0 ? (
        <EmptyState text={t("shop_empty")} icon={ShoppingBag} />
      ) : (
        <div className="grid grid-cols-2 gap-3">
          {sorted.map((item, i) => {
            const enough = student.coins >= item.cost;
            const missing = item.cost - student.coins;
            const colors = [["var(--soft-red-bg)", RED], ["var(--soft-blue-bg)", BLUE], ["var(--soft-yellow-bg)", "#B45309"], ["var(--soft-green-bg)", GREEN_D], ["var(--soft-purple-bg)", PURPLE]];
            const [bg, fg] = colors[i % colors.length];
            const confirming = confirmId === item.id;
            return (
              <div key={item.id} className="rounded-2xl overflow-hidden relative" style={{ background: "var(--surface)", boxShadow: "0 1px 3px rgba(26,26,23,0.07)" }}>
                <div className="aspect-square flex items-center justify-center relative" style={{ background: bg, opacity: enough ? 1 : 0.6 }}>
                  {item.image ? (
                    <img src={item.image} alt="" className="w-full h-full object-cover" onError={(e) => { e.target.style.display = "none"; }} />
                  ) : (
                    <Gift size={32} style={{ opacity: 0.55 }} />
                  )}
                </div>
                <div className="p-2.5">
                  <div className="text-[12.5px] font-semibold leading-tight line-clamp-2" style={{ minHeight: 32 }}>{item.name}</div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-[13px] font-extrabold px-2 py-1 rounded-full" style={{ background: bg, color: fg }}>{item.cost} GC</span>
                  </div>
                  {!enough && <div className="text-[10px] font-medium mt-1.5" style={{ color: "#9C9A90" }}>{t("missing_gc", { sum: missing })}</div>}
                  {enough && (
                    confirming ? (
                      <button
                        onClick={() => { onRedeem(item.id); setConfirmId(null); }}
                        disabled={redeeming}
                        className="w-full mt-2.5 text-[12.5px] font-bold py-3 rounded-xl text-white active:scale-95 transition-transform"
                        style={{ background: RED_D, opacity: redeeming ? 0.6 : 1 }}
                      >
                        {redeeming ? "…" : t("buy_confirm")}
                      </button>
                    ) : (
                      <button onClick={() => setConfirmId(item.id)} className="w-full mt-2.5 text-[12.5px] font-bold py-3 rounded-xl text-white active:scale-95 transition-transform" style={{ background: RED }}>
                        {t("buy")}
                      </button>
                    )
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
      <p className="text-[11px] opacity-40 text-center px-4">{t("shop_hint")}</p>

      {orders.length > 0 && (
        <Card className="p-4">
          <h3 className="text-[14px] font-bold mb-2.5 flex items-center gap-1.5"><ShoppingBag size={16} />{t("my_orders")}</h3>
          <div className="space-y-1.5">
            {orders.map((o) => (
              <div key={o.id} className="flex items-center justify-between px-3 py-2.5 rounded-xl" style={{ background: PAPER }}>
                <div className="min-w-0">
                  <div className="text-[12.5px] font-medium truncate">{o.itemName}</div>
                  <div className="text-[10.5px] opacity-45 mt-0.5">{ruDate(o.date, locale)} · {o.cost} GC</div>
                </div>
                {o.status === "fulfilled" ? (
                  <span className="shrink-0 text-[10.5px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1" style={{ background: "var(--soft-green-bg)", color: GREEN_D }}><CheckCircle2 size={11} />{t("order_done")}</span>
                ) : (
                  <span className="shrink-0 text-[10.5px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1" style={{ background: "var(--soft-yellow-bg)", color: "var(--soft-yellow-fg)" }}><Clock size={11} />{t("order_pending")}</span>
                )}
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}

/* ------------------------------ Публичная оферта ------------------------------ */
// Текст оферты (русский и узбекский) — из документов центра, слово в слово. Если текст когда-нибудь
// поменяется: замените OFFER_DOCS и поставьте новую дату в OFFER_VERSION — тогда приложение снова
// попросит каждого ученика (родителя) прочитать и принять оферту.
// Согласие сохраняется на сервере (mini-app-data v33): дата и время, версия, язык документа, Telegram.
const OFFER_VERSION = "2026-12-09"; // 9 декабря: в таблицу тарифов добавлены курсы китайского, немецкого и корейского
const OFFER_LOCAL_KEY = "gu_offer_ok";
const OFFER_DOCS = {
  ru: [
    {"h":"ПУБЛИЧНАЯ ОФЕРТА","lv":1},
    {"h":"Об оказании образовательных услуг по языковым курсам (включая детские направления и профессиональным курсам)","lv":1},
    {"h":"Термины и определения."},
    {"r":[["Оферта",1],[" — предложение о заключении договора. Договор заключается путем безусловного принятия оферты (акцепта).",0]]},
    {"r":[["Акцепт оферты",1],[" — полное и безоговорочное принятие условий настоящей Оферты путем совершения действий, указанных в пункте 1.3 настоящей Оферты. Акцепт оферты влечет заключение Договора.",0]]},
    {"r":[["Исполнитель / Учебный центр",1],[" — юридическое лицо, оказывающее образовательные услуги на основании лицензии ",0],["№ X-174234",1],[" от ",0],["25.02.2026",1]]},
    {"r":[["Обучающийся / Заказчик",1],[" — физическое лицо, принявшее условия настоящей Оферты (акцептовавшее её), а также обучающееся английскому языку на курсах, организованных Исполнителем, являясь конечным потребителем услуг.",0]]},
    {"r":[["GlobalUp.uz — Pro App",1],[" — программное обеспечение учебного центра, функционирующее в формате мини-приложения (Telegram Mini App) на платформе Telegram. Приложение предназначено для организации учебного процесса, ведения занятий и обеспечения взаимодействия обучающихся с учебным центром посредством Telegram.",0]]},
    {"r":[["Курс",1],[" — процесс обучения по выброному напровлению по методике учебного центра, выбранный и подтвержденный обеими сторонами на определенный период времени.",0]]},
    {"r":[["Веб-сайт",1],[" — веб-страница учебного центра по адресу: https://globalup.uz",0]]},
    {"r":[["Placement",1],[" — бесплатная процедура определения уровня владения английским языком.",0]]},
    {"r":[["Global Up point / coin",1],[" — система баллов, созданная для поощрения обучающихся в процессе обучения.",0]]},
    {"r":[["Friend Referral Discount (Скидка за приглашение друга)",1],[" — специальная система скидок, предоставляемая учащимся, которые приглашают своих друзей на обучение в учебный центр. Скидка предоставляется при условии одновременного обучения обоих учеников на курсах, организованных учебным центром.",0]]},
    {"r":[["Family Discount (Семейная скидка)",1],[" — специальная система скидок, предоставляемая двум или более членам одной семьи (братьям, сёстрам), одновременно обучающимся на курсах, организованных учебным центром. Скидка направлена на поддержку семей и создание более выгодных условий для совместного обучения.",0]]},
    {"r":[["Учебный центр «Global Up»",1],[" — здание, оснащенное всем необходимым для учебного процесса.",0]]},
    {"h":"1.ОБЩИЕ ПОЛОЖЕНИЯ"},
    {"p":"1.1. В соответствии с Гражданским кодексом Республики Узбекистан настоящий документ является официальным публичным предложением (офертой) НОУ «Vertex Unity» (далее — Учебный центр) любому физическому лицу (далее — Обучающийся / Заказчик) заключить договор на условиях, указанных в данной Оферте."},
    {"p":"1.2. Настоящая Оферта является официальным документом учебного центра, размещённым в сети Интернет на официальном сайте globalup.uz, а также доступным в мобильном приложении и официальных Telegram-каналах (группах) учебного центра. Оферта действует во всех филиалах учебного центра и распространяется на все услуги, предоставляемые учебным центром, независимо от места и способа их получения."},
    {"p":"1.3. Передача Обучающимся / Заказчиком своих персональных данных (полное имя, дата рождения, номер телефона) администрации Учебного центра считается акцептом."},
    {"p":"1.4. Оферта считается полностью и безусловно принятой (акцептованной) в случае: внесения платы за услуги; подтверждения в личном кабинете «GlobalUp.uz — Pro App» ознакомления с условиями."},
    {"p":"1.5. В соответствии с частью четвертой статьи 370 Гражданского кодекса Республики Узбекистан принятие Оферты приравнивается к заключению договора на условиях, указанных в Оферте. Путем принятия (акцепта) настоящей Оферты лицо становится Стороной данной Оферты, в дальнейшем именуемой Обучающийся / Заказчик. Учебный центр и Обучающийся / Заказчик совместно именуются Стороны, а отдельно — Сторона."},
    {"h":"2.ПРЕДМЕТ ДОГОВОРА"},
    {"p":"2.1 Внесение первоначальной оплаты означает согласие с условиями Оферты."},
    {"p":"2.2. От имени несовершеннолетних от 6 до 18 лет оферта может быть акцептована только родителями или законными представителями (опекуны, попечители и др.)."},
    {"p":"2.3. Услуги предоставляются в соответствии с методикой обучения Учебного центра, являющейся неотъемлемой частью настоящего Договора.\n\nСтоимость образовательных услуг определяется действующими тарифами Учебного центра, установленными и опубликованными в мобильном приложении «GlobalUp.uz — Pro App», а также в настоящей Публичной оферте. Оплата производится Обучающимся (Заказчиком) в соответствии с установленными тарифами.\n\nПри изменении стоимости услуг Учебный центр вправе обновлять тарифы с обязательным размещением актуальной информации в приложении и (или) в тексте Публичной оферты."},
    {"h":"3. Права и обязанности сторон"},
    {"p":"3.1. Права и обязанности Учебного центра"},
    {"p":"3.1.1. Организовать и обеспечить оказание услуг, указанных в п. 2.1."},
    {"p":"3.1.2. По итогам тестирования переводить обучающегося на следующий уровень / оставлять на текущем / отказывать в дальнейшем обучении и расторгать договор в одностороннем порядке."},
    {"p":"3.1.3. Учебный центр имеет право ограничить доступ к занятиям и личному кабинету обучающегося / заказчика, не осуществившего оплату за обучение в установленный"},
    {"p":"В случае отстранения обучающегося / заказчика от занятий, при условии, что он произведет оплату и выразит желание продолжить пользование услугами Учебного центра, последний предпримет усилия для возвращения его в группу, в которой он обучался до отстранения.\nОднако, если в указанной группе отсутствуют свободные места или существует вероятность того, что обучающийся не сможет освоить пропущенный материал,\nУчебный центр вправе закрепить его за другой группой."},
    {"p":"3.1.4. Без согласия обучающегося заменять преподавателя на весь период обучения или на отдельные занятия."},
    {"p":"3.1.5. Отказывать в замене преподавателя по просьбе обучающегося."},
    {"p":"3.1.6. Менять расписание, состав групп и филиал проведения занятий по согласованию с обучающимся; менять аудитории — по своему усмотрению."},
    {"p":"3.1.7. При количестве менее 6 человек в группе объединять или расформировывать группы."},
    {"p":"3.1.8. В случае, если Обучающийся / Заказчик пропускает занятия, Учебный центр не осуществляет транзакции по переводу, внесенной им оплаты за пропущенные занятия в пользу другого лица."},
    {"p":"3.1.9 Использовать сертификаты IELTS в рекламных целях."},
    {"p":"3.1.10. Самостоятельно определять методы обучения, формы и периодичность проверки знаний."},
    {"p":"3.1.11. В случае, если Обучающийся / Заказчик в течение срока действия настоящей Оферты нарушит закон, условия настоящей Оферты или общепринятые нормы поведения, Учебный центр вправе отстранить его от занятий и/или ограничить доступ к личному кабинету."},
    {"p":"3.1.12. Если в ходе образовательного процесса будет доказано посредством свидетельских показаний и иных доказательств, что Обучающийся / Заказчик оскорбил сотрудников Учебного центра или других обучающихся устно или письменно, Учебный центр имеет право отстранить его от занятий и/или ограничить доступ к личному кабинету."},
    {"p":"3.1.13. Если в ходе обучения Обучающийся / Заказчик трижды получает неудовлетворительный результат на итоговых экзаменах, и причиной неудовлетворительного результата признается недостаточное усердие обучающегося, договор, заключенный с обучающимся, может быть расторгнут сроком на один год, и он может быть отстранен от занятий на этот же срок."},
    {"p":"3.1.14. Учебный центр вправе вносить изменения в настоящую Публичную Оферту.\nВнесенные изменения считаются вступившими в силу с момента их опубликования в составе текста Публичной Оферты и не распространяются на ранее заключенные договоры.\nПри заключении новых договоров или обновлении ранее заключённых договоров после внесения изменений такие изменения считаются неотъемлемой частью договора."},
    {"p":"3.1.15. Обучающийся / Заказчик обязуется предоставить Учебному центру данные Face ID в целях подтверждения своей личности."},
    {"p":"3.1.16. В случае, если Обучающийся / Заказчик не выполняет заданное домашнее задание в установленный срок, он может быть отстранён от участия в учебном процессе до полного выполнения данного задания. Если данная ситуация повторяется 3 (три) раза в течение одного уровня обучения, Учебный центр оставляет за собой право полностью отстранить учащегося от группы."},
    {"h":"3.2. Права и обязанности Обучающегося / Заказчика"},
    {"p":"3.2.1. До заключения Договора и внесения оплаты ознакомиться с содержанием и условиями Оферты, а также с ценами на услуги Учебного центра, размещенными на сайте globalup.uz"},
    {"p":"3.2.2. Внесение первоначальной оплаты означает согласие с условиями Оферты."},
    {"p":"3.2.3. Обучающийся / Заказчик обязан произвести оплату за учебные занятия не позднее 5-го числа каждого месяца."},
    {"p":"3.2.4. Выполнять домашние задания, присутствовать на занятиях согласно утвержденному расписанию."},
    {"p":"3.2.5. Не распространять в коммерческих и некоммерческих целях учебные материалы (бумажные, электронные и др.), не создавать на их основе коммерческих продуктов, использовать их только для личного обучения."},
    {"p":"3.2.6. При переводе в другую группу в случае расформирования прежней — оплачивать обучение и продолжать занятия в новой группе."},
    {"p":"3.2.7. Обучающийся / Заказчик обязуется соблюдать «Правила обучения на курсах английского языка» (указанные в Приложении 2)."},
    {"p":"3.2.8. Не передавать учебно-методические материалы и доступ к учебному процессу третьим лицам."},
    {"p":"3.2.9. По первому требованию Учебного центра Обучающийся / Заказчик обязан возместить в полном объёме любой материальный ущерб, причиненный им имуществу Учебного центра."},
    {"p":"3.2.10. Обучающийся / Заказчик обязан соблюдать на территории Учебного центра общепринятые нормы поведения.\nЗапрещается: громко слушать музыку, смотреть видео и фильмы, создавать шум, а также употреблять табачные и алкогольные изделия на территории Учебного центра."},
    {"p":"3.2.11. Обучающийся / Заказчик имеет право пользоваться имуществом Учебного центра в целях проведения учебных занятий."},
    {"p":"3.2.12. Обучающийся / Заказчик имеет право обращаться к сотруднику Учебного центра по вопросам, связанным с учебным процессом."},
    {"p":"3.2.13. Обучающийся / Заказчик имеет право получать полную и достоверную информацию об оценке знаний и навыков, а также о критериях такой оценки."},
    {"p":"3.1.14. Учебный центр вправе вносить изменения в настоящую Публичную Оферту.\nВнесенные изменения считаются вступившими в силу с момента их опубликования в составе текста Публичной Оферты и не распространяются на ранее заключенные договоры.\nПри заключении новых договоров или обновлении ранее заключённых договоров после внесения изменений такие изменения считаются неотъемлемой частью договора."},
    {"p":"3.1.15. Обучающийся / Заказчик обязуется предоставить Учебному центру данные Face ID в целях подтверждения своей личности."},
    {"p":"3.1.16. В случае, если Обучающийся / Заказчик не выполняет заданное домашнее задание в установленный срок, он может быть отстранён от участия в учебном процессе до полного выполнения данного задания. Если данная ситуация повторяется 3 (три) раза в течение одного уровня обучения, Учебный центр оставляет за собой право полностью отстранить учащегося от группы."},
    {"h":"4.Стоимость услуг и порядок расчётов"},
    {"p":"4.1. Стоимость услуг указана в прайс-листе (Приложение 1) в UZS (суммах).\n\n4.2. Оплата за 12 занятий должна производиться авансом не позднее 5-го числа каждого месяца."},
    {"p":"В отдельные месяцы, в зависимости от продолжительности календарного месяца, количество занятий может составлять 13-14, и за такие дополнительные занятия плата не взимается."},
    {"p":"4.3. Обучающийся / Заказчик производит оплату за услуги, указанные в пункте 5.7 настоящего договора."},
    {"p":"4.4. После первого занятия, на основании результатов определения уровня Обучающегося / Заказчика, ежемесячная оплата за первый месяц обучения распределяется пропорционально количеству оставшихся до конца месяца занятий и оплачивается в соответствии с этим расчётом."},
    {"p":"4.5. Оплата за пропущенные Обучающимся / Заказчиком занятия не возвращается."},
    {"p":"4.6. Оплата за услуги может производиться в наличной и безналичной форме (с использованием банковской карты, онлайн-приложений для оплаты или путем\nбанковского перевода)."},
    {"p":"В случае оплаты путем банковского перевода соответствующие подтверждающие документы должны быть предоставлены Обучающимся / Заказчиком в течение 2 (двух) дней с момента осуществления платежа."},
    {"p":"4.7. В случае, указанном в пункте 3.1.4, Учебный центр считается исполнившим свои обязательства, а оплата за проведенные занятия засчитывается в полном объёме."},
    {"p":"4.8. Обучающийся / Заказчик имеет право бесплатно посещать до трех пробных занятий."},
    {"p":"Если после пробного занятия группа окажется подходящей и Обучающийся / Заказчик выразит желание продолжить обучение, оплачивается только последнее пробное занятие.\nВ случае, если пробное занятие не устроило Обучающегося / Заказчика, плата за посещенное пробное занятие не взимается."},
    {"p":"4.9. Обучающийся/Заказчик обязан сохранять все чеки и квитанции об оплате услуг на протяжении всего периода обучения. В случае возникновения спора по вопросам оплаты, при невозможности предоставить подтверждающий чек, Учебный центр вправе не засчитывать данный платёж."},
    {"h":"5. Общие положения"},
    {"p":"5.1. Если учебные занятия совпадают с официальными праздничными днями, установленными законодательством Республики Узбекистан, либо доступ в здание\nучебного центра временно ограничен, занятия в эти дни не проводятся."},
    {"p":"Пропущенные занятия компенсируются в последующих месяцах за счет увеличения их количества свыше 12."},
    {"p":"В случае, если обучающийся со следующего месяца не продолжает обучение, сумма. уплаченная за отмененные занятия, возвращается ему в полном объёме."},
    {"p":"5.2. Учебный центр проводит 12 занятий в месяц продолжительностью 60 минут каждое, в группе численностью до 12 человек."},
    {"p":"5.3. Если Обучающийся / Заказчик пропустил определённое количество занятий и желает продолжить обучение, с него взимается плата в полном объеме за 12 занятий."},
    {"p":"Кроме того, если Обучающийся / Заказчик не предупредил колл-центр или администрацию учебного центра по телефону (+998 33 200 20 90) о намерении прекратить обучение до окончания срока оплаты, взимается плата за 3 занятия в начале"},
    {"p":"5.4. Клиент / обучающийся обязан оплачивать занятие за место, закрепленное за ним в группе.\nКлиент считается занимающим место в группе в следующих случаях:\nСлучай 1: если обучающийся прекращает обучение в начале месяца и не уведомляет об этом учебный центр, он считается занимающим место в группе в течение 3 занятий и обязан оплатить эти занятия."},
    {"p":"Случай 2: если обучающийся посещает одно из трёх первых занятий месяца и затем прекращает обучение без уведомления учебного центра, он считается занимающим место в группе в течение 3 занятий и обязан оплатить эти занятия."},
    {"p":"Случай 3: если обучающийся в начале месяца пропускает определенное количество занятий и уведомляет учебный центр о намерении прекратить обучение, он обязан оплатить занятия, место на которых он занимал в группе до момента уведомления."},
    {"p":"5.5. После осуществления оплаты Учебный центр бесплатно предоставляет"},
    {"p":"Обучающемуся / Заказчику одну книгу и одну тетрадь для использования на занятиях."},
    {"p":"В случае утраты или приведения этих материалов в непригодное состояние в течение курса обучающийся может приобрести новые экземпляры за дополнительную плату."},
    {"p":"5.6. По запросу обучающегося / заказчика и вне рамок основных занятий Учебный центр бесплатно предоставляет дополнительного преподавателя (support teacher) для повышения уровня успеваемости."},
    {"p":"Эти дополнительные занятия назначаются по взаимной договорённости сторон и при совпадении времени через приложение «GlobalUp.uz — Pro App»."},
    {"p":"5.7. Продолжительность каждого уровня составляет 38 занятий и завершается двухдневным итоговым экзаменом."},
    {"p":"5.8. Если заказанный через приложение GlobalUp.uz — Pro App товар не будет получен в кассе филиала в течение одного месяца, заказ аннулируется, а потраченные на покупку монеты (coins) возврату не подлежат."},
    {"h":"6. Прочнее условия"},
    {"p":"6.1. Исполнитель не несёт ответственности перед Заказчиком / Обучающимся в следующих случаях:"},
    {"p":"6.1.1. Если неудовлетворительные результаты курса являются следствием вины Обучающегося / Заказчика (непосещение занятий, невыполнение домашних заданий. несоблюдение учебной программы и т.д.)."},
    {"p":"6.1.2. Если ненадлежащее исполнение обязательств произошло не по вине Учебного центра."},
    {"p":"6.1.3. Если ненадлежащее исполнение обязательств произошло по вине Обучающегося / Заказчика."},
    {"p":"6.1.4. При возникновении форс-мажорных обстоятельств."},
    {"p":"6.2. Учебный центр вправе отказать Обучающемуся / Заказчику в предоставлении услуг по настоящей Публичной оферте в следующих случаях:"},
    {"p":"6.2.1. При неоднократном нарушении обязательств, предусмотренных настоящей офертой, что затрудняет выполнение обязательств Учебным центром и нарушает права и законные интересы других обучающихся и сотрудников Учебного центра."},
    {"p":"6.2.2. При нарушении сроков оплаты, установленных Публичной офертой."},
    {"p":"6.2.3. Стороны обязуются незамедлительно уведомлять друг друга о возникших обстоятельствах, препятствующих исполнению условий настоящей Публичной оферты, с целью своевременного принятия необходимых мер."},
    {"p":"6.2.4. К договору прилагаются:\nПриложение Nº 1 «Стоимость услуг»\nПриложение Nº 2 «Правила обучения на курсах английского языка»;\nПриложение Nº 3 «Порядок накопления и использования Global Up points / coins»."},
    {"h":"7. Форс-мажор"},
    {"p":"7.1. Стороны освобождаются от ответственности частичное или полное неисполнение обязательств по настоящему Договору, если это явилось следствием обстоятельств непреодолимой силы, включая пожары, землетрясения, эпидемии и пандемии, военные действия и другие события, которые напрямую повлияли на исполнение настоящего Договора."},
    {"p":"7.2. Сторона, для которой стало невозможным исполнение своих обязательств по настоящему Договору, обязана в течение десяти дней уведомить другую сторону о наступлении и прекращении указанных выше обстоятельств."},
    {"h":"8. Срок действия Публичной оферты и порядок сдачи-приемки оказанных услуг"},
    {"p":"8.1. Обучающийся / Заказчик гарантирует, что все условия настоящей Публичной оферты ему понятны и принимает их полностью и без каких-либо иных условий."},
    {"p":"8.2. Договор вступает в силу с момента его заключения (акцепта оферты) и действует до полного исполнения Сторонами своих обязательств."},
    {"p":"8.3. Настоящая Публичная оферта заключается на неопределенный срок в рамках вышеуказанных целей."},
    {"p":"8.4. При расторжении договора-оферты акт о расторжении договора не составляется и сторонами не подписывается."},
    {"p":"8.5. По завершении оказания услуг по обучению английскому языку акт об оказанных услугах не составляется и не подписывается. Приемка услуг осуществляется без подписания акта приемки.\nЕсли в течение десяти календарных дней после окончания последнего оплаченного занятия Обучающийся / Заказчик не сообщит в колл-центр (+998 33 200 20 90) об обоснованных возражениях по качеству проведённых занятий, услуги считаются оказанными надлежащим образом и полностью принятыми Заказчиком."},
    {"p":"8.6. Все споры и разногласия, которые могут возникнуть в процессе исполнения настоящей Публичной оферты, разрешаются Сторонами путем переговоров."},
    {"p":"В случае невозможности урегулирования споров путем переговоров они подлежат разрешению в соответствии с действующим законодательством Республики Узбекистан."},
    {"h":"9. Реквизиты"},
    {"r":[["НОУ «Vertex Unity»",1],[" — юридическое лицо, оказывающее образовательные услуги на основании лицензии № X-174234 от 25.02.2026\n",0],["Юридический адрес:",1],[" город Чирчик, улица Умид, дом 26/1\n",0],["ИНН:",1],[" 311 546 460\n",0],["ОКЭД",1],[" (ОКОНХ): 85590\n",0],["Тел.:",1],[" +998 33 200 20 90\n",0],["Директор:",1],[" Хабибуллин Э. М.",0]]},
    {"h":"Приложение 1"},
    {"tb":[["Тарифы для обучающихся в возрасте до 12 лет"],["Название тарифа","Количество студентов в группе","Количество занятие","Стоимость одного занятия (UZS)","Стоимость полного месяца обучения (UZS)"],["3 раза в неделю","10 ± 2","12","32 000","384 000"],["2 раза в неделю","10 ± 2","8","47 500","380 000"],["Индивидуальные занятия","1","12","65 000","780 000"],["Тарифы для обучающихся в возрасте от 12 лет"],["Название тарифа","Количество студентов в группе","Количество занятие","Стоимость одного занятия (UZS)","Стоимость полного месяца обучения (UZS)"],["3 раза в неделю","10 ± 2","12","40 000","480 000"],["2 раза в неделю","10 ± 2","8","60 000","480 000"],["Индивидуальные занятия","1","12","85 000","1 020 000"],["Тарифы профессиональных направлений"],["Название тарифа","Количество студентов в группе","Количество занятие","Стоимость одного занятия (UZS)","Стоимость полного месяца обучения (UZS)"],["3 раза в неделю","10 ± 2","12","100 000","1 200 000"],["Индивидуальные занятия","10 ± 2","12","300 000","3 600 000"],["Тариф для курсов китайского, немецкого и корейского языков"],["Название тарифа","Количество студентов в группе","Количество занятие","Стоимость одного занятия (UZS)","Стоимость полного месяца обучения (UZS)"],["3 раза в неделю","10 ± 2","12","45 000","540 000"]]},
    {"h":"Приложение 2"},
    {"h":"ПРАВИЛА ОБУЧЕНИЯ НА ОБРАЗОВАТЕЛЬНЫХ КУРСАХ НОУ «Vertex Unity» (Global Up)"},
    {"r":[["1. Определение уровня\n",1],["\n1.1. Для определения уровня знаний Обучающегося Исполнитель вправе провести предварительное тестирование, собеседование или иную проверку знаний.\n\n1.2. По результатам проверки Исполнитель определяет уровень подготовки Обучающегося и распределяет его в соответствующую учебную группу.\n\n ",0],["2. Переход на следующий этап",1],["\n\n2.1. По завершении этапа обучения Исполнитель вправе провести итоговое тестирование, экзамен или иную проверку знаний.\n\n2.2. Переход на следующий этап осуществляется при достижении Обучающимся установленных Исполнителем критериев успеваемости.\n\n2.3. Если Обучающийся не достиг необходимого результата, Исполнитель вправе рекомендовать повторное обучение или дополнительные занятия за отдельную плату согласно действующим тарифам.\n\n2.4. При неявке на экзамен без уважительной причины порядок повторной сдачи определяется Исполнителем.\n\n",0],[" 3. Успеваемость и сертификаты",1],["\n\n3.1. Исполнитель вправе контролировать посещаемость, выполнение домашних заданий и результаты обучения.\n\n3.2. По окончании курса Обучающемуся может быть выдан сертификат Учебного центра при выполнении установленных требований и успешном завершении программы.\n\n3.3. Условия выдачи сертификатов и критерии оценки определяются Исполнителем отдельно для каждого образовательного направления.\n\n3.4. Сертификат Учебного центра не является государственным документом об образовании или международным сертификатом",0]]},
    {"r":[["4. Связь с родителями",1],["\n\n4.1. Несовершеннолетние Обучающиеся обязаны предоставить контактные данные родителей или законных представителей.\n\n4.2. Родители или законные представители могут обращаться к Исполнителю по вопросам посещаемости, оплаты, успеваемости и организации обучения через администрацию Учебного центра.\n\n",0],[" 5. Возрастные ограничения",1],["\n\n5.1. Минимальный возраст Обучающихся определяется условиями соответствующей образовательной программы и правилами зачисления Учебного центра.\n\n",0],[" 6. Учебные материалы",1],["\n\n6.1. Учебные материалы и литература предоставляются Обучающимся в соответствии с условиями выбранного курса.\n\n6.2. Необходимость приобретения учебников, пособий и дополнительных материалов определяется Исполнителем отдельно для каждого курса.\n\n",0],[" 7. Правила поведения в Учебном центре",1],["\n\n7.1. Обучающийся обязан:\n\nСвоевременно приходить на занятия и иметь необходимые учебные материалы.\nСоблюдать дисциплину и не мешать проведению занятий.\nПоддерживать чистоту и порядок в Учебном центре.\nБережно относиться к имуществу Учебного центра.\nСоблюдать указания преподавателей и администрации.\n\n7.2. Обучающемуся запрещается:\n\nПосещать занятия в состоянии алкогольного, наркотического или токсического опьянения.\nОтвлекать преподавателя и других Обучающихся во время занятий.\nПосещать служебные помещения без разрешения администрации.\nОсуществлять аудио- и видеозапись занятий без предварительного согласия Исполнителя и участников записи.\n\n7.3. В случае нарушения правил поведения Исполнитель вправе принять соответствующие меры в рамках настоящей Оферты и действующего законодательства.",0]]},
    {"h":"Приложение 3"},
    {"r":[["8. Порядок начисления и использования Global Coins",1],["\n\n8.1. Обучающийся имеет возможность накапливать виртуальные бонусные баллы ",0],["Global Coins",1],[" за учебную активность, своевременное посещение занятий, выполнение домашних заданий, участие в мероприятиях, конкурcах и других активностях, организуемых Учебным центром.\n\n8.2. Количество начисляемых Global Coins определяется Исполнителем самостоятельно в соответствии с установленными правилами и системой поощрения.\n\n8.3. Начисленные Global Coins отображаются в личном кабинете Обучающегося в мини-приложении ",0],["GlobalUp.uz — Pro App",1],[".\n\n8.4. Global Coins являются внутренними бонусными единицами Учебного центра, не являются денежными средствами и не подлежат обмену на наличные деньги или возврату.\n\n8.5. Обучающийся вправе использовать накопленные Global Coins для приобретения товаров и получения услуг, представленных во внутреннем магазине Global Up.\n\n8.6. Стоимость товаров и услуг в Global Coins устанавливается Исполнителем самостоятельно и может изменяться.\n\n8.7. Если Обучающийся не забрал приобретённый товар в течение 4 (четырёх) недель с момента уведомления о его готовности, Исполнитель вправе аннулировать заказ и списать потраченные Global Coins.\n\n8.8. Участие в мероприятиях, конкурсах, разговорных клубах, кинопоказах и других мероприятиях Global Up осуществляется на добровольной основе. Участие может быть бесплатным, платным либо доступным за Global Coins.\n\n8.9. Количество мест на мероприятиях может быть ограничено. Участие предоставляется при условии предварительной регистрации и подтверждения бронирования.\n\n8.10. Исполнитель вправе изменять правила начисления, использования и списания Global Coins, а также перечень доступных товаров и услуг с уведомлением Обучающихся через мини-приложение или другие официальные каналы связи Учебного центра.",0]]},
  ],
  uz: [
    {"h":"OMMAVIY OFERTA","lv":1},
    {"h":"Til kurslari (shu jumladan, bolalar yo‘nalishlari va kasbiy kurslar) bo‘yicha ta’lim xizmatlarini ko‘rsatish haqida","lv":1},
    {"h":"Atamalar va ta’riflar"},
    {"r":[["Oferta",1],[" — shartnoma tuzish haqidagi taklif. Shartnoma ofertani so‘zsiz qabul qilish (aksept) orqali tuziladi.",0]]},
    {"r":[["Ofertani akseptlash",1],[" — ushbu Oferta shartlarini Oferta 1.3-bandida ko‘rsatilgan harakatlarni amalga oshirish orqali to‘liq va so‘zsiz qabul qilishdir. Ofertaning akseptlanishi Shartnoma tuzilishiga olib keladi.",0]]},
    {"r":[["Ijrochi / O‘quv markazi",1],[" — 25.02.2026-yildagi X-174234-son litsenziya asosida ta’lim xizmatlarini ko‘rsatuvchi yuridik shaxs.",0]]},
    {"r":[["Ta’lim oluvchi / Buyurtmachi",1],[" — ushbu Oferta shartlarini qabul qilgan (akseptlagan), shuningdek Ijrochi tomonidan tashkil etilgan kurslarda ingliz tilini o‘rganayotgan va xizmatlarning yakuniy iste’molchisi hisoblangan jismoniy shaxs.",0]]},
    {"r":[["GlobalUp.uz",1],[" — Pro App — Telegram platformasida mini-ilova (Telegram Mini App) shaklida ishlaydigan o‘quv markazining dasturiy ta’minoti. Ilova o‘quv jarayonini tashkil etish, mashg‘ulotlarni yuritish hamda Telegram orqali ta’lim oluvchilarning o‘quv markazi bilan o‘zaro aloqasini ta’minlash uchun mo‘ljallangan.",0]]},
    {"r":[["Kurs",1],[" — o‘quv markazi metodikasi asosida tanlangan yo‘nalish bo‘yicha, tomonlar tomonidan muayyan muddatga tanlangan va tasdiqlangan ta’lim jarayoni.",0]]},
    {"r":[["Veb-sayt",1],[" — o‘quv markazining https://globalup.uz manzilidagi veb-sahifasi.",0]]},
    {"r":[["Placement",1],[" — ingliz tilini bilish darajasini aniqlash bo‘yicha bepul jarayon.",0]]},
    {"r":[["Global Up point / coin",1],[" — ta’lim oluvchilarni o‘qish jarayonida rag‘batlantirish uchun yaratilgan ballar tizimi.",0]]},
    {"r":[["Friend Referral Discount (Do‘stni taklif qilganlik uchun chegirma)",1],[" — o‘quv markaziga do‘stlarini o‘qishga taklif qilgan o‘quvchilarga taqdim etiladigan maxsus chegirma tizimi. Chegirma ikkala o‘quvchi ham o‘quv markazi tashkil etgan kurslarda bir vaqtning o‘zida tahsil olishi sharti bilan beriladi.",0]]},
    {"r":[["Family Discount (Oilaviy chegirma)",1],[" — bir oilaning ikki yoki undan ortiq a’zosi (aka-uka, opa-singillar) o‘quv markazi tashkil etgan kurslarda bir vaqtning o‘zida tahsil olganida taqdim etiladigan maxsus chegirma tizimi. Chegirma oilalarni qo‘llab-quvvatlash va birgalikda ta’lim olish uchun yanada qulay sharoitlar yaratishga qaratilgan.",0]]},
    {"r":[["«Global Up» o‘quv markazi",1],[" — o‘quv jarayoni uchun zarur bo‘lgan barcha jihozlar bilan ta’minlangan bino.",0]]},
    {"h":"1. UMUMIY QOIDALAR"},
    {"p":"1.1. O‘zbekiston Respublikasi Fuqarolik kodeksiga muvofiq, ushbu hujjat «Vertex Unity» NNT (keyingi o‘rinlarda — O‘quv markazi) tomonidan har qanday jismoniy shaxsga (keyingi o‘rinlarda — Ta’lim oluvchi / Buyurtmachi) ushbu Ofertada ko‘rsatilgan shartlarda shartnoma tuzish bo‘yicha rasmiy ommaviy taklif hisoblanadi."},
    {"p":"1.2. Ushbu Oferta o‘quv markazining globalup.uz rasmiy veb-saytida joylashtirilgan, shuningdek mobil ilova va o‘quv markazining rasmiy Telegram-kanallari (guruhlari) orqali foydalanish mumkin bo‘lgan rasmiy hujjatidir. Oferta o‘quv markazining barcha filiallarida amal qiladi va xizmatlar qayerda hamda qanday usulda olinishiidan qat’i nazar, o‘quv markazi tomonidan ko‘rsatiladigan barcha xizmatlarga tatbiq etiladi."},
    {"p":"1.3. Ta’lim oluvchi / Buyurtmachi tomonidan o‘z shaxsiy ma’lumotlarini (to‘liq ism-sharifi, tug‘ilgan sanasi, telefon raqami) O‘quv markazi ma’muriyatiga taqdim etishi aksept hisoblanadi."},
    {"p":"1.4. Quyidagi hollarda Oferta to‘liq va so‘zsiz qabul qilingan (akseptlangan) hisoblanadi: xizmatlar uchun to‘lov amalga oshirilganda; «GlobalUp.uz — Pro App» shaxsiy kabinetida shartlar bilan tanishilganligi tasdiqlanganda."},
    {"p":"1.5. O‘zbekiston Respublikasi Fuqarolik kodeksining 370-moddasi to‘rtinchi qismiga muvofiq, Ofertani qabul qilish Ofertada ko‘rsatilgan shartlarda shartnoma tuzishga tenglashtiriladi. Ushbu Ofertani qabul qilish (akseptlash) orqali shaxs Oferta Tomoniga aylanadi va keyingi o‘rinlarda Ta’lim oluvchi / Buyurtmachi deb yuritiladi. O‘quv markazi va Ta’lim oluvchi / Buyurtmachi birgalikda Tomonlar, alohida esa Tomon deb ataladi."},
    {"h":"2. SHARTNOMA PREDMETI"},
    {"p":"2.1. Dastlabki to‘lovni amalga oshirish Oferta shartlariga rozilik bildirilganini anglatadi."},
    {"p":"2.2. 6 yoshdan 18 yoshgacha bo‘lgan voyaga yetmaganlar nomidan ofertani faqat ota-onalari yoki qonuniy vakillari (vasiylar, homiylar va boshqalar) akseptlashi mumkin."},
    {"p":"2.3. Xizmatlar ushbu Shartnomaning ajralmas qismi hisoblangan O‘quv markazining ta’lim metodikasiga muvofiq ko‘rsatiladi.\n\nTa’lim xizmatlarining qiymati O‘quv markazining amaldagi tariflari bilan belgilanadi. Tariflar «GlobalUp.uz — Pro App» mobil ilovasida, shuningdek ushbu Ommaviy ofertada belgilanadi va e’lon qilinadi. Ta’lim oluvchi (Buyurtmachi) to‘lovni belgilangan tariflarga muvofiq amalga oshiradi.\n\nXizmatlar qiymati o‘zgargan taqdirda, O‘quv markazi tariflarni yangilash huquqiga ega, bunda ilovada va/yoki Ommaviy oferta matnida dolzarb ma’lumot majburiy ravishda joylashtiriladi."},
    {"h":"3. TOMONLARNING HUQUQ VA MAJBURIYATLARI"},
    {"p":"3.1. O‘quv markazining huquq va majburiyatlari"},
    {"p":"3.1.1. 2.1-bandda ko‘rsatilgan xizmatlarni tashkil etish va ko‘rsatilishini ta’minlash."},
    {"p":"3.1.2. Test natijalariga ko‘ra ta’lim oluvchini keyingi bosqichga o‘tkazish / joriy bosqichda qoldirish / keyingi ta’limni rad etish va shartnomani bir tomonlama tartibda bekor qilish."},
    {"p":"3.1.3. O‘quv markazi belgilangan muddatda ta’lim uchun to‘lovni amalga oshirmagan Ta’lim oluvchi / Buyurtmachining mashg‘ulotlarga va shaxsiy kabinetiga kirishini cheklash huquqiga ega."},
    {"p":"Ta’lim oluvchi / Buyurtmachi mashg‘ulotlardan chetlashtirilganidan so‘ng to‘lovni amalga oshirsa va O‘quv markazi xizmatlaridan foydalanishni davom ettirish istagini bildirsa, O‘quv markazi uni chetlashtirilishidan oldin tahsil olgan guruhiga qaytarish uchun choralar ko‘radi.\nBiroq, mazkur guruhda bo‘sh joy bo‘lmasa yoki ta’lim oluvchi o‘tkazib yuborilgan materialni o‘zlashtira olmasligi ehtimoli mavjud bo‘lsa, O‘quv markazi uni boshqa guruhga biriktirish huquqiga ega."},
    {"p":"3.1.4. Ta’lim oluvchining roziligisiz o‘qituvchini butun ta’lim davri yoki alohida mashg‘ulotlar uchun almashtirish."},
    {"p":"3.1.5. Ta’lim oluvchining iltimosiga ko‘ra o‘qituvchini almashtirishni rad etish."},
    {"p":"3.1.6. Ta’lim oluvchi bilan kelishilgan holda dars jadvali, guruh tarkibi va mashg‘ulotlar o‘tkaziladigan filialni o‘zgartirish; auditoriyalarni esa o‘z xohishiga ko‘ra almashtirish."},
    {"p":"3.1.7. Guruhda 6 nafardan kam o‘quvchi bo‘lgan taqdirda guruhlarni birlashtirish yoki tarqatib yuborish."},
    {"p":"3.1.8. Ta’lim oluvchi / Buyurtmachi mashg‘ulotlarni qoldirgan taqdirda, O‘quv markazi qoldirilgan mashg‘ulotlar uchun kiritilgan to‘lovni boshqa shaxs foydasiga o‘tkazmaydi."},
    {"p":"3.1.9. IELTS sertifikatlaridan reklama maqsadlarida foydalanish."},
    {"p":"3.1.10. Ta’lim usullari, shakllari va bilimlarni tekshirish davriyligini mustaqil belgilash."},
    {"p":"3.1.11. Ta’lim oluvchi / Buyurtmachi ushbu Oferta amal qiladigan davrda qonunni, Oferta shartlarini yoki umumqabul qilingan xulq-atvor qoidalarini buzgan taqdirda, O‘quv markazi uni mashg‘ulotlardan chetlashtirish va/yoki shaxsiy kabinetga kirishini cheklash huquqiga ega."},
    {"p":"3.1.12. Ta’lim jarayonida guvohlarning ko‘rsatmalari va boshqa dalillar orqali Ta’lim oluvchi / Buyurtmachi O‘quv markazi xodimlarini yoki boshqa ta’lim oluvchilarni og‘zaki yoki yozma ravishda haqorat qilgani isbotlansa, O‘quv markazi uni mashg‘ulotlardan chetlashtirish va/yoki shaxsiy kabinetga kirishini cheklash huquqiga ega."},
    {"p":"3.1.13. Agar ta’lim oluvchi o‘qish davomida yakuniy imtihonlarda uch marta qoniqarsiz natija olsa va bunga ta’lim oluvchining yetarli darajada harakat qilmagani sabab deb topilsa, u bilan tuzilgan shartnoma bir yil muddatga bekor qilinishi va u shu muddatga mashg‘ulotlardan chetlashtirilishi mumkin."},
    {"p":"3.1.14. O‘quv markazi ushbu Ommaviy ofertaga o‘zgartirishlar kiritish huquqiga ega.\nKiritilgan o‘zgartirishlar Ommaviy oferta matnida e’lon qilingan paytdan boshlab kuchga kiradi va avval tuzilgan shartnomalarga tatbiq etilmaydi.\nO‘zgartirishlar kiritilganidan keyin yangi shartnomalar tuzilganda yoki avval tuzilgan shartnomalar yangilanganda, bunday o‘zgartirishlar shartnomaning ajralmas qismi hisoblanadi."},
    {"p":"3.1.15. Ta’lim oluvchi / Buyurtmachi shaxsini tasdiqlash maqsadida O‘quv markaziga Face ID ma’lumotlarini taqdim etish majburiyatini oladi."},
    {"p":"3.1.16. Ta’lim oluvchi / Buyurtmachi berilgan uy vazifasini belgilangan muddatda bajarmasa, vazifa to‘liq bajarilguniga qadar o‘quv jarayonida ishtirok etishdan chetlashtirilishi mumkin. Agar ushbu holat bir ta’lim bosqichi davomida 3 (uch) marta takrorlansa, O‘quv markazi o‘quvchini guruhdan to‘liq chetlashtirish huquqini o‘zida saqlab qoladi."},
    {"h":"3.2. Ta’lim oluvchi / Buyurtmachining huquq va majburiyatlari"},
    {"p":"3.2.1. Shartnoma tuzish va to‘lovni amalga oshirishdan oldin Oferta mazmuni va shartlari, shuningdek globalup.uz saytida joylashtirilgan O‘quv markazi xizmatlari narxlari bilan tanishish."},
    {"p":"3.2.2. Dastlabki to‘lovni amalga oshirish Oferta shartlariga rozilik bildirilganini anglatadi."},
    {"p":"3.2.3. Ta’lim oluvchi / Buyurtmachi har oyning 5-sanasidan kechiktirmay o‘quv mashg‘ulotlari uchun to‘lovni amalga oshirishi shart."},
    {"p":"3.2.4. Uy vazifalarini bajarish, tasdiqlangan jadvalga muvofiq mashg‘ulotlarda qatnashish."},
    {"p":"3.2.5. O‘quv materiallarini (qog‘oz, elektron va boshqalar) tijorat yoki notijorat maqsadlarda tarqatmaslik, ular asosida tijorat mahsulotlarini yaratmaslik va ulardan faqat shaxsiy ta’lim olish maqsadida foydalanish."},
    {"p":"3.2.6. Avvalgi guruh tarqatib yuborilganligi sababli boshqa guruhga o‘tkazilgan taqdirda, ta’lim uchun to‘lovni amalga oshirish va yangi guruhdagi mashg‘ulotlarni davom ettirish."},
    {"p":"3.2.7. Ta’lim oluvchi / Buyurtmachi «Ingliz tili kurslarida ta’lim olish qoidalari»ga (2-ilovada ko‘rsatilgan) rioya etish majburiyatini oladi."},
    {"p":"3.2.8. O‘quv-uslubiy materiallar va o‘quv jarayoniga kirish huquqini uchinchi shaxslarga bermaslik."},
    {"p":"3.2.9. O‘quv markazining birinchi talabiga binoan, Ta’lim oluvchi / Buyurtmachi O‘quv markazi mulkiga o‘zi yetkazgan har qanday moddiy zararni to‘liq qoplashi shart."},
    {"p":"3.2.10. Ta’lim oluvchi / Buyurtmachi O‘quv markazi hududida umumqabul qilingan xulq-atvor qoidalariga rioya qilishi shart.\nQuyidagilar taqiqlanadi: musiqani baland ovozda tinglash, video va filmlar tomosha qilish, shovqin ko‘tarish, shuningdek O‘quv markazi hududida tamaki va alkogol mahsulotlarini iste’mol qilish."},
    {"p":"3.2.11. Ta’lim oluvchi / Buyurtmachi o‘quv mashg‘ulotlarini o‘tkazish maqsadida O‘quv markazi mulkidan foydalanish huquqiga ega."},
    {"p":"3.2.12. Ta’lim oluvchi / Buyurtmachi o‘quv jarayoni bilan bog‘liq masalalar yuzasidan O‘quv markazi xodimiga murojaat qilish huquqiga ega."},
    {"p":"3.2.13. Ta’lim oluvchi / Buyurtmachi bilim va ko‘nikmalarni baholash, shuningdek baholash mezonlari haqida to‘liq va ishonchli ma’lumot olish huquqiga ega."},
    {"p":"3.1.14. O‘quv markazi ushbu Ommaviy ofertaga o‘zgartirishlar kiritish huquqiga ega.\nKiritilgan o‘zgartirishlar Ommaviy oferta matnida e’lon qilingan paytdan boshlab kuchga kiradi va avval tuzilgan shartnomalarga tatbiq etilmaydi.\nO‘zgartirishlar kiritilganidan keyin yangi shartnomalar tuzilganda yoki avval tuzilgan shartnomalar yangilanganda, bunday o‘zgartirishlar shartnomaning ajralmas qismi hisoblanadi."},
    {"p":"3.1.15. Ta’lim oluvchi / Buyurtmachi shaxsini tasdiqlash maqsadida O‘quv markaziga Face ID ma’lumotlarini taqdim etish majburiyatini oladi."},
    {"p":"3.1.16. Ta’lim oluvchi / Buyurtmachi berilgan uy vazifasini belgilangan muddatda bajarmasa, vazifa to‘liq bajarilguniga qadar o‘quv jarayonida ishtirok etishdan chetlashtirilishi mumkin. Agar ushbu holat bir ta’lim bosqichi davomida 3 (uch) marta takrorlansa, O‘quv markazi o‘quvchini guruhdan to‘liq chetlashtirish huquqini o‘zida saqlab qoladi."},
    {"h":"4. XIZMATLAR QIYMATI VA HISOB-KITOB TARTIBI"},
    {"p":"4.1. Xizmatlar qiymati 1-ilovadagi narxlar ro‘yxatida UZS (so‘m)da ko‘rsatilgan.\n\n4.2. 12 ta mashg‘ulot uchun to‘lov har oyning 5-sanasidan kechiktirmay oldindan amalga oshirilishi kerak."},
    {"p":"Ayrim oylarda kalendar oyining davomiyligiga qarab mashg‘ulotlar soni 13–14 tani tashkil qilishi mumkin va bunday qo‘shimcha mashg‘ulotlar uchun haq olinmaydi."},
    {"p":"4.3. Ta’lim oluvchi / Buyurtmachi ushbu shartnomaning 5.7-bandida ko‘rsatilgan xizmatlar uchun to‘lovni amalga oshiradi."},
    {"p":"4.4. Birinchi mashg‘ulotdan so‘ng, Ta’lim oluvchi / Buyurtmachining darajasi aniqlangan natijalarga asosan, ta’limning birinchi oyi uchun to‘lov oyning oxirigacha qolgan mashg‘ulotlar soniga mutanosib ravishda hisoblanadi va shu hisob-kitobga muvofiq to‘lanadi."},
    {"p":"4.5. Ta’lim oluvchi / Buyurtmachi tomonidan qoldirilgan mashg‘ulotlar uchun to‘lov qaytarilmaydi."},
    {"p":"4.6. Xizmatlar uchun to‘lov naqd va naqdsiz shaklda (bank kartasi, onlayn to‘lov ilovalari yoki bank o‘tkazmasi orqali) amalga oshirilishi mumkin."},
    {"p":"Bank o‘tkazmasi orqali to‘lov amalga oshirilgan taqdirda, tegishli tasdiqlovchi hujjatlar to‘lov amalga oshirilgan kundan boshlab 2 (ikki) kun ichida Ta’lim oluvchi / Buyurtmachi tomonidan taqdim etilishi kerak."},
    {"p":"4.7. 3.1.4-bandda ko‘rsatilgan holatda O‘quv markazi o‘z majburiyatlarini bajargan hisoblanadi, o‘tkazilgan mashg‘ulotlar uchun to‘lov esa to‘liq hisobga olinadi."},
    {"p":"4.8. Ta’lim oluvchi / Buyurtmachi uchtagacha sinov mashg‘ulotida bepul qatnashish huquqiga ega."},
    {"p":"Agar sinov mashg‘ulotidan so‘ng guruh mos kelsa va Ta’lim oluvchi / Buyurtmachi o‘qishni davom ettirish istagini bildirsa, faqat oxirgi sinov mashg‘uloti uchun haq to‘lanadi.\nAgar sinov mashg‘uloti Ta’lim oluvchi / Buyurtmachiga ma’qul kelmasa, qatnashilgan sinov mashg‘uloti uchun haq olinmaydi."},
    {"p":"4.9. Ta’lim oluvchi / Buyurtmachi o‘qishning butun davri davomida xizmatlar uchun to‘lov cheklari va kvitansiyalarini saqlashi shart. To‘lov bo‘yicha nizo yuzaga kelganda, tasdiqlovchi chek taqdim etilmasa, O‘quv markazi ushbu to‘lovni hisobga olmaslik huquqiga ega."},
    {"h":"5. UMUMIY QOIDALAR"},
    {"p":"5.1. Agar o‘quv mashg‘ulotlari O‘zbekiston Respublikasi qonunchiligida belgilangan rasmiy bayram kunlariga to‘g‘ri kelsa yoki o‘quv markazi binosiga kirish vaqtincha cheklangan bo‘lsa, ushbu kunlarda mashg‘ulotlar o‘tkazilmaydi."},
    {"p":"Qoldirilgan mashg‘ulotlar keyingi oylarda 12 tadan ortiq mashg‘ulot o‘tkazish hisobiga qoplanadi."},
    {"p":"Agar ta’lim oluvchi keyingi oydan boshlab o‘qishni davom ettirmasa, bekor qilingan mashg‘ulotlar uchun to‘langan summa unga to‘liq qaytariladi."},
    {"p":"5.2. O‘quv markazi oyiga 12 ta mashg‘ulot o‘tkazadi, har bir mashg‘ulot davomiyligi 60 daqiqa, guruhdagi o‘quvchilar soni 12 nafargacha."},
    {"p":"5.3. Agar Ta’lim oluvchi / Buyurtmachi ma’lum miqdordagi mashg‘ulotlarni qoldirgan bo‘lsa va o‘qishni davom ettirishni istasa, undan 12 ta mashg‘ulot uchun to‘lov to‘liq miqdorda undiriladi."},
    {"p":"Bundan tashqari, agar Ta’lim oluvchi / Buyurtmachi to‘lov muddati tugashidan oldin o‘qishni to‘xtatish niyati haqida call-markaz yoki o‘quv markazi ma’muriyatini (+998 33 200 20 90) telefon raqami orqali xabardor qilmasa, oyning boshida 3 ta mashg‘ulot uchun to‘lov undiriladi."},
    {"p":"5.4. Mijoz / ta’lim oluvchi guruhda uning uchun ajratilgan joy uchun to‘lovni amalga oshirishi shart.\nQuyidagi holatlarda mijoz guruhdagi joyni egallab turgan hisoblanadi:\n1-holat: agar ta’lim oluvchi oyning boshida o‘qishni to‘xtatsa va bu haqda o‘quv markazini xabardor qilmasa, u 3 ta mashg‘ulot davomida guruhdagi joyni egallab turgan hisoblanadi va ushbu mashg‘ulotlar uchun haq to‘lashi shart."},
    {"p":"2-holat: agar ta’lim oluvchi oyning dastlabki uchta mashg‘ulotidan birida qatnashib, keyin o‘quv markazini xabardor qilmasdan o‘qishni to‘xtatsa, u 3 ta mashg‘ulot davomida guruhdagi joyni egallab turgan hisoblanadi va ushbu mashg‘ulotlar uchun haq to‘lashi shart."},
    {"p":"3-holat: agar ta’lim oluvchi oyning boshida ma’lum miqdordagi mashg‘ulotlarni qoldirsa va o‘qishni to‘xtatish niyati haqida o‘quv markazini xabardor qilsa, u xabarnoma berilgan paytgacha guruhda egallab turgan joyi uchun mashg‘ulotlar haqini to‘lashi shart."},
    {"p":"5.5. To‘lov amalga oshirilganidan so‘ng O‘quv markazi bepul taqdim etadi:"},
    {"p":"Ta’lim oluvchi / Buyurtmachiga mashg‘ulotlarda foydalanish uchun bitta kitob va bitta daftar."},
    {"p":"Kurs davomida ushbu materiallar yo‘qolgan yoki foydalanishga yaroqsiz holga kelgan taqdirda, ta’lim oluvchi qo‘shimcha haq evaziga yangi nusxalarini sotib olishi mumkin."},
    {"p":"5.6. Ta’lim oluvchi / Buyurtmachining so‘roviga ko‘ra va asosiy mashg‘ulotlardan tashqari, O‘quv markazi o‘zlashtirish darajasini oshirish uchun qo‘shimcha o‘qituvchi (support teacher) xizmatini bepul taqdim etadi."},
    {"p":"Ushbu qo‘shimcha mashg‘ulotlar tomonlarning o‘zaro kelishuvi va vaqt mos kelgan taqdirda «GlobalUp.uz — Pro App» ilovasi orqali belgilanadi."},
    {"p":"5.7. Har bir bosqichning davomiyligi 38 ta mashg‘ulotdan iborat bo‘lib, ikki kunlik yakuniy imtihon bilan tugaydi."},
    {"p":"5.8. Agar GlobalUp.uz — Pro App ilovasi orqali buyurtma qilingan mahsulot bir oy ichida filial kassasidan olib ketilmasa, buyurtma bekor qilinadi va xarid uchun sarflangan tangalar (coins) qaytarilmaydi."},
    {"h":"6. BOSHQA SHARTLAR"},
    {"p":"6.1. Ijrochi quyidagi hollarda Buyurtmachi / Ta’lim oluvchi oldida javobgar bo‘lmaydi:"},
    {"p":"6.1.1. Agar kurs natijalari qoniqarsiz bo‘lishiga Ta’lim oluvchi / Buyurtmachining aybi sabab bo‘lsa (mashg‘ulotlarga qatnashmaslik, uy vazifalarini bajarmaslik, o‘quv dasturiga rioya qilmaslik va hokazo)."},
    {"p":"6.1.2. Majburiyatlarning lozim darajada bajarilmasligi O‘quv markazining aybi bilan yuz bermagan bo‘lsa."},
    {"p":"6.1.3. Majburiyatlarning lozim darajada bajarilmasligi Ta’lim oluvchi / Buyurtmachining aybi bilan yuz bergan bo‘lsa."},
    {"p":"6.1.4. Fors-major holatlari yuzaga kelganda."},
    {"p":"6.2. O‘quv markazi quyidagi hollarda ushbu Ommaviy oferta bo‘yicha xizmatlar ko‘rsatishni rad etish huquqiga ega:"},
    {"p":"6.2.1. Ushbu oferta bo‘yicha majburiyatlar bir necha bor buzilib, bu O‘quv markazining majburiyatlarini bajarishini qiyinlashtirsa hamda boshqa ta’lim oluvchilar va O‘quv markazi xodimlarining huquqlari va qonuniy manfaatlarini buzsa."},
    {"p":"6.2.2. Ommaviy ofertada belgilangan to‘lov muddatlari buzilganda."},
    {"p":"6.2.3. Tomonlar ushbu Ommaviy oferta shartlarini bajarishga to‘sqinlik qiluvchi holatlar yuzaga kelganligi haqida zarur choralarni o‘z vaqtida ko‘rish maqsadida bir-birlarini darhol xabardor qilish majburiyatini oladilar."},
    {"p":"6.2.4. Shartnomaga quyidagi ilovalar biriktiriladi:\n1-ilova «Xizmatlar qiymati»;\n2-ilova «Ingliz tili kurslarida ta’lim olish qoidalari»;\n3-ilova «Global Up points / coins jamg‘arish va ulardan foydalanish tartibi»."},
    {"h":"7. FORS-MAJOR"},
    {"p":"7.1. Tomonlar ushbu Shartnoma bo‘yicha majburiyatlarni qisman yoki to‘liq bajarmaganlik uchun, agar bu yengib bo‘lmaydigan kuch holatlari, jumladan yong‘inlar, zilzilalar, epidemiyalar va pandemiyalar, harbiy harakatlar hamda ushbu Shartnoma bajarilishiga bevosita ta’sir ko‘rsatgan boshqa hodisalar oqibatida yuzaga kelgan bo‘lsa, javobgarlikdan ozod etiladi."},
    {"p":"7.2. Ushbu Shartnoma bo‘yicha o‘z majburiyatlarini bajarish imkonsiz bo‘lib qolgan Tomon yuqorida ko‘rsatilgan holatlar yuzaga kelgani va tugagani haqida boshqa Tomonni o‘n kun ichida xabardor qilishi shart."},
    {"h":"8. OMMAVIY OFERTANING AMAL QILISH MUDDATI VA KO‘RSATILGAN XIZMATLARNI TOPSHIRISH-QABUL QILISH TARTIBI"},
    {"p":"8.1. Ta’lim oluvchi / Buyurtmachi ushbu Ommaviy oferta shartlarining barchasi unga tushunarli ekanligini va ularni to‘liq hamda hech qanday qo‘shimcha shartlarsiz qabul qilishini kafolatlaydi."},
    {"p":"8.2. Shartnoma tuzilgan (oferta akseptlangan) paytdan boshlab kuchga kiradi va Tomonlar o‘z majburiyatlarini to‘liq bajarguniga qadar amal qiladi."},
    {"p":"8.3. Ushbu Ommaviy oferta yuqorida ko‘rsatilgan maqsadlar doirasida noma’lum muddatga tuziladi."},
    {"p":"8.4. Oferta-shartnoma bekor qilinganida shartnomani bekor qilish to‘g‘risida dalolatnoma tuzilmaydi va Tomonlar tomonidan imzolanmaydi."},
    {"p":"8.5. Ingliz tilini o‘qitish xizmatlari yakunlangach, ko‘rsatilgan xizmatlar to‘g‘risida dalolatnoma tuzilmaydi va imzolanmaydi. Xizmatlarni qabul qilish qabul qilish dalolatnomasini imzolamasdan amalga oshiriladi.\nAgar oxirgi to‘langan mashg‘ulot tugaganidan keyin o‘n kalendar kun ichida Ta’lim oluvchi / Buyurtmachi call-markazga (+998 33 200 20 90) o‘tkazilgan mashg‘ulotlar sifati bo‘yicha asoslantirilgan e’tirozlarni bildirmasa, xizmatlar lozim darajada ko‘rsatilgan va Buyurtmachi tomonidan to‘liq qabul qilingan hisoblanadi."},
    {"p":"8.6. Ushbu Ommaviy ofertani bajarish jarayonida yuzaga kelishi mumkin bo‘lgan barcha nizolar va kelishmovchiliklar Tomonlar o‘rtasida muzokaralar yo‘li bilan hal etiladi."},
    {"p":"Nizolarni muzokaralar yo‘li bilan hal qilish imkoni bo‘lmagan taqdirda, ular O‘zbekiston Respublikasining amaldagi qonunchiligiga muvofiq hal etiladi."},
    {"h":"9. REKVIZITLAR"},
    {"r":[["«Vertex Unity» NNT",1],[" — 25.02.2026-yildagi X-174234-son litsenziya asosida ta’lim xizmatlarini ko‘rsatuvchi yuridik shaxs.\n",0],["Yuridik manzil:",1],[" Chirchiq shahri, Umid ko‘chasi, 26/1-uy\n",0],["STIR:",1],[" 311 546 460\n",0],["IFUT (OKED):",1],[" 85590\n",0],["Tel.:",1],[" +998 33 200 20 90\n",0],["Direktor:",1],[" Xabibullin E. M.",0]]},
    {"h":"1-ILOVA"},
    {"tb":[["12 yoshgacha bo‘lgan ta’lim oluvchilar uchun tariflar"],["Tarif nomi","Guruhdagi o‘quvchilar soni","Mashg‘ulotlar soni","Bitta mashg‘ulot narxi (UZS)","To‘liq oylik ta’lim narxi (UZS)"],["Haftasiga 3 marta","10 ± 2","12","32 000","384 000"],["Haftasiga 2 marta","10 ± 2","8","47 500","380 000"],["Individual mashg‘ulotlar","1","12","65 000","780 000"],["12 yoshdan boshlab ta’lim oluvchilar uchun tariflar"],["Tarif nomi","Guruhdagi o‘quvchilar soni","Mashg‘ulotlar soni","Bitta mashg‘ulot narxi (UZS)","To‘liq oylik ta’lim narxi (UZS)"],["Haftasiga 3 marta","10 ± 2","12","40 000","480 000"],["Haftasiga 2 marta","10 ± 2","8","60 000","480 000"],["Individual mashg‘ulotlar","1","12","85 000","1 020 000"],["Kasbiy yo‘nalishlar tariflari"],["Tarif nomi","Guruhdagi o‘quvchilar soni","Mashg‘ulotlar soni","Bitta mashg‘ulot narxi (UZS)","To‘liq oylik ta’lim narxi (UZS)"],["Haftasiga 3 marta","10 ± 2","12","100 000","1 200 000"],["Individual mashg‘ulotlar","10 ± 2","12","300 000","3 600 000"],["Xitoy, nemis va koreys tili kurslari uchun tarif"],["Tarif nomi","Guruhdagi o‘quvchilar soni","Mashg‘ulotlar soni","Bitta mashg‘ulot narxi (UZS)","To‘liq oylik ta’lim narxi (UZS)"],["Haftasiga 3 marta","10 ± 2","12","45 000","540 000"]]},
    {"h":"2-ILOVA"},
    {"h":"«Vertex Unity» NNT (Global Up) TA’LIM KURSLARIDA O‘QISH QOIDALARI"},
    {"r":[["1. Darajani aniqlash",1],["\n\n1.1. Ta’lim oluvchining bilim darajasini aniqlash uchun Ijrochi dastlabki test, suhbat yoki bilimni tekshirishning boshqa turini o‘tkazish huquqiga ega.\n\n1.2. Tekshiruv natijalariga ko‘ra Ijrochi Ta’lim oluvchining tayyorgarlik darajasini belgilaydi va uni tegishli o‘quv guruhiga taqsimlaydi.\n\n",0],["2. Keyingi bosqichga o‘tish",1],["\n\n2.1. Ta’lim bosqichi yakunida Ijrochi yakuniy test, imtihon yoki bilimni tekshirishning boshqa turini o‘tkazish huquqiga ega.\n\n2.2. Keyingi bosqichga o‘tish Ta’lim oluvchi Ijrochi tomonidan belgilangan o‘zlashtirish mezonlariga erishgan taqdirda amalga oshiriladi.\n\n2.3. Agar Ta’lim oluvchi zarur natijaga erishmasa, Ijrochi amaldagi tariflarga muvofiq alohida haq evaziga qayta o‘qishni yoki qo‘shimcha mashg‘ulotlarni tavsiya qilish huquqiga ega.\n\n2.4. Uzrli sababsiz imtihonga kelmagan taqdirda, qayta topshirish tartibi Ijrochi tomonidan belgilanadi.\n\n",0],["3. O‘zlashtirish va sertifikatlar",1],["\n\n3.1. Ijrochi davomatni, uy vazifalarining bajarilishini va ta’lim natijalarini nazorat qilish huquqiga ega.\n\n3.2. Kurs yakunida belgilangan talablar bajarilgan va dastur muvaffaqiyatli tugatilgan taqdirda, Ta’lim oluvchiga O‘quv markazi sertifikati berilishi mumkin.\n\n3.3. Sertifikat berish shartlari va baholash mezonlari Ijrochi tomonidan har bir ta’lim yo‘nalishi uchun alohida belgilanadi.\n\n3.4. O‘quv markazi sertifikati davlat ta’lim hujjati yoki xalqaro sertifikat hisoblanmaydi.",0]]},
    {"r":[["4. Ota-onalar bilan aloqa",1],["\n\n4.1. Voyaga yetmagan Ta’lim oluvchilar ota-onalari yoki qonuniy vakillarining aloqa ma’lumotlarini taqdim etishlari shart.\n\n4.2. Ota-onalar yoki qonuniy vakillar davomat, to‘lov, o‘zlashtirish va ta’limni tashkil etish masalalari bo‘yicha O‘quv markazi ma’muriyati orqali Ijrochiga murojaat qilishlari mumkin.\n\n",0],["5. Yosh bo‘yicha cheklovlar",1],["\n\n5.1. Ta’lim oluvchilarning eng kichik yoshi tegishli ta’lim dasturi shartlari va O‘quv markaziga qabul qilish qoidalari bilan belgilanadi.\n\n",0],["6. O‘quv materiallari",1],["\n\n6.1. O‘quv materiallari va adabiyotlar Ta’lim oluvchilarga tanlangan kurs shartlariga muvofiq taqdim etiladi.\n\n6.2. Darsliklar, qo‘llanmalar va qo‘shimcha materiallarni sotib olish zarurati Ijrochi tomonidan har bir kurs uchun alohida belgilanadi.\n\n",0],["7. O‘quv markazida xulq-atvor qoidalari",1],["\n\n7.1. Ta’lim oluvchi quyidagilarga majbur:\n\nMashg‘ulotlarga o‘z vaqtida kelish va zarur o‘quv materiallariga ega bo‘lish.\nIntizomga rioya qilish va mashg‘ulotlar o‘tkazilishiga xalaqit bermaslik.\nO‘quv markazida tozalik va tartibni saqlash.\nO‘quv markazi mulkiga ehtiyotkorona munosabatda bo‘lish.\nO‘qituvchilar va ma’muriyat ko‘rsatmalariga rioya qilish.\n\n7.2. Ta’lim oluvchiga quyidagilar taqiqlanadi:\n\nMashg‘ulotlarga alkogol, giyohvandlik yoki toksik mastlik holatida kelish.\nMashg‘ulot vaqtida o‘qituvchi va boshqa Ta’lim oluvchilarni chalg‘itish.\nMa’muriyat ruxsatisiz xizmat xonalariga kirish.\nIjrochi va yozuv ishtirokchilarining oldindan roziligisiz mashg‘ulotlarni audio yoki video yozib olish.\n\n7.3. Xulq-atvor qoidalari buzilgan taqdirda, Ijrochi ushbu Oferta va amaldagi qonunchilik doirasida tegishli choralarni ko‘rish huquqiga ega.",0]]},
    {"h":"3-ILOVA"},
    {"r":[["8. Global Coins hisoblash va ulardan foydalanish tartibi",1],["\n\n8.1. Ta’lim oluvchi o‘quv faolligi, mashg‘ulotlarga o‘z vaqtida kelishi, uy vazifalarini bajarishi, O‘quv markazi tomonidan tashkil etiladigan tadbirlar, tanlovlar va boshqa faolliklarda ishtirok etgani uchun Global Coins virtual bonus ballarini jamg‘arish imkoniyatiga ega.\n\n8.2. Hisoblanadigan Global Coins miqdori Ijrochi tomonidan belgilangan qoidalar va rag‘batlantirish tizimiga muvofiq mustaqil ravishda belgilanadi.\n\n8.3. Hisoblangan Global Coins Ta’lim oluvchining GlobalUp.uz — Pro App mini-ilovasidagi shaxsiy kabinetida aks ettiriladi.\n\n8.4. Global Coins O‘quv markazining ichki bonus birliklari hisoblanadi, pul mablag‘i hisoblanmaydi va naqd pulga almashtirilmaydi hamda qaytarilmaydi.\n\n8.5. Ta’lim oluvchi jamg‘arilgan Global Coins’dan Global Up ichki do‘konida taqdim etilgan tovarlarni xarid qilish va xizmatlarni olish uchun foydalanish huquqiga ega.\n\n8.6. Tovarlar va xizmatlarning Global Coins’dagi qiymati Ijrochi tomonidan mustaqil belgilanadi va o‘zgartirilishi mumkin.\n\n8.7. Agar Ta’lim oluvchi xarid qilingan tovar tayyorligi haqida xabardor qilingan paytdan boshlab 4 (to‘rt) hafta ichida uni olib ketmasa, Ijrochi buyurtmani bekor qilish va sarflangan Global Coins’ni hisobdan chiqarish huquqiga ega.\n\n8.8. Global Up tadbirlari, tanlovlari, so‘zlashuv klublari, kino namoyishlari va boshqa tadbirlarda ishtirok etish ixtiyoriy asosda amalga oshiriladi. Ishtirok bepul, pullik yoki Global Coins evaziga bo‘lishi mumkin.\n\n8.9. Tadbirlar uchun joylar soni cheklangan bo‘lishi mumkin. Ishtirok etish oldindan ro‘yxatdan o‘tish va band qilish tasdiqlanishi sharti bilan taqdim etiladi.\n\n8.10. Ijrochi Global Coins’ni hisoblash, ishlatish va hisobdan chiqarish qoidalarini, shuningdek mavjud tovarlar va xizmatlar ro‘yxatini o‘zgartirish huquqiga ega. Bu haqda Ta’lim oluvchilar mini-ilova yoki O‘quv markazining boshqa rasmiy aloqa kanallari orqali xabardor qilinadi.",0]]},
  ],
};
// Согласие, запомненное на этом телефоне: если сервер не ответил (нет связи или функция ещё старая),
// приложение не спрашивает повторно, а при следующем открытии отправляет согласие на сервер ещё раз.
function readOfferLocal() {
  try {
    const v = JSON.parse(localStorage.getItem(OFFER_LOCAL_KEY) || "null");
    if (v && v.version === OFFER_VERSION && Array.isArray(v.ids)) return v;
  } catch {}
  return { version: OFFER_VERSION, ids: [], at: null, lang: null };
}
function writeOfferLocal(v) { try { localStorage.setItem(OFFER_LOCAL_KEY, JSON.stringify(v)); } catch {} }
function offerOnServer(s) { return !!(s && s.offer && s.offer.version === OFFER_VERSION); }
function offerAccepted(s, local) { return offerOnServer(s) || !!(s && local && local.ids.includes(s.id)); }
function offerAcceptedAt(s, local) {
  if (offerOnServer(s)) return s.offer.at || null;
  if (s && local && local.ids.includes(s.id)) return local.at || null;
  return null;
}
function fmtOfferDate(iso) {
  const d = new Date(iso || "");
  if (isNaN(d.getTime())) return "";
  const p = (n) => String(n).padStart(2, "0");
  return `${p(d.getDate())}.${p(d.getMonth() + 1)}.${d.getFullYear()}`;
}

// Таблица тарифов. На телефоне широкая таблица не помещается (цены уезжают вправо), поэтому
// каждая строка показана карточкой: название тарифа, а под ним «заголовок столбца → значение».
// Все слова и числа — ровно те же, что в таблице документа.
function OfferTable({ rows }) {
  const groups = [];
  let g = null;
  for (const r of rows) {
    if (r.length === 1) { g = { title: r[0], head: null, rows: [] }; groups.push(g); continue; }
    if (!g) { g = { title: null, head: null, rows: [] }; groups.push(g); }
    if (!g.head) g.head = r; else g.rows.push(r);
  }
  return (
    <div className="my-3 space-y-3" data-offer-table>
      {groups.map((gr, gi) => (
        <div key={gi} className="rounded-2xl overflow-hidden" style={{ border: `1px solid ${LINE}`, background: "var(--surface)" }}>
          {gr.title && <div className="px-3.5 py-2.5 text-[12.5px] font-extrabold leading-snug" style={{ background: "var(--surface-alt)" }} data-offer-group>{gr.title}</div>}
          {gr.head && gr.head[0] && <div className="px-3.5 pt-2 text-[10.5px] font-semibold uppercase tracking-wide" style={{ color: "var(--ink-3)" }}>{gr.head[0]}</div>}
          {gr.rows.map((r, ri) => (
            <div key={ri} className="px-3.5 py-2.5" style={{ borderTop: ri ? `1px solid ${LINE}` : "none" }} data-offer-row>
              <div className="text-[13px] font-bold">{r[0]}</div>
              <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 mt-1.5">
                {r.slice(1).map((v, j) => (
                  <div key={j} className="min-w-0">
                    <div className="text-[10.5px] leading-tight" style={{ color: "var(--ink-3)" }}>{(gr.head && gr.head[j + 1]) || ""}</div>
                    <div className="text-[13px] font-semibold" style={{ color: "var(--ink)" }} data-offer-cell>{v}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

function OfferText({ blocks }) {
  return (
    <div className="text-[13px] leading-relaxed" style={{ color: "var(--ink)" }}>
      {blocks.map((b, i) => {
        if (b.h !== undefined) {
          if (b.lv === 1) {
            return i === 0
              ? <h2 key={i} className="text-[19px] font-extrabold text-center tracking-wide">{b.h}</h2>
              : <p key={i} className="text-[12.5px] font-semibold text-center mt-1 mb-4" style={{ color: "var(--ink-2)" }}>{b.h}</p>;
          }
          return <h3 key={i} className="text-[14px] font-extrabold mt-5 mb-2">{b.h}</h3>;
        }
        if (b.tb) return <OfferTable key={i} rows={b.tb} />;
        const content = b.r ? b.r.map(([x, k], j) => (k ? <b key={j} className="font-bold">{x}</b> : <React.Fragment key={j}>{x}</React.Fragment>)) : b.p;
        return <p key={i} className="mb-2" style={{ whiteSpace: "pre-line", overflowWrap: "break-word" }}>{content}</p>;
      })}
    </div>
  );
}

function OfferCheck({ checked, onChange, children, testId }) {
  return (
    <button type="button" role="checkbox" aria-checked={checked} data-offer-check={testId} onClick={() => { haptic("light"); onChange(!checked); }} className="w-full flex items-start gap-2.5 text-left py-1.5">
      <span className="w-[22px] h-[22px] rounded-md shrink-0 flex items-center justify-center mt-px transition-colors duration-150" style={{ background: checked ? RED : "transparent", border: `2px solid ${checked ? RED : "var(--ink-3)"}` }}>
        {checked && <Check size={14} color="#fff" strokeWidth={3} />}
      </span>
      <span className="text-[13px] leading-snug font-medium">{children}</span>
    </button>
  );
}

// Экран оферты.
//  mode="gate"   — при первом входе: закрыть нельзя. Взрослый (или родитель) отмечает галочки и принимает;
//                  ребёнок нажимает «Мне нет 18» и отправляет родителю ссылку (parentFlow).
//  mode="view"   — из «Профиля»: перечитать в любое время; если ещё не принята — те же кнопки.
//  mode="parent" — страница родителя по ссылке: имя родителя, две галочки, «Принять оферту».
function OfferSheet({ mode, lang, names = [], childNames = [], accepted = false, acceptedAt = null, onAccept, onClose, parentFlow = null, initialStep = "accept" }) {
  const [docLang, setDocLang] = useState(lang === "uz" ? "uz" : "ru");
  // Весь экран оферты — на языке выбранного документа: переключили на узбекский — и галочки по-узбекски.
  const t = (key, vars) => translate(docLang, key, vars);
  const [readOk, setReadOk] = useState(false);
  const [adultOk, setAdultOk] = useState(false);
  const [parentName, setParentName] = useState("");
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [step, setStep] = useState(parentFlow && initialStep === "parent" ? "parent" : "accept");
  const [link, setLink] = useState({ state: "idle", url: null }); // idle | making | ready | error
  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState(false);
  const scrollRef = useRef(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  const isParentPage = mode === "parent";
  const showAccept = !accepted;
  const nameOk = !isParentPage || parentName.replace(/\s+/g, " ").trim().length >= 2;
  const canAccept = readOk && adultOk && nameOk && !saving;
  const kidNames = (childNames && childNames.length ? childNames : names) || [];

  // Пока открыта оферта, страница под ней не прокручивается.
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, []);
  // Системная кнопка «Назад» Telegram закрывает оферту, открытую из профиля.
  useEffect(() => {
    if (mode !== "view") return;
    const bb = window.Telegram?.WebApp?.BackButton;
    if (!bb) return;
    const back = () => closeRef.current && closeRef.current();
    try { bb.show(); bb.onClick(back); } catch {}
    return () => { try { bb.offClick(back); bb.hide(); } catch {} };
  }, [mode]);
  // Перешли к «отправить родителю» — сразу готовим ссылку, чтобы кнопки срабатывали мгновенно
  // (копирование в буфер на телефоне работает только сразу после нажатия, без ожидания сети).
  const makeLink = async () => {
    if (!parentFlow) return;
    setLink({ state: "making", url: null });
    let url = null;
    try { url = await parentFlow.makeLink(docLang); } catch { url = null; }
    setLink(url ? { state: "ready", url } : { state: "error", url: null });
  };
  useEffect(() => {
    if (step === "parent" && parentFlow && link.state === "idle") makeLink();
  }, [step]);

  const switchLang = (l) => {
    if (l === docLang) return;
    haptic("light");
    setDocLang(l);
    try { scrollRef.current && scrollRef.current.scrollTo({ top: 0 }); } catch {}
  };
  const accept = async () => {
    if (!canAccept) { haptic("warning"); return; }
    setSaving(true);
    setSaveError("");
    try {
      const res = await onAccept(docLang, { parentName: parentName.replace(/\s+/g, " ").trim() });
      if (res && res.ok === false) { setSaveError(t("offer_save_error")); haptic("warning"); }
    } catch {
      setSaveError(t("offer_save_error"));
    } finally {
      setSaving(false);
    }
  };
  const doShare = () => {
    if (link.state !== "ready") return;
    haptic("light");
    shareOfferLink(link.url, offerShareText(kidNames));
    setShared(true);
  };
  const doCopy = async () => {
    if (link.state !== "ready") return;
    const ok = await copyText(link.url);
    haptic(ok ? "success" : "warning");
    setCopied(ok);
    if (ok) setShared(true);
  };

  const intro = mode === "gate" ? t("offer_intro") : isParentPage ? t("offer_parent_intro", { names: kidNames.join(", ") }) : null;

  return (
    <div className="fixed inset-0 z-[300] flex flex-col anim-fade" style={{ background: PAPER, color: INK }} data-offer-sheet={mode} role="dialog" aria-modal="true" aria-label={t("offer_title")}>
      <div className="shrink-0 px-4 pb-3" style={{ paddingTop: "calc(12px + var(--gu-safe-top, 0px))", background: "var(--surface)", borderBottom: `1px solid ${LINE}` }}>
        <div className="flex items-center gap-2.5 max-w-2xl mx-auto">
          <div className="w-10 h-10 rounded-2xl flex items-center justify-center shrink-0" style={{ background: RED_L }}><FileText size={19} style={{ color: RED_D }} /></div>
          <div className="flex-1 min-w-0">
            <div className="text-[16px] font-extrabold leading-tight truncate">{t("offer_title")}</div>
            <div className="text-[11.5px] truncate" style={{ color: "var(--ink-3)" }}>{docLang === "uz" ? "Global Up · «Vertex Unity» NNT" : "Global Up · НОУ «Vertex Unity»"}</div>
          </div>
          {mode === "view" && (
            <button onClick={onClose} aria-label={t("close")} data-offer-close className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 active:scale-90 transition-transform" style={{ background: "var(--surface-alt)" }}><X size={18} /></button>
          )}
        </div>
        <div className="mt-3 flex items-center gap-2.5 max-w-2xl mx-auto">
          <span className="text-[11.5px] shrink-0" style={{ color: "var(--ink-3)" }}>{t("offer_doc_lang")}</span>
          <div className="flex-1 flex p-1 rounded-full" style={{ background: "var(--surface-alt)" }}>
            {[["ru", "Русский"], ["uz", "O‘zbekcha"]].map(([l, name]) => (
              <button key={l} onClick={() => switchLang(l)} aria-pressed={docLang === l} data-offer-lang={l} className="flex-1 py-1.5 rounded-full text-[12.5px] font-bold transition-all duration-150" style={{ background: docLang === l ? "var(--surface)" : "transparent", boxShadow: docLang === l ? "0 2px 6px rgba(0,0,0,0.14)" : "none", color: docLang === l ? RED : "var(--ink-2)" }}>{name}</button>
            ))}
          </div>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 pt-4 pb-6" style={{ WebkitOverflowScrolling: "touch", overscrollBehavior: "contain" }} data-offer-scroll>
        <div className="max-w-2xl mx-auto">
          {intro && (
            <div className="mb-4 p-3.5 rounded-2xl text-[12.5px] leading-snug" style={{ background: "var(--soft-blue-bg)", color: "var(--soft-blue-fg)" }} data-offer-intro>
              <div className="flex items-start gap-2"><Info size={16} className="shrink-0 mt-px" /><span>{intro}</span></div>
              {mode === "gate" && names.length > 0 && <div className="mt-1.5 pl-6 font-semibold">{t("offer_for", { names: names.join(", ") })}</div>}
            </div>
          )}
          <OfferText blocks={OFFER_DOCS[docLang]} />
        </div>
      </div>

      <div className="shrink-0 px-4 pt-3" style={{ paddingBottom: "calc(12px + var(--gu-safe-bottom, env(safe-area-inset-bottom, 0px)))", background: "var(--surface)", borderTop: `1px solid ${LINE}`, boxShadow: "0 -6px 18px rgba(0,0,0,0.06)" }}>
        <div className="max-w-2xl mx-auto">
          {!showAccept ? (
            <>
              <div className="flex items-center gap-2.5 px-3.5 py-3 rounded-2xl" style={{ background: "var(--soft-green-bg)", color: "var(--soft-green-fg)" }} data-offer-accepted>
                <ShieldCheck size={18} className="shrink-0" />
                <span className="text-[13px] font-semibold">{acceptedAt && fmtOfferDate(acceptedAt) ? t("offer_accepted_on", { date: fmtOfferDate(acceptedAt) }) : t("offer_accepted")}</span>
              </div>
              {isParentPage
                ? <p className="text-[12.5px] text-center mt-2.5 leading-snug" style={{ color: "var(--ink-2)" }} data-offer-parent-done>{t("offer_parent_done")}</p>
                : <button onClick={onClose} className="w-full mt-2.5 py-3 rounded-2xl text-[14px] font-bold" style={{ background: "var(--surface-alt)", color: "var(--ink)" }}>{t("close")}</button>}
            </>
          ) : step === "parent" && parentFlow ? (
            <div data-offer-parent-step>
              <div className="flex items-start gap-2.5">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ background: "var(--soft-blue-bg)", color: "var(--soft-blue-fg)" }}><Users size={17} /></div>
                <div className="min-w-0">
                  <div className="text-[14px] font-extrabold leading-tight">{t("offer_parent_title")}</div>
                  <p className="text-[12px] leading-snug mt-0.5" style={{ color: "var(--ink-2)" }}>{t("offer_parent_text")}</p>
                </div>
              </div>
              {link.state === "error" ? (
                <div className="mt-3 p-3 rounded-2xl text-[12.5px] leading-snug" style={{ background: "var(--soft-red-bg)", color: "var(--soft-red-fg)" }} data-offer-link-error>
                  {t("offer_link_error")}
                  <button onClick={makeLink} className="block mt-2 font-bold underline">{t("offer_retry")}</button>
                </div>
              ) : (
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <button onClick={doShare} disabled={link.state !== "ready"} data-offer-share className="py-3 rounded-2xl text-[13.5px] font-bold text-white flex items-center justify-center gap-1.5 transition-opacity" style={{ background: RED, opacity: link.state === "ready" ? 1 : 0.5 }}>
                    {link.state === "making" ? <Loader2 size={16} className="animate-spin" /> : <MessageCircle size={16} />}{t("offer_send_tg")}
                  </button>
                  <button onClick={doCopy} disabled={link.state !== "ready"} data-offer-copy className="py-3 rounded-2xl text-[13.5px] font-bold flex items-center justify-center gap-1.5 transition-opacity" style={{ background: "var(--surface-alt)", color: "var(--ink)", opacity: link.state === "ready" ? 1 : 0.5 }}>
                    <Link2 size={16} />{t("offer_copy")}
                  </button>
                </div>
              )}
              {link.state === "making" && <p className="text-[11px] text-center mt-1.5" style={{ color: "var(--ink-3)" }}>{t("offer_link_making")}</p>}
              {copied && <p className="text-[11.5px] text-center mt-1.5 font-semibold" style={{ color: "var(--soft-green-fg)" }} data-offer-copied>{t("offer_copied")}</p>}
              {parentFlow.onContinue && (
                <button onClick={() => { haptic("light"); parentFlow.onContinue(); }} data-offer-continue className="w-full mt-2.5 py-3 rounded-2xl text-[13.5px] font-bold" style={{ border: `1.5px solid ${shared ? RED : LINE}`, color: shared ? RED : "var(--ink-2)" }}>
                  {t(parentFlow.continueKey || "offer_continue_later")}
                </button>
              )}
              <button onClick={() => { haptic("light"); setStep("accept"); }} data-offer-back-adult className="w-full mt-1.5 py-2 text-[12px] font-semibold" style={{ color: "var(--ink-3)" }}>{t("offer_back_adult")}</button>
            </div>
          ) : (
            <>
              {isParentPage && (
                <label className="block mb-1.5">
                  <span className="text-[11.5px] font-semibold" style={{ color: "var(--ink-2)" }}>{t("offer_parent_name")}</span>
                  <input value={parentName} onChange={(e) => setParentName(e.target.value)} maxLength={80} autoComplete="name" placeholder={t("offer_parent_name_ph")} data-offer-parent-name className="mt-1 w-full px-3.5 py-2.5 rounded-xl text-[14px] outline-none" style={{ background: "var(--surface-alt)", color: "var(--ink)", border: `1px solid ${LINE}` }} />
                </label>
              )}
              <OfferCheck checked={readOk} onChange={setReadOk} testId="read">{t("offer_check_read")}</OfferCheck>
              <OfferCheck checked={adultOk} onChange={setAdultOk} testId="adult">{isParentPage ? t("offer_check_parent", { names: kidNames.join(", ") }) : t("offer_check_adult")}</OfferCheck>
              {!isParentPage && <p className="text-[11px] leading-snug mt-0.5 pl-[32px]" style={{ color: "var(--ink-3)" }}>{t("offer_adult_hint")}</p>}
              <button onClick={accept} disabled={saving} data-offer-accept aria-disabled={!canAccept} className="w-full mt-3 py-3.5 rounded-2xl text-[15px] font-bold text-white flex items-center justify-center gap-2 transition-opacity" style={{ background: RED, opacity: canAccept ? 1 : 0.45 }}>
                {saving ? <><Loader2 size={17} className="animate-spin" />{t("offer_saving")}</> : mode === "gate" ? t("offer_accept") : t("offer_accept_short")}
              </button>
              {saveError && <p className="text-[12px] text-center mt-1.5 font-semibold" style={{ color: "var(--soft-red-fg)" }} data-offer-save-error>{saveError}</p>}
              {!canAccept && !saving && !saveError && <p className="text-[11px] text-center mt-1.5" style={{ color: "var(--ink-3)" }}>{isParentPage ? t("offer_parent_fill") : t("offer_tick_both")}</p>}
              {parentFlow && (
                <button onClick={() => { haptic("light"); setStep("parent"); }} data-offer-minor className="w-full mt-2.5 py-3 rounded-2xl text-[13px] font-bold flex items-center justify-center gap-1.5" style={{ border: `1.5px solid ${LINE}`, color: "var(--ink)" }}>
                  <Users size={15} />{t("offer_minor_btn")}
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function OfferDocsCard({ t, status, onOpen }) {
  const line = status.accepted
    ? (status.at && fmtOfferDate(status.at) ? t("offer_accepted_on", { date: fmtOfferDate(status.at) }) : t("offer_accepted"))
    : status.waiting
      ? (status.requestedAt && fmtOfferDate(status.requestedAt) ? t("offer_waiting_parent_on", { date: fmtOfferDate(status.requestedAt) }) : t("offer_waiting_parent"))
      : t("offer_not_accepted");
  const color = status.accepted ? "var(--soft-green-fg)" : status.waiting ? "var(--soft-yellow-fg)" : "var(--ink-3)";
  return (
    <Card className="p-4">
      <h3 className="text-[13.5px] font-bold mb-2.5">{t("offer_docs_title")}</h3>
      <button onClick={() => { haptic("light"); onOpen(); }} data-offer-open className="w-full flex items-center gap-3 px-3.5 py-3 rounded-2xl text-left active:scale-[0.99] transition-transform" style={{ background: "var(--surface-soft)" }}>
        <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ background: RED_L }}><FileText size={17} style={{ color: RED_D }} /></div>
        <div className="flex-1 min-w-0">
          <div className="text-[13px] font-semibold">{t("offer_title")}</div>
          <div className="text-[11.5px] mt-0.5 flex items-center gap-1" style={{ color }}>
            {status.accepted ? <Check size={12} strokeWidth={3} className="shrink-0" /> : status.waiting ? <Clock size={12} className="shrink-0" /> : null}
            <span>{line}</span>
          </div>
        </div>
        <span className="text-[10.5px] font-bold shrink-0 px-2 py-1 rounded-full" style={{ background: "var(--surface-alt)", color: "var(--ink-2)" }}>RU · UZ</span>
        <ChevronRight size={17} className="shrink-0" style={{ color: "var(--ink-3)" }} />
      </button>
    </Card>
  );
}

// Страница родителя: ?offer=<ссылка>. Без Telegram и без входа.
function OfferParentPage() {
  const params = useMemo(() => { try { return new URLSearchParams(window.location.search); } catch { return new URLSearchParams(""); } }, []);
  const token = params.get("offer") || "";
  const lang = useMemo(() => {
    const q = params.get("lang");
    if (q === "uz" || q === "ru") return q;
    try { return (navigator.language || "").toLowerCase().startsWith("uz") ? "uz" : "ru"; } catch { return "ru"; }
  }, []);
  const t = (key, vars) => translate(lang, key, vars);
  const [st, setSt] = useState({ phase: "loading", children: [] });
  const load = async () => {
    setSt({ phase: "loading", children: [] });
    const res = await offerPublicRequest({ offerLinkInfo: { token } });
    if (res && res.ok && Array.isArray(res.children)) setSt({ phase: "ready", children: res.children });
    else if (res && (res.reason === "expired" || res.reason === "bad_link")) setSt({ phase: "bad", children: [] });
    else setSt({ phase: "error", children: [] });
  };
  useEffect(() => { load(); }, []);
  const kids = st.children || [];
  const accepted = kids.length > 0 && kids.every((c) => c.offer && c.offer.version === OFFER_VERSION);
  const acceptedAt = accepted ? kids.map((c) => c.offer.at || "").sort().pop() : null;
  const onAccept = async (docLang, extra) => {
    const res = await offerPublicRequest({ offerLinkAccept: { token, version: OFFER_VERSION, lang: docLang, parentName: extra.parentName, isParent: true, clientAt: new Date().toISOString() } });
    if (res && res.ok && Array.isArray(res.children)) { setSt({ phase: "ready", children: res.children }); haptic("success"); return { ok: true }; }
    if (res && res.reason === "expired") { setSt({ phase: "bad", children: [] }); return { ok: true }; }
    return { ok: false };
  };
  return (
    <div className="theme-light min-h-screen" style={{ background: PAPER, color: INK }} data-offer-parent-page>
      <style>{FONT_IMPORT}</style>
      <style>{THEME_VARS}</style>
      {st.phase === "ready" ? (
        <OfferSheet mode="parent" lang={lang} childNames={kids.map((c) => c.name)} accepted={accepted} acceptedAt={acceptedAt} onAccept={onAccept} />
      ) : (
        <div className="min-h-screen flex items-center justify-center px-6">
          <div className="w-full max-w-sm text-center">
            <div className="w-14 h-14 rounded-3xl mx-auto flex items-center justify-center" style={{ background: RED_L }}>
              {st.phase === "loading" ? <Loader2 size={24} className="animate-spin" style={{ color: RED_D }} /> : <FileText size={24} style={{ color: RED_D }} />}
            </div>
            <div className="text-[17px] font-extrabold mt-4">{st.phase === "loading" ? t("offer_loading") : st.phase === "bad" ? t("offer_link_bad_title") : t("offer_link_error_title")}</div>
            {st.phase !== "loading" && <p className="text-[13px] leading-snug mt-2" style={{ color: "var(--ink-2)" }} data-offer-page-msg={st.phase}>{st.phase === "bad" ? t("offer_link_bad_text") : t("offer_link_error")}</p>}
            {st.phase === "error" && <button onClick={load} className="mt-4 px-5 py-3 rounded-2xl text-[14px] font-bold text-white" style={{ background: RED }}>{t("offer_retry")}</button>}
            <div className="text-[11px] mt-6" style={{ color: "var(--ink-3)" }}>Global Up</div>
          </div>
        </div>
      )}
    </div>
  );
}

// ---- Оферта для родителя: если приложением пользуется ребёнок (v42) ----
// Ребёнок нажимает «Мне нет 18 — отправить оферту родителю»: сервер делает ссылку, ребёнок пересылает её
// в Telegram или копирует. Родитель открывает ссылку на любом телефоне (приложение и вход не нужны),
// читает оферту, вписывает своё имя и принимает. Пока родитель не принял, ребёнок пользуется приложением,
// а оферта напоминает о себе раз в сутки.
const OFFER_WAIT_KEY = "gu_offer_wait";
const OFFER_REMIND_MS = 24 * 3600e3;
function readOfferWait() {
  try {
    const v = JSON.parse(localStorage.getItem(OFFER_WAIT_KEY) || "null");
    if (v && v.version === OFFER_VERSION && Array.isArray(v.ids)) return { at: null, shownAt: 0, ...v };
  } catch {}
  return { version: OFFER_VERSION, ids: [], at: null, shownAt: 0 };
}
function writeOfferWait(v) { try { localStorage.setItem(OFFER_WAIT_KEY, JSON.stringify(v)); } catch {} }
// Ребёнок уже отправлял родителю ссылку на текущую версию оферты (с этого телефона или с другого).
function offerParentAsked(s, wait) {
  return !!(s && ((wait && wait.ids.includes(s.id)) || (s.offerParent && s.offerParent.version === OFFER_VERSION)));
}
function offerParentAskedAt(s, wait) {
  if (s && s.offerParent && s.offerParent.version === OFFER_VERSION && s.offerParent.requestedAt) return s.offerParent.requestedAt;
  return (wait && wait.ids.includes(s && s.id) && wait.at) || null;
}
function offerParentUrl(token, docLang) {
  const base = `${window.location.origin}${window.location.pathname}`;
  return `${base}?offer=${encodeURIComponent(token)}${docLang === "uz" ? "&lang=uz" : ""}`;
}
// Сообщение родителю — сразу на двух языках: на каком языке читает родитель, ребёнок может не знать.
function offerShareText(names) {
  const who = names && names.length ? ` (${names.join(", ")})` : "";
  return `Здравствуйте! Учебный центр Global Up просит родителя ученика${who} ознакомиться с публичной офертой и принять её. Это займёт пару минут — откройте ссылку.\n\n`
    + `Assalomu alaykum! Global Up o‘quv markazi o‘quvchi${who} ota-onasidan ommaviy oferta bilan tanishib, uni qabul qilishni so‘raydi. Bir necha daqiqa vaqt oladi — havolani oching.`;
}
function shareOfferLink(url, text) {
  const shareUrl = `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`;
  const tg = window.Telegram && window.Telegram.WebApp;
  try {
    if (tg && tg.initData && typeof tg.openTelegramLink === "function") { tg.openTelegramLink(shareUrl); return "telegram"; }
  } catch {}
  try {
    if (navigator.share) { navigator.share({ text: `${text}\n${url}` }).catch(() => {}); return "system"; }
  } catch {}
  try { window.open(shareUrl, "_blank", "noopener"); } catch {}
  return "web";
}
async function copyText(s) {
  try { if (navigator.clipboard && navigator.clipboard.writeText) { await navigator.clipboard.writeText(s); return true; } } catch {}
  try {
    const ta = document.createElement("textarea");
    ta.value = s; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    return ok;
  } catch { return false; }
}
// Запрос со страницы родителя: без Telegram и без пароля — только ссылка.
async function offerPublicRequest(payload, timeoutMs = 20000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(EDGE_FUNCTION_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: ANON_KEY, Authorization: `Bearer ${ANON_KEY}` },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    return await res.json();
  } catch {
    return { ok: false, reason: "network" };
  } finally {
    clearTimeout(timer);
  }
}

/* -------------------------------- Профиль -------------------------------- */
function FaqSection({ t }) {
  const [openId, setOpenId] = useState(null);
  const items = [1, 2, 3, 4, 5, 6].map((n) => ({ id: n, q: t(`faq_q${n}`), a: t(`faq_a${n}`) }));
  return (
    <Card className="p-4">
      <h3 className="text-[13.5px] font-bold mb-2.5">{t("faq_title")}</h3>
      <div className="space-y-1.5">
        {items.map((item) => {
          const open = openId === item.id;
          return (
            <div key={item.id} className="rounded-2xl overflow-hidden" style={{ background: "var(--surface-soft)" }}>
              <button onClick={() => setOpenId(open ? null : item.id)} className="w-full flex items-center justify-between gap-2 px-3.5 py-3 text-left">
                <span className="text-[12.5px] font-semibold leading-snug">{item.q}</span>
                <span className="text-[13px] opacity-40 shrink-0 transition-transform duration-150" style={{ transform: open ? "rotate(180deg)" : "none" }}>▾</span>
              </button>
              {open && <div className="px-3.5 pb-3 text-[12.5px] leading-relaxed opacity-70">{item.a}</div>}
            </div>
          );
        })}
      </div>
    </Card>
  );
}

// Значки считаются прямо из уже имеющихся данных — никаких новых полей в базе не нужно.
function computeAchievements(student) {
  const log = [...(student.attendanceLog || [])].sort((a, b) => new Date(b.date) - new Date(a.date));
  let streak = 0;
  for (const r of log) { if (r.present) streak++; else break; }
  const homeworkDone = (student.homework || []).length;
  const homeworkReviewed = (student.homework || []).filter((h) => h.status === "reviewed" || h.status === "auto_accepted").length;
  const goodGrades = log.filter((r) => r.grade >= 4).length + extraGrades(student).filter((g) => g.value >= 4).length;

  const list = [];
  if (streak >= 3) list.push({ icon: Flame, color: BRICK, labelKey: "ach_streak", n: streak });
  if (homeworkDone >= 1) list.push({ icon: BookOpen, color: PURPLE, labelKey: "ach_homework", n: homeworkDone });
  if (homeworkReviewed >= 3) list.push({ icon: CheckCircle2, color: GREEN_D, labelKey: "ach_reviewed", n: homeworkReviewed });
  if (goodGrades >= 3) list.push({ icon: Star, color: GOLD, labelKey: "ach_grades", n: goodGrades });
  if ((student.coins || 0) >= 100) list.push({ icon: CoinsIcon, color: "#B45309", labelKey: "ach_coins", n: student.coins });
  return list;
}

function ProfileTab({ student, onLogout, t, lang, changeLang, theme, changeTheme, onUpdateAvatar, offerStatus, onOpenOffer }) {
  const locale = LOCALE_OF[lang] || "ru-RU";
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const avatarInputRef = useRef(null);
  const handleAvatarPicked = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingAvatar(true);
    await onUpdateAvatar(file);
    setUploadingAvatar(false);
    if (avatarInputRef.current) avatarInputRef.current.value = "";
  };
  return (
    <div className="space-y-3">
      <Card className="p-6 text-center">
        <div className="relative inline-block">
          <Avatar name={student.name} size={72} avatarUrl={student.avatarUrl} />
          <button
            onClick={() => avatarInputRef.current?.click()}
            disabled={uploadingAvatar}
            className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full flex items-center justify-center active:scale-90 transition-transform"
            style={{ background: RED, boxShadow: "0 2px 6px rgba(0,0,0,0.25)", border: "2px solid var(--surface)" }}
          >
            {uploadingAvatar ? <Loader2 size={13} className="text-white animate-spin" /> : <Camera size={13} className="text-white" />}
          </button>
          <input ref={avatarInputRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarPicked} />
        </div>
        <h2 className="text-[17px] font-bold mt-3">{student.name}</h2>
        {student.phone && <p className="text-[13px] opacity-50 mt-0.5">{student.phone}</p>}
        <div className="flex items-center justify-center gap-2 mt-3">
          <span className="text-[13px] font-bold px-3 py-1.5 rounded-full" style={{ background: "var(--soft-yellow-bg)", color: "var(--soft-yellow-fg)" }}><CoinsIcon size={13} className="inline mr-1 -mt-0.5" />{student.coins} GC</span>
          {student.discount > 0 && <span className="text-[13px] font-bold px-3 py-1.5 rounded-full" style={{ background: "var(--soft-green-bg)", color: GREEN_D }}>−{student.discount}%</span>}
        </div>
        {(() => {
          const log = student.attendanceLog || [];
          const totalLessons = log.filter((r) => r.present).length;
          if (totalLessons === 0) return null;
          return (
            <div className="flex items-center justify-center gap-6 mt-4 pt-4" style={{ borderTop: "1px solid var(--line)" }}>
              <div className="text-center">
                <div className="text-[18px] font-extrabold">{totalLessons}</div>
                <div className="text-[10.5px] opacity-45 mt-0.5">{t("profile_lessons_total")}</div>
              </div>
            </div>
          );
        })()}
      </Card>
      {(() => {
        const achievements = computeAchievements(student);
        if (achievements.length === 0) return null;
        return (
          <Card className="p-4">
            <h3 className="text-[13.5px] font-bold mb-2.5">{t("achievements_title")}</h3>
            <div className="flex flex-wrap gap-2">
              {achievements.map((a) => (
                <div key={a.labelKey} className="flex items-center gap-1.5 px-3 py-2 rounded-full" style={{ background: "var(--soft-yellow-bg-2, var(--surface-soft))" }}>
                  <a.icon size={15} style={{ color: a.color }} />
                  <span className="text-[11.5px] font-semibold">{t(a.labelKey, { n: a.n })}</span>
                </div>
              ))}
            </div>
          </Card>
        );
      })()}
      <div>
        <h3 className="text-[13.5px] font-bold mb-2.5 px-1">{t("tab_finance")}</h3>
        <FinanceTab student={student} t={t} lang={lang} />
      </div>
      <Card className="p-4">
        <h3 className="text-[13.5px] font-bold mb-2.5">{t("info_title")}</h3>
        <div className="space-y-2 text-[13px]">
          {(student.groups || []).length === 0 ? (
            <div className="flex items-center justify-between py-1.5"><span className="opacity-50">{t("group_label")}</span><span className="font-medium">—</span></div>
          ) : (
            student.groups.map((g) => (
              <div key={g.id} className="flex items-center justify-between py-1.5" style={{ borderBottom: `1px solid ${LINE}` }}>
                <span className="opacity-50">{g.course}</span>
                <span className="font-medium">{g.name}{g.teacherName ? ` · ${g.teacherName}` : ""}</span>
              </div>
            ))
          )}
        </div>
      </Card>

      {(() => {
        const uniqueTeachers = [...new Map((student.groups || []).filter((g) => g.teacherTelegram).map((g) => [g.teacherTelegram, g])).values()];
        if (!student.adminTelegram && uniqueTeachers.length === 0) return null;
        return (
          <Card className="p-4">
            <h3 className="text-[13.5px] font-bold mb-2.5">{t("contact")}</h3>
            <div className="space-y-2">
              {student.adminTelegram && (
                <a href={`https://t.me/${student.adminTelegram}`} target="_blank" rel="noreferrer" className="w-full flex items-center justify-between px-4 py-3 rounded-2xl" style={{ background: "var(--soft-purple-bg-2)" }}>
                  <span className="text-[13px] font-semibold" style={{ color: "var(--soft-purple-fg)" }}>{t("contact_admin")}</span>
                  <Megaphone size={16} style={{ color: "var(--soft-purple-fg)" }} />
                </a>
              )}
              {uniqueTeachers.map((g) => (
                <a key={g.teacherTelegram} href={`https://t.me/${g.teacherTelegram}`} target="_blank" rel="noreferrer" className="w-full flex items-center justify-between px-4 py-3 rounded-2xl" style={{ background: RED_L }}>
                  <span className="text-[13px] font-semibold" style={{ color: RED_D }}>{t("contact_teacher", { name: g.teacherName || t("teacher_fallback") })}</span>
                  <GraduationCap size={16} style={{ color: RED_D }} />
                </a>
              ))}
            </div>
          </Card>
        );
      })()}
      <FaqSection t={t} />

      {onOpenOffer && <OfferDocsCard t={t} status={offerStatus || { accepted: false, at: null }} onOpen={onOpenOffer} />}

      <Card className="p-4">
        <h3 className="text-[13.5px] font-bold mb-3">{t("settings")}</h3>
        <div className="flex items-center justify-between py-2">
          <span className="text-[13px] opacity-60">{t("language")}</span>
          <div className="flex items-center gap-0.5 p-1 rounded-full" style={{ background: "var(--surface-alt)" }}>
            {["ru", "en", "uz"].map((l) => (
              <button
                key={l}
                onClick={() => changeLang(l)}
                className="w-9 h-9 rounded-full flex items-center justify-center text-[12px] font-extrabold transition-all duration-150"
                style={{ background: lang === l ? "var(--surface)" : "transparent", boxShadow: lang === l ? "0 2px 6px rgba(0,0,0,0.14)" : "none", transform: lang === l ? "scale(1.08)" : "scale(1)" }}
              >
                {LANG_FLAGS[l]}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between py-2 mt-1">
          <span className="text-[13px] opacity-60">{t("theme")}</span>
          <div className="flex items-center gap-0.5 p-1 rounded-full" style={{ background: "var(--surface-alt)" }}>
            <button onClick={() => changeTheme("light")} className="px-3.5 py-1.5 rounded-full text-[12px] font-medium flex items-center gap-1 transition-all duration-150" style={{ background: theme === "light" ? "var(--surface)" : "transparent", boxShadow: theme === "light" ? "0 2px 6px rgba(0,0,0,0.14)" : "none", color: "var(--ink)" }}><Sun size={13} />{t("theme_light")}</button>
            <button onClick={() => changeTheme("dark")} className="px-3.5 py-1.5 rounded-full text-[12px] font-medium flex items-center gap-1 transition-all duration-150" style={{ background: theme === "dark" ? "var(--surface)" : "transparent", boxShadow: theme === "dark" ? "0 2px 6px rgba(0,0,0,0.14)" : "none", color: "var(--ink)" }}><Moon size={13} />{t("theme_dark")}</button>
          </div>
        </div>
      </Card>

      <button onClick={onLogout} className="w-full text-[13px] font-medium py-3 rounded-2xl flex items-center justify-center gap-1.5" style={{ background: "var(--surface-alt)", color: "var(--ink)", opacity: 0.75 }}><LogOut size={14} />{t("logout")}</button>
      <p className="text-center text-[11px] pt-1" style={{ color: "var(--ink-3)" }}>Global Up · {APP_VERSION}</p>
    </div>
  );
}

/* -------------------------------- Экран входа -------------------------------- */
// Причина неудачного входа от сервера (mini-app-data v23) → текст на языке приложения.
const LOGIN_REASON_KEYS = { not_found: "login_err_not_found", no_password: "login_err_no_password", bad_password: "login_err_bad_password", too_many: "login_err_too_many", closed: "login_err_closed" };
function LoginScreen({ phone, setPhone, password, setPassword, loginError, loginLoading, onLogin, lang, changeLang, theme, changeTheme, t }) {
  const [showPass, setShowPass] = useState(false);
  return (
    <div className={`theme-${theme} min-h-screen flex items-center justify-center p-4`} style={{ paddingTop: "calc(16px + var(--gu-safe-top, 0px))", background: PAPER }}>
      <style>{FONT_IMPORT}</style>
      <style>{THEME_VARS}</style>
      <div className="w-full max-w-sm">
        <div className="flex items-center justify-center gap-2.5 mb-5">
          <div className="flex items-center gap-0.5 p-1 rounded-full" style={{ background: "var(--surface-alt)" }}>
            {["ru", "en", "uz"].map((l) => (
              <button
                key={l}
                onClick={() => changeLang(l)}
                className="w-9 h-9 rounded-full flex items-center justify-center text-[12px] font-extrabold transition-all duration-150"
                style={{ background: lang === l ? "var(--surface)" : "transparent", boxShadow: lang === l ? "0 2px 6px rgba(0,0,0,0.14)" : "none", transform: lang === l ? "scale(1.08)" : "scale(1)" }}
              >
                {LANG_FLAGS[l]}
              </button>
            ))}
          </div>
          <button
            onClick={() => changeTheme(theme === "light" ? "dark" : "light")}
            className="w-9 h-9 rounded-full flex items-center justify-center text-[15px]"
            style={{ background: "var(--surface-alt)" }}
          >
            {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
          </button>
        </div>
        <div className="text-center mb-6">
          <div className="w-16 h-16 rounded-3xl mx-auto flex items-center justify-center text-white text-[24px] font-extrabold" style={{ background: `linear-gradient(135deg, ${RED}, ${RED_D})` }}>GU</div>
          <h1 className="text-[19px] font-extrabold mt-3">Global Up</h1>
          <p className="text-[13px] opacity-50 mt-0.5">{t("login_title")}</p>
        </div>
        <Card className="p-6">
          <div className="space-y-3">
            <div>
              <label className="text-[12px] font-medium opacity-50 block mb-1.5">{t("login_phone")}</label>
              <p className="text-[11px] opacity-50 mb-1.5" style={{ marginTop: -4 }}>{t("login_phone_hint")}</p>
              <div className="flex items-center gap-1.5">
                <span className="shrink-0 px-3.5 py-3 rounded-2xl text-[14px] font-semibold" style={{ background: "var(--surface-alt)" }}>+998</span>
                <input
                  inputMode="numeric"
                  value={formatUzPhone((phone || "").replace(/[^0-9]/g, "").replace(/^998/, "").slice(0, 9))}
                  onChange={(e) => {
                    // Вставили номер целиком («+998 90 123 45 67» из сообщения центра или «8 90 …») — берём последние 9 цифр.
                    const d = e.target.value.replace(/[^0-9]/g, "");
                    setPhone("+998 " + formatUzPhone(d.length > 9 ? d.slice(-9) : d));
                  }}
                  autoComplete="tel-national"
                  placeholder="90 123 45 67"
                  className="w-full text-[15px] px-4 py-3 rounded-2xl outline-none"
                  style={{ border: `1.5px solid ${LINE}`, background: PAPER, color: INK }}
                />
              </div>
            </div>
            <div>
              <label className="text-[12px] font-medium opacity-50 block mb-1.5">{t("login_password")}</label>
              <div style={{ position: "relative" }}>
                <input type={showPass ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") onLogin(); }}
                  autoCapitalize="none" autoCorrect="off" autoComplete="current-password" spellCheck={false}
                  className="w-full text-[15px] px-4 py-3 rounded-2xl outline-none" style={{ border: `1.5px solid ${LINE}`, background: PAPER, color: INK, paddingRight: 52, fontFamily: showPass ? "ui-monospace, Menlo, monospace" : undefined }} />
                <button type="button" onClick={() => setShowPass((v) => !v)} aria-label={showPass ? t("login_hide_password") : t("login_show_password")}
                  className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ position: "absolute", right: 6, top: "50%", transform: "translateY(-50%)", color: "var(--ink-3)" }}>
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              <p className="text-[11px] opacity-50 mt-1.5">{t("login_password_hint")}</p>
            </div>
            {loginError && <p className="text-[12px] break-words font-medium" style={{ color: RED_D }}>{loginError}</p>}
            <button onClick={onLogin} disabled={loginLoading} className="w-full text-[15px] font-bold py-3.5 rounded-2xl text-white" style={{ background: RED, opacity: loginLoading ? 0.6 : 1 }}>
              {loginLoading ? "…" : t("login_button")}
            </button>
          </div>
        </Card>
        <p className="text-[11px] opacity-40 mt-4 text-center px-4">{t("login_remember")}</p>
        {/* Открыли на компьютере не через Telegram — подсказываем версию для компьютерного класса. */}
        {!(window.Telegram && window.Telegram.WebApp && window.Telegram.WebApp.initData) && window.innerWidth >= 900 && (
          <a href="?exam" data-exam-link className="block mt-5 text-center text-[13px] font-semibold px-4 py-3 rounded-2xl" style={{ background: "var(--soft-blue-bg)", color: "var(--soft-blue-fg)" }}>{t("login_exam_link")}</a>
        )}
      </div>
    </div>
  );
}

/* ----------------------------------- Переводы ----------------------------------- */
const TRANSLATIONS = {
  ru: {
    voc_title: "Слова", voc_round: "Слов за раз", voc_due_n: "{n} повторить", voc_learned_words: "слов выучено", voc_home_title: "Учить слова", voc_home_sub: "Карточки, тренировки, повторение", voc_hero_title: "Мои слова", voc_hero_learned: "Выучено слов: {n}", voc_review_btn: "Повторить слова ({n})", voc_review_none: "Повторять пока нечего", voc_nothing_due: "Сейчас нечего повторять", voc_my_level: "мой уровень", voc_new_chip: "новый", voc_learned_of: "Выучено {n} из {m}", voc_unit_line: "Выучено {l} · учу {s} · всего {m}", voc_words_n: "Слов: {n}", voc_empty: "По твоему предмету слов пока нет — их загружает центр вместе с тестами.", voc_all_units: "Все юниты", voc_st_new: "Новые", voc_st_learning: "Учу", voc_st_due: "Повторить", voc_st_learned: "Выучено", voc_how_learn: "Как учить", voc_mode_cards: "Карточки", voc_mode_cards_sub: "Смотришь слово, переворачиваешь — видишь перевод", voc_mode_choice: "Выбери перевод", voc_mode_choice_sub: "4 варианта ответа", voc_mode_type: "Напиши слово", voc_mode_type_sub: "Пишешь {l} — так лучше всего запоминается", voc_round_hint: "В одном раунде {n} слов: сначала те, что пора повторить, потом новые.", voc_word_list: "Все слова юнита ({n})", voc_show: "Показать", voc_hide: "Скрыть", voc_done_title: "Раунд пройден!", voc_done_first: "С первого раза верно: {c} из {n}", voc_done_learned: "Выучено новых слов: {n}", voc_done_hint: "Слова с ошибками вернутся на повторение.", voc_back_unit: "К юниту", voc_again: "Ещё раунд", voc_repeat_word: "Ещё раз это слово", voc_tap_flip: "Нажми, чтобы увидеть перевод", voc_dont_know: "Не знаю", voc_know: "Знаю", voc_choose_ru: "Выбери перевод", voc_choose_en: "Выбери слово {l}", voc_right_is: "Правильно:", voc_type_prompt: "Напиши {l}", voc_first_letter: "Первая буква «{l}» · длина {n}", voc_type_ph: "Слово {l}", voc_type_ph_zh: "Иероглифы или пиньинь", voc_zh_hint: "Иероглифов: {n} · можно написать пиньинем, тоны не нужны", voc_show_answer: "Не знаю", voc_check: "Проверить", voc_next: "Дальше", voc_all_n: "Все ({n})", voc_will_all: "Будешь учить все {n} слов сразу: сначала те, что пора повторить, потом новые.", voc_will_n: "Будешь учить {n} слов: сначала те, что пора повторить, потом новые.", voc_will_sel: "Выбрано слов: {n}", voc_hint_sel: "Будешь учить только выбранные слова — любым из трёх способов.", voc_select: "Выбрать слова", voc_select_done: "Готово", voc_sel_hint: "Нажимай на слова, которые хочешь учить, или выбери сразу группу:", voc_sel_all: "Все", voc_sel_new: "Новые", voc_sel_due: "Повторить", voc_sel_hard: "С ошибками", voc_sel_learning: "Учу", voc_sel_clear: "Снять выбор", voc_learn_sel: "Учить выбранные: {n}", voc_choose_short: "Выбрать", voc_search_ph: "Найти слово…", voc_search_none: "Ничего не нашлось",
    test_words_n: "{n} слов",
    vocab_ph_ru: "Перевод на русском", vocab_ph_en: "English word",
    close: "Закрыть", tests_title: "Тесты", tests_sub_todo: "Есть тест", tests_sub_wait: "Ждём учителя", tests_sub_done: "Всё сдано", tests_sub_none: "Пока нет",
    tests_empty: "Учитель ещё не открыл тесты для вашей группы", tests_todo: "Нужно пройти", tests_done: "Сданные и закрытые",
    test_st_new: "Новый", test_st_in_progress: "Начат", test_st_retake: "Нужна пересдача", test_st_needs_teacher: "Повторить с учителем", test_st_checking: "Проверяется", test_st_passed: "Сдан", test_st_failed_final: "Не сдан",
    test_btn_start: "Начать тест", test_btn_continue: "Продолжить", test_btn_retake: "Повторить материал и пересдать", test_btn_result: "Посмотреть результат",
    test_pass_short: "проходной {p}%", test_best: "{s} из {m}", test_attempts_used: "попытка {n} из {m}", test_minutes: "{n} мин",
    test_attempt_n: "Попытка {n} из {m}", test_exercise_n: "Упражнение {n} из {m}", test_exercise_short: "Упражнение {n}", test_points_n: "{n} баллов",
    test_bank: "Слова для ответа — нажми, чтобы вставить", test_pick_letter: "Выбери букву ответа", test_writing_placeholder: "Пиши по-английски…", test_words: "Слов: {n}", test_tr_placeholder: "Перевод на русском или узбекском…", test_en_placeholder: "Напиши по-английски…", test_open_placeholder: "Ответь о себе по-английски…", test_tgt_ph: "Напиши {l}…", test_open_ph: "Ответь о себе {l}…", test_writing_ph: "Пиши {l}…", test_chips_hint: "Нажимай на слова по порядку или пиши сам", test_chips_undo: "слово", test_chips_clear: "Очистить", test_sample: "Образец", test_part_points: "Засчитано частично: {n} из {m}",
    test_submit: "Сдать тест", test_checking: "Проверяем…", test_checking_long: "Проверяем ответы… Это может занять до минуты.",
    test_confirm_title: "Сдать тест?", test_confirm_unanswered: "Без ответа: {n}. Эти вопросы будут засчитаны как неверные.", test_confirm_all: "На все вопросы есть ответ.", test_time_spent: "Время: {time}", test_back_to_test: "Вернуться",
    test_result_title: "Результат теста", test_of_max: "из {m}", test_passed_big: "Тест сдан!", test_failed_big: "Тест не сдан", test_checking_big: "Почти готово",
    test_res_passed: "Отлично! Оценка уже в журнале.", test_res_retake: "Нужно набрать {p}%. Повтори материал по своим ошибкам и пересдай тест.",
    test_res_needs_teacher: "Набрано меньше половины. Учитель проведёт с тобой повторное занятие — после него откроется пересдача.",
    test_res_checking: "Часть ответов проверит учитель — итог появится позже.", test_res_failed_final: "Попытки закончились. Оценка поставлена по лучшей попытке.",
    test_grade_n: "Оценка {n}", test_by_exercise: "Баллы по упражнениям", test_writing_title: "Письменное задание", test_writing_pending_chip: "Проверит учитель", test_writing_pending: "Нейросеть не смогла проверить текст — его проверит учитель.",
    test_mistakes: "Ошибки", test_restudy_title: "Повторение материала", test_restudy_btn: "Повторить материал",
    test_restudy_intro: "Прочитай правило к каждому упражнению, где были ошибки, и посмотри правильные ответы. Потом можно пересдать тест.",
    login_exam_link: "Сдаёшь тест на компьютере в центре? Открыть версию для компьютера →",
    kiosk_title: "Тесты на компьютере", kiosk_sub: "Войди по логину и паролю из сообщения центра", kiosk_login: "Логин (номер телефона)", kiosk_password: "Пароль", kiosk_enter: "Войти", kiosk_fill: "Введите номер телефона и пароль",
    kiosk_shared: "Компьютер общий: вход не запоминается. Когда закончишь — нажми «Выйти». Через 15 минут без действий выход произойдёт сам.", kiosk_logout: "Выйти", kiosk_refresh: "Обновить",
    kiosk_hello: "{name}, выбери тест", kiosk_hint: "Здесь тесты, которые открыл учитель, — по всем твоим предметам.", kiosk_teacher: "учитель {n}", kiosk_no_tests: "Учитель ещё не открыл тесты по этому предмету.",
    kiosk_who: "Кто сдаёт тест?", kiosk_switch: "Сменить ученика", kiosk_idle_title: "Ты здесь?", kiosk_idle_text: "Давно нет действий. Выход через {n} с.", kiosk_idle_stay: "Я здесь",
    kiosk_done_title: "Тест завершён", kiosk_done_text: "Если тестов больше нет — выйди, чтобы следующий ученик не попал в твой аккаунт. Выход сам через {n} с.", kiosk_done_out: "Выйти сейчас", kiosk_done_more: "Пройти ещё тест", kiosk_session_over: "Сеанс закончился — войдите снова",
    test_rules_title: "Правила теста", test_rule_own: "Решай сам — тест показывает, что ты уже знаешь.", test_rule_copy: "Копировать и вставлять текст во время теста нельзя.", test_rule_away: "Если выйдешь из приложения (переводчик, браузер, другое приложение) — учитель это увидит.", test_rule_keyboard: "Подсказки клавиатуры (Т9, автозамену) лучше выключить и писать слова самому — автозамена может испортить ответ.", test_rules_ok: "Понятно, начать",
    test_away_warn: "Ты выходил из теста (раз: {n}). Учитель это увидит.", test_paste_blocked: "Вставлять текст во время теста нельзя", test_copy_blocked: "Копировать текст во время теста нельзя",
    test_retake_plan: "Пересдача: {d}", test_retake_open: "Учитель назначил пересдачу — можно пройти тест ещё раз", test_grades_title: "Оценки за тесты", test_grade_can_retake: "можно пересдать",
    test_restudy_plan: "Повторное занятие с учителем: {d}", test_restudy_note: "Повторить: {n}", test_extra_attempt: "Учитель дал ещё одну попытку",
    hw_redo_wrong_subject: "Похоже, это работа по другому предмету. Сдай её в задание нужного предмета, а сюда — работу по этому предмету.", hw_teacher_will_check: "Работу проверит учитель", hw_teacher_will_check_sub: "Нейросеть не смогла уверенно разобрать работу, поэтому её посмотрит учитель. Ничего делать не нужно.",
    hw_all_courses: "Все предметы", hw_submit_to: "Сдаёшь: {c}", hw_teacher_short: "учитель {n}",
    hw_self_title: "Сдать ДЗ без задания", hw_self_sub: "Учитель не добавил задание? Выбери юнит и отправь фото работы", hw_self_desc: "Выбери предмет и юнит, сфотографируй работу — она уйдёт учителю на проверку.", hw_self_subject: "Предмет", hw_self_unit: "Юнит", hw_self_loading: "Загружаем юниты…", hw_self_other: "Другая тема — написать самому", hw_self_topic_ph: "Например: Present Simple, упр. 3–5", hw_self_photos: "Фото работы (до 5)", hw_self_need_unit: "Выбери юнит или напиши тему", hw_self_need_photo: "Добавь фото работы", hw_self_tag: "Сдано без задания учителя",
    test_retake_btn: "Пересдать тест (попытка {n} из {m})", test_no_retakes: "Пересдач больше нет", test_wait_teacher: "Ждём повторного занятия с учителем", test_attempts_left: "Осталось пересдач: {n}",
    lesson_now: "идёт сейчас", lesson_in_min: "через {m} мин", lesson_in_hm: "через {h} ч {m} мин", lesson_also: "Ещё сегодня",
    homework_short: "Домашка", progress_short: "Прогресс", service_support_lesson_short: "Суппорт-урок", service_topic_reexplain_short: "Объяснить тему", service_materials_only_short: "Материалы",
    hw_sub_todo: "Есть несданные", hw_sub_checking: "Проверяется", hw_sub_done: "Всё сдано", avg_short: "балл", notices_none_short: "Нет новых",
    adm_home_blocked_short: "Закрой ДЗ, чтобы вернуть", adm_home_warn_short: "Закрой ДЗ до урока", hw_all_closed_sub_short: "Отлично!",
    study_title: "Учёба", hw_row_sub_todo: "Нужно: {what}", prog_row_att: "посещаемость {n}%", prog_row_avg: "средний балл {n}", notices_none: "Новых объявлений нет",
    service_support_lesson_sub: "Отдельный урок с учителем", service_topic_reexplain_sub: "Если тема осталась непонятной", service_materials_only_sub: "Презентация или материалы по теме",
    adm_home_blocked: "Нет допуска на урок", adm_home_blocked_sub: "Не закрыто ДЗ подряд: {n}. Нажми, чтобы закрыть", adm_home_warn: "Не закрыто ДЗ подряд: {n}", adm_home_warn_sub: "Закрой ДЗ, чтобы сохранить допуск", adm_home_override: "Учитель допустил тебя к уроку",
    today_lesson_short: "Сегодня", room_short: "каб.", hw_todo_now: "Сделать сейчас", hw_all_tasks: "Все задания", back: "Назад",
    hello_name: "Привет, {name}", next_lesson_label: "Следующий урок", today_short: "сегодня", adm_no_access_short: "Нет допуска на урок", adm_chip_yes: "Допуск", adm_chip_no: "Нет допуска",
    debt_tap_hint: "Нажмите, чтобы узнать, как оплатить", coins_how: "Как получить?", notices_title: "Объявления",
    hw_tasks_count: "дел: {n}", hw_all_closed_short: "Всё закрыто", hw_all_closed_title: "Все ДЗ закрыты", hw_all_closed_sub: "Отлично! Новое задание появится после урока.",
    hw_btn_submit: "Сдать", hw_btn_redo: "Переделать", hw_btn_quiz: "Пройти", hw_task_submit_sub: "нужно сдать", hw_task_redo_sub: "нужно исправить и отправить заново",
    hw_task_quiz_sub: "повтори тему и сдай мини-тест", hw_task_quiz_title: "Мини-тест", hw_task_checking_sub: "нейросеть проверяет…", hw_task_preparing_sub: "готовим повторение темы…", hw_more_tasks: "и ещё {n} — смотрите ниже",
    service_section_hint: "Нужна помощь учителя? Оставьте заявку", my_groups_title: "Мои группы", attendance_more: "Показать больше", attendance_less: "Свернуть",
    tab_home: "Главная", tab_schedule: "Расписание", tab_finance: "Финансы", tab_rating: "Рейтинг", tab_shop: "Магазин", tab_profile: "Профиль",
    debt_label: "Задолженность", no_debt: "Долгов нет", no_finance_data: "Пока нет данных о начислениях", no_payments_yet: "Пока нет оплат",
    mon: "Понедельник", tue: "Вторник", wed: "Среда", thu: "Четверг", fri: "Пятница", sat: "Суббота", sun: "Воскресенье",
    today_badge: "Сегодня", no_lessons_day: "Занятий нет",
    balance: "Баланс", debt: "Долг", debt_none: "Долгов нет", debt_credit_note: "В счёт след. месяца",
    coins: "GlobalCoins", credit_note: "На балансе {sum} сум — уменьшит следующее начисление",
    progress_title: "Мой прогресс", progress_none: "Пока нет данных",
    progress_great: "Отлично! Продолжай в том же духе", progress_ok: "Неплохо, но можно лучше",
    progress_bad: "Много пропусков — постарайся не пропускать",
    trend_up: "Растёт", trend_down: "Снижается", trend_same: "Стабильно",
    lessons_attended: "занятий посещено", streak_days: "подряд без пропусков", avg_grade: "средний балл",
    progress_homework: "ДЗ сдано", progress_coins: "монет",
    homework_show_old: "Показать старые ({n})", hw_tab_tasks: "Задания", hw_tab_checked: "Проверенные", hw_checked_empty: "Здесь появятся твои проверенные ДЗ с разбором — они хранятся всегда.", hw_checked_hint: "Все проверенные работы с разбором и комментариями учителя. Они хранятся всегда.", hw_archived_note: "Задание снято учителем — твоя работа и разбор сохранены.", homework_hide_old: "Скрыть старые",
    no_group: "Пока не закреплена группа", teacher_label: "Преподаватель",
    attendance_grades: "Посещаемость и оценки", no_attendance: "Пока нет отметок посещаемости",
    homework: "Домашнее задание", no_homework: "Пока нет домашних заданий", open_material: "Открыть материал",
    homework_submit: "Сдать работу", homework_submit_again: "Отправить ещё раз",
    homework_pending: "Отправлено — ожидает проверки", homework_reviewed: "Проверено",
    homework_pick_photo: "Фото", homework_pick_file: "Файл", homework_note_placeholder: "Комментарий (необязательно)",
    ai_checking: "Нейросеть проверяет работу… обычно 10–30 секунд", ai_title: "Разбор от нейросети", ai_disclaimer: "Нейросеть может ошибаться. Если не согласны — напишите учителю.", hw_accepted: "Принято ✓", hw_needs_redo: "Нужно доработать", hw_previous_attempt: "Предыдущая попытка", hw_show_notes: "Показать пометки ({n})", hw_submit_fixed: "Отправить исправленную работу", hw_mostly_done_note: "Почти всё сделано. Работу посмотрит учитель.", ai_submit_hint: "Работу сразу проверит нейросеть. Снимайте весь лист целиком, ровно, при хорошем свете, без бликов.", hw_redo_not_readable: "Фото не получилось разобрать. Переснимите ближе, при хорошем свете, весь лист целиком.", hw_redo_irrelevant: "Похоже, на фото не это задание. Проверьте и отправьте фото нужной работы.", hw_redo_not_done: "Задание не выполнено. Сделайте его и отправьте фото.", hw_redo_partial: "Выполнена только часть задания. Доделайте и отправьте ещё раз.", hw_redo_duplicate: "Это фото уже отправлялось раньше. Отправьте фото именно этой работы.", hw_redo_duplicate_other: "Такое фото уже отправлялось. Отправьте фото своей работы.", hw_redo_teacher_redo: "Учитель просит доработать:",
    lesson_cta_title: "Закрой ДЗ: повтори тему и сдай мини-тест", lesson_cta_desc: "{topics} · {n} вопросов · нужно 4 из 5", lesson_start: "Начать", lesson_generating: "Готовим для тебя объяснение темы и мини-тест…", lesson_closed_title: "ДЗ закрыто ✓", lesson_passed_desc: "Мини-тест сдан: {s}", lesson_waived: "Учитель закрыл ДЗ без теста", lesson_out_title: "Попытки закончились", lesson_out_desc: "Тест не сдан за все попытки. Подойди к учителю — он поможет разобраться и закроет ДЗ.", lesson_failed_title: "Тест не сдан ({s})", lesson_failed_desc: "Изучи материал ещё раз — будут новые вопросы", lesson_new_questions_wait: "Готовим новые вопросы…", lesson_reread: "Изучить", lesson_reread_note: "Прочитай объяснение ещё раз внимательно — дальше будет тест с новыми вопросами.", lesson_read_to_unlock: "Дочитай объяснение до конца, чтобы открыть тест", lesson_restudy_btn: "Изучить материал заново", hw_grade_locked: "Оценка появится, когда сдашь мини-тест", quiz_need: "нужно {n} из {t}", quiz_closed_note: "ДЗ закрыто. Оценка выставлена.", quiz_failed_note: "Нужно минимум {n} из {t}. Посмотри правильные ответы, изучи материал заново — и пройди тест с новыми вопросами.", lesson_title: "Повторение темы", lesson_topic: "Тема", step_learn: "Объяснение", step_quiz: "Тест", step_result: "Результат", lesson_rule: "Правило", lesson_examples: "Примеры", lesson_your_mistakes: "Твои ошибки", lesson_tip: "Совет", lesson_go_quiz: "К тесту ({n} вопросов)", quiz_question: "Вопрос {i} из {n}", quiz_next: "Далее", quiz_finish: "Проверить ответы", quiz_checking: "Проверяем…", quiz_passed_title: "Отлично! Тема усвоена", quiz_failed_title: "Пока не получилось", quiz_your_answer: "Твой ответ", quiz_correct_answer: "Правильно", quiz_no_answer: "нет ответа", quiz_done: "Готово", quiz_back_to_result: "К результату теста", lesson_banner: "Закрой ДЗ: повтори тему и сдай мини-тест", lesson_open: "Открыть", adm_blocked_title: "Нет допуска к уроку ({date})", adm_blocked_desc: "не закрыто ДЗ подряд: {n}. Закрой хотя бы одно — допуск вернётся.", adm_warning: "Не закрыто ДЗ подряд: {n}. Ещё одно — и не будет допуска к уроку", adm_warn_mode: "Не закрыто ДЗ подряд: {n}", adm_overridden: "Учитель допустил тебя к уроку ({date})", adm_how_to_close: "Закрыть ДЗ = сдать работу и сдать мини-тест (если он выдан)", adm_item_not_closed: "сдано, но не закрыто", adm_item_not_sent: "не сдано",
    ex_ok: "без ошибок", ex_not_done: "не выполнено", ex_unreadable: "не разобрать", ex_errors_btn: "ошибки ({n})", ex_hide_errors: "скрыть", hw_checked_exercises: "Проверено упражнений: {n}",
    homework_send: "Отправить", cancel: "Отмена", homework_sent: "Домашнее задание отправлено", avatar_updated: "Фото обновлено",
    important_notice: "Важное уведомление",
    your_balance: "Ваш баланс", shop_empty: "Магазин пока пуст", buy: "Купить", buy_confirm: "Точно купить?",
    next_reward_label: "До следующей награды:", coins_left_to_go: "Осталось накопить: {n} GC",
    missing_gc: "Ещё {sum} GC", shop_hint: "После покупки заявка сразу видна администратору и директору — просто дождитесь, когда вам выдадут награду.",
    my_orders: "Мои заказы", order_done: "Выдано", order_pending: "В очереди",
    rank_you: "вы", place_label: "Ваше место", of_label: "из",
    contact: "Связаться", contact_admin: "Написать администрации", contact_teacher: "Написать {name}",
    logout: "Выйти из аккаунта", payment_history: "История оплат",
    login_title: "Вход в систему", login_phone: "Номер телефона", login_password: "Пароль",
    login_button: "Войти", login_error_generic: "Не удалось войти", login_remember: "После первого входа вход запомнится на этом устройстве.",
    login_phone_hint: "Номер из сообщения центра с паролем (ваш или родителя)", login_password_hint: "Большие и маленькие буквы различаются. Нажмите 👁, чтобы проверить пароль.",
    login_show_password: "Показать пароль", login_hide_password: "Скрыть пароль", login_retry: "Попробовать снова",
    login_err_not_found: "Этот номер не найден. Проверьте номер или спросите у администратора, какой номер записан в вашей карточке.",
    login_err_no_password: "Для этого номера ещё не создан пароль. Попросите администратора создать пароль.",
    login_err_bad_password: "Неверный пароль. Введите его точно как в сообщении от центра: большие и маленькие буквы различаются.",
    login_err_too_many: "Слишком много неверных попыток. Подождите 15 минут и попробуйте снова.",
    login_err_closed: "Доступ закрыт администратором. Обратитесь в центр.",
    loading: "Загрузка…", settings: "Настройки", language: "Язык", theme: "Тема",
    theme_light: "Светлая", theme_dark: "Тёмная",
    month_breakdown: "Разбивка по месяцам", discount_label: "Скидка −{pct}%",
    service_section_title: "Сервис",
    service_support_lesson_title: "Записаться на суппорт-урок",
    service_topic_reexplain_title: "Повторное объяснение темы",
    service_materials_only_title: "Нужны только материалы",
    service_support_lesson_desc: "Учитель получит заявку и свяжется с вами, чтобы назначить время.",
    service_topic_reexplain_desc: "Укажите, какую тему нужно объяснить ещё раз — заявка уйдёт учителю.",
    service_materials_only_desc: "Если полноценный урок не нужен, а нужны только презентация/материалы по теме.",
    service_group_label: "Предмет", service_group_placeholder: "Выберите предмет",
    service_topic_label: "Какая тема?", service_topic_placeholder: "Например: прошедшее время, тема 5",
    service_send_btn: "Отправить заявку", service_request_sent: "Заявка отправлена учителю",
    empty_student: "Ученик не найден", refresh: "Обновить",
    rating_title: "Рейтинг группы", rating_subtitle: "{name} · по GlobalCoins", rank_up: "Поднялись с прошлого раза", rank_down: "Опустились с прошлого раза",
    rating_no_group: "Рейтинг появится, когда закрепят группу", rating_empty: "В группе пока никого нет",
    avg_grade_line: "Средний балл: {value}", you_suffix: " (вы)",
    info_title: "Информация", group_label: "Группа", course_label: "Курс", profile_lessons_total: "занятий посещено",
    achievements_title: "Достижения",
    ach_streak: "{n} занятий подряд без пропусков", ach_homework: "Сдано ДЗ: {n}", ach_reviewed: "Проверено ДЗ: {n}",
    ach_grades: "Хороших оценок: {n}", ach_coins: "Накоплено {n} GC",
    recent_payments: "Последние оплаты", teacher_fallback: "преподавателю",
    identity_error: "Не удалось подтвердить личность — откройте приложение заново и попробуйте снова.",
    order_sent: "Заявка отправлена! Дождитесь выдачи у администратора.",
    coins_awarded: "Начислены GlobalCoins!", no_schedule: "не задано", today_lesson_label: "Сегодня у вас занятие", new_grade_popup: "Новая оценка!",
    server_timeout: "Сервер не ответил вовремя — проверьте интернет-соединение и попробуйте ещё раз.",
    server_unreachable: "Нет связи с сервером: {msg}",
    offer_title: "Публичная оферта", offer_doc_lang: "Язык документа", offer_intro: "Чтобы пользоваться приложением, прочитайте публичную оферту Global Up и подтвердите согласие с её условиями. Язык документа можно выбрать выше. Позже оферта всегда доступна в разделе «Профиль → Документы».", offer_for: "Ученики: {names}", offer_check_read: "Я ознакомился(-ась) с публичной офертой и принимаю её условия", offer_check_adult: "Мне исполнилось 18 лет, или я родитель / законный представитель ученика", offer_adult_hint: "Если ученику нет 18 лет, оферту принимает родитель или законный представитель (п. 2.2 оферты).", offer_accept: "Принять и продолжить", offer_accept_short: "Принять оферту", offer_saving: "Сохраняем…", offer_tick_both: "Отметьте обе галочки, чтобы продолжить", offer_accepted_on: "Оферта принята {date}", offer_accepted: "Оферта принята", offer_not_accepted: "Ещё не принята — нажмите, чтобы прочитать", offer_docs_title: "Документы", offer_thanks: "Спасибо! Согласие с офертой сохранено",
    offer_minor_btn: "Мне нет 18 — отправить оферту родителю", offer_parent_title: "Отправьте оферту родителю", offer_parent_text: "Родитель откроет ссылку на своём телефоне, прочитает оферту и примет её. Приложение и вход ему не нужны.", offer_send_tg: "В Telegram", offer_copy: "Скопировать", offer_copied: "Ссылка скопирована — отправьте её родителю", offer_link_making: "Готовим ссылку…", offer_link_error: "Не получилось создать ссылку. Проверьте интернет и попробуйте ещё раз.", offer_retry: "Попробовать ещё раз", offer_continue_later: "Продолжить — родитель примет позже", offer_back_adult: "Мне есть 18 или я родитель — принять самому", offer_waiting_parent: "Ждём согласия родителя", offer_waiting_parent_on: "Ждём согласия родителя · ссылка от {date}", offer_parent_intro: "Ваш ребёнок ({names}) учится в Global Up. Прочитайте публичную оферту и примите её как родитель или законный представитель. Язык документа можно выбрать выше.", offer_parent_name: "Ваши фамилия и имя", offer_parent_name_ph: "Например: Каримова Дилноза", offer_check_parent: "Я родитель / законный представитель ученика ({names})", offer_parent_fill: "Впишите фамилию и имя и отметьте обе галочки", offer_parent_done: "Спасибо! Ребёнок увидит это в приложении Global Up. Страницу можно закрыть.", offer_save_error: "Не получилось сохранить. Проверьте интернет и попробуйте ещё раз.", offer_loading: "Открываем оферту…", offer_link_bad_title: "Ссылка устарела", offer_link_bad_text: "Попросите ребёнка отправить новую ссылку из приложения Global Up: «Профиль» → «Документы» → «Публичная оферта».", offer_link_error_title: "Нет связи",
    faq_title: "Вопросы и ответы",
    faq_q1: "Как начисляются GlobalCoins?",
    faq_a1: "Учитель начисляет монеты за оценки и активность на занятии, за хорошую посещаемость без пропусков, за успехи и достижения, а также 200 монет за каждого приведённого друга, который начал заниматься — подробнее смотрите на главном экране рядом с балансом монет (значок «i»).",
    faq_q2: "Что будет, если пропустить занятие без уважительной причины?",
    faq_a2: "Это отмечается в журнале посещаемости, но урок всё равно нужно оплатить — как за проведённый. Освобождает от оплаты только пропуск по уважительной причине, отмеченный учителем.",
    faq_q3: "Что делать, если заранее знаю, что пропущу занятие по болезни или другой уважительной причине?",
    faq_a3: "Нужно предупредить учителя или администрацию центра заранее — лично или в Telegram.",
    faq_q4: "Как изменить или узнать пароль входа?",
    faq_a4: "Логин и пароль выдаёт администрация центра — при необходимости обратитесь к ним лично или в Telegram, чтобы узнать текущий пароль или получить новый.",
    faq_q5: "Как оплатить за обучение?",
    faq_a5: "Оплата принимается администрацией центра — наличными, картой или переводом. После оплаты сумма сразу отражается в этом приложении.",
    faq_q6: "Что такое баланс и переплата?",
    faq_a6: "Если оплатили больше, чем был долг, разница сохраняется как баланс и автоматически уменьшает следующее начисление за обучение — деньги никогда не пропадают.",
    debt_popup_title: "Есть задолженность",
    debt_popup_text: "За обучение накопился долг — {sum}. Пожалуйста, оплатите его как можно скорее — оплата принимается администрацией центра наличными, картой или переводом.",
    debt_popup_close: "Понятно",
    coins_info_title: "Как заработать GlobalCoins",
    coins_info_referral_title: "Позовите друга — 200 GC",
    coins_info_referral_text: "За каждого друга, который придёт в Global Up по вашей рекомендации и начнёт заниматься — 200 GlobalCoins. Количество друзей не ограничено — приводите сколько угодно. Скажите администрации, кто вас позвал, когда друг придёт записываться.",
    coins_info_grades_title: "Оценки и активность",
    coins_info_grades_text: "Учитель начисляет монеты за хорошие оценки и активность на занятии.",
    coins_info_attendance_title: "Посещаемость",
    coins_info_attendance_text: "За хорошую посещаемость без пропусков.",
    coins_info_achievements_title: "Успехи и достижения",
    coins_info_achievements_text: "Победы на олимпиадах, высокие баллы на тестах и другие достижения.",
  },
  en: {
    voc_title: "Words", voc_round: "Words per round", voc_due_n: "{n} to review", voc_learned_words: "words learned", voc_home_title: "Learn words", voc_home_sub: "Flashcards, practice, review", voc_hero_title: "My words", voc_hero_learned: "Words learned: {n}", voc_review_btn: "Review words ({n})", voc_review_none: "Nothing to review yet", voc_nothing_due: "Nothing to review right now", voc_my_level: "my level", voc_new_chip: "new", voc_learned_of: "Learned {n} of {m}", voc_unit_line: "Learned {l} · learning {s} · total {m}", voc_words_n: "Words: {n}", voc_empty: "No words for your subject yet — the centre uploads them together with the tests.", voc_all_units: "All units", voc_st_new: "New", voc_st_learning: "Learning", voc_st_due: "Review", voc_st_learned: "Learned", voc_how_learn: "How to learn", voc_mode_cards: "Flashcards", voc_mode_cards_sub: "See the word, flip the card — see the translation", voc_mode_choice: "Choose the translation", voc_mode_choice_sub: "4 options", voc_mode_type: "Type the word", voc_mode_type_sub: "Type it {l} — the best way to remember", voc_round_hint: "One round has {n} words: first the ones due for review, then new ones.", voc_word_list: "All unit words ({n})", voc_show: "Show", voc_hide: "Hide", voc_done_title: "Round complete!", voc_done_first: "Right the first time: {c} of {n}", voc_done_learned: "New words learned: {n}", voc_done_hint: "Words you missed will come back for review.", voc_back_unit: "Back to unit", voc_again: "Another round", voc_repeat_word: "This word again", voc_tap_flip: "Tap to see the translation", voc_dont_know: "Don't know", voc_know: "Know it", voc_choose_ru: "Choose the translation", voc_choose_en: "Choose the word {l}", voc_right_is: "Correct:", voc_type_prompt: "Type it {l}", voc_first_letter: "Starts with “{l}” · length {n}", voc_type_ph: "Word {l}", voc_type_ph_zh: "Characters or pinyin", voc_zh_hint: "Characters: {n} · pinyin is fine, tones not needed", voc_show_answer: "Don't know", voc_check: "Check", voc_next: "Next", voc_all_n: "All ({n})", voc_will_all: "You'll learn all {n} words at once: first those due for review, then new ones.", voc_will_n: "You'll learn {n} words: first those due for review, then new ones.", voc_will_sel: "Words selected: {n}", voc_hint_sel: "You'll learn only the selected words — in any of the three ways.", voc_select: "Choose words", voc_select_done: "Done", voc_sel_hint: "Tap the words you want to learn, or pick a group:", voc_sel_all: "All", voc_sel_new: "New", voc_sel_due: "Review", voc_sel_hard: "Mistakes", voc_sel_learning: "Learning", voc_sel_clear: "Clear", voc_learn_sel: "Learn selected: {n}", voc_choose_short: "Choose", voc_search_ph: "Find a word…", voc_search_none: "Nothing found",
    test_words_n: "{n} words",
    vocab_ph_ru: "Russian translation", vocab_ph_en: "English word",
    close: "Close", tests_title: "Tests", tests_sub_todo: "New test", tests_sub_wait: "Waiting for teacher", tests_sub_done: "All done", tests_sub_none: "None yet",
    tests_empty: "Your teacher hasn't opened any tests for your group yet", tests_todo: "To do", tests_done: "Done and closed",
    test_st_new: "New", test_st_in_progress: "Started", test_st_retake: "Retake needed", test_st_needs_teacher: "Review with teacher", test_st_checking: "Being checked", test_st_passed: "Passed", test_st_failed_final: "Not passed",
    test_btn_start: "Start test", test_btn_continue: "Continue", test_btn_retake: "Review and retake", test_btn_result: "See result",
    test_pass_short: "pass {p}%", test_best: "{s} of {m}", test_attempts_used: "attempt {n} of {m}", test_minutes: "{n} min",
    test_attempt_n: "Attempt {n} of {m}", test_exercise_n: "Exercise {n} of {m}", test_exercise_short: "Exercise {n}", test_points_n: "{n} points",
    test_bank: "Words for answers — tap to insert", test_pick_letter: "Choose the answer letter", test_writing_placeholder: "Write in English…", test_words: "Words: {n}", test_tr_placeholder: "Translation in Russian or Uzbek…", test_en_placeholder: "Write in English…", test_open_placeholder: "Answer about yourself in English…", test_tgt_ph: "Write {l}…", test_open_ph: "Answer about yourself {l}…", test_writing_ph: "Write {l}…", test_chips_hint: "Tap the words in order or type yourself", test_chips_undo: "word", test_chips_clear: "Clear", test_sample: "Sample", test_part_points: "Partly correct: {n} of {m}",
    test_submit: "Submit test", test_checking: "Checking…", test_checking_long: "Checking your answers… This can take up to a minute.",
    test_confirm_title: "Submit the test?", test_confirm_unanswered: "Unanswered: {n}. They will count as wrong.", test_confirm_all: "All questions are answered.", test_time_spent: "Time: {time}", test_back_to_test: "Go back",
    test_result_title: "Test result", test_of_max: "of {m}", test_passed_big: "Test passed!", test_failed_big: "Test not passed", test_checking_big: "Almost done",
    test_res_passed: "Great! The grade is in the journal.", test_res_retake: "You need {p}%. Review your mistakes and retake the test.",
    test_res_needs_teacher: "Less than half. Your teacher will review the material with you — then the retake opens.",
    test_res_checking: "The teacher will check some of your answers — the result will appear later.", test_res_failed_final: "No attempts left. The grade is based on your best attempt.",
    test_grade_n: "Grade {n}", test_by_exercise: "Points by exercise", test_writing_title: "Writing task", test_writing_pending_chip: "Teacher will check", test_writing_pending: "The AI couldn't check the text — your teacher will.",
    test_mistakes: "Mistakes", test_restudy_title: "Review", test_restudy_btn: "Review the material",
    test_restudy_intro: "Read the rule for each exercise with mistakes and look at the correct answers. Then you can retake the test.",
    login_exam_link: "Taking a test on a computer at the center? Open the computer version →",
    kiosk_title: "Tests on the computer", kiosk_sub: "Sign in with the login and password from the center's message", kiosk_login: "Login (phone number)", kiosk_password: "Password", kiosk_enter: "Sign in", kiosk_fill: "Enter the phone number and password",
    kiosk_shared: "This computer is shared: your sign-in is not saved. When you finish, press “Sign out”. After 15 minutes of inactivity you will be signed out automatically.", kiosk_logout: "Sign out", kiosk_refresh: "Refresh",
    kiosk_hello: "{name}, choose a test", kiosk_hint: "These are the tests your teachers opened — for all your subjects.", kiosk_teacher: "teacher {n}", kiosk_no_tests: "The teacher hasn't opened any tests for this subject yet.",
    kiosk_who: "Who is taking the test?", kiosk_switch: "Switch student", kiosk_idle_title: "Are you there?", kiosk_idle_text: "No activity for a while. Signing out in {n} s.", kiosk_idle_stay: "I'm here",
    kiosk_done_title: "Test finished", kiosk_done_text: "If you have no more tests, sign out so the next student doesn't get into your account. Automatic sign-out in {n} s.", kiosk_done_out: "Sign out now", kiosk_done_more: "Take another test", kiosk_session_over: "Session ended — please sign in again",
    test_rules_title: "Test rules", test_rule_own: "Work on your own — the test shows what you already know.", test_rule_copy: "Copying and pasting text during the test is not allowed.", test_rule_away: "If you leave the app (translator, browser, another app), your teacher will see it.", test_rule_keyboard: "Better turn off keyboard suggestions and autocorrect and type words yourself — autocorrect can spoil an answer.", test_rules_ok: "Got it, start",
    test_away_warn: "You left the test (times: {n}). Your teacher will see it.", test_paste_blocked: "Pasting text during the test is not allowed", test_copy_blocked: "Copying text during the test is not allowed",
    test_retake_plan: "Retake: {d}", test_retake_open: "Your teacher assigned a retake — you can take the test again", test_grades_title: "Test grades", test_grade_can_retake: "can retake",
    test_restudy_plan: "Review lesson with the teacher: {d}", test_restudy_note: "To review: {n}", test_extra_attempt: "Your teacher gave you one more attempt",
    hw_redo_wrong_subject: "This looks like work for another subject. Submit it to that subject's task, and send this subject's work here.", hw_teacher_will_check: "Your teacher will check this work", hw_teacher_will_check_sub: "The AI couldn't read the work reliably, so your teacher will look at it. Nothing to do.",
    hw_self_title: "Submit homework without a task", hw_self_sub: "No task from your teacher? Pick a unit and send photos of your work", hw_self_desc: "Choose the subject and unit, take photos of your work — it goes to your teacher for checking.", hw_self_subject: "Subject", hw_self_unit: "Unit", hw_self_loading: "Loading units…", hw_self_other: "Other topic — type it yourself", hw_self_topic_ph: "For example: Present Simple, ex. 3–5", hw_self_photos: "Photos of your work (up to 5)", hw_self_need_unit: "Choose a unit or type a topic", hw_self_need_photo: "Add a photo of your work", hw_self_tag: "Submitted without a teacher's task",
    hw_all_courses: "All subjects", hw_submit_to: "Submitting to: {c}", hw_teacher_short: "teacher {n}",
    test_retake_btn: "Retake (attempt {n} of {m})", test_no_retakes: "No retakes left", test_wait_teacher: "Waiting for a review lesson with the teacher", test_attempts_left: "Retakes left: {n}",
    lesson_now: "in progress", lesson_in_min: "in {m} min", lesson_in_hm: "in {h} h {m} min", lesson_also: "Also today",
    homework_short: "Homework", progress_short: "Progress", service_support_lesson_short: "Support lesson", service_topic_reexplain_short: "Explain a topic", service_materials_only_short: "Materials",
    hw_sub_todo: "Not submitted yet", hw_sub_checking: "Being checked", hw_sub_done: "All done", avg_short: "avg", notices_none_short: "Nothing new",
    adm_home_blocked_short: "Close your homework to get it back", adm_home_warn_short: "Close homework before class", hw_all_closed_sub_short: "Great job!",
    study_title: "Study", hw_row_sub_todo: "To do: {what}", prog_row_att: "attendance {n}%", prog_row_avg: "average {n}", notices_none: "No new announcements",
    service_support_lesson_sub: "A separate lesson with a teacher", service_topic_reexplain_sub: "If a topic is still unclear", service_materials_only_sub: "Slides or materials on a topic",
    adm_home_blocked: "Not admitted to class", adm_home_blocked_sub: "Homework not closed in a row: {n}. Tap to close it", adm_home_warn: "Homework not closed in a row: {n}", adm_home_warn_sub: "Close your homework to keep access", adm_home_override: "Your teacher admitted you to class",
    today_lesson_short: "Today", room_short: "room", hw_todo_now: "To do now", hw_all_tasks: "All tasks", back: "Back",
    hello_name: "Hi, {name}", next_lesson_label: "Next lesson", today_short: "today", adm_no_access_short: "Not admitted to class", adm_chip_yes: "Admitted", adm_chip_no: "Not admitted",
    debt_tap_hint: "Tap to see how to pay", coins_how: "How to earn?", notices_title: "Announcements",
    hw_tasks_count: "to do: {n}", hw_all_closed_short: "All closed", hw_all_closed_title: "All homework closed", hw_all_closed_sub: "Great! A new task will appear after class.",
    hw_btn_submit: "Submit", hw_btn_redo: "Redo", hw_btn_quiz: "Start", hw_task_submit_sub: "needs to be submitted", hw_task_redo_sub: "fix it and send again",
    hw_task_quiz_sub: "review the topic and pass the mini-test", hw_task_quiz_title: "Mini-test", hw_task_checking_sub: "the AI is checking…", hw_task_preparing_sub: "preparing the topic review…", hw_more_tasks: "and {n} more — see below",
    service_section_hint: "Need help from a teacher? Send a request", my_groups_title: "My groups", attendance_more: "Show more", attendance_less: "Show less",
    tab_home: "Home", tab_schedule: "Schedule", tab_finance: "Finance", tab_rating: "Rating", tab_shop: "Shop", tab_profile: "Profile",
    debt_label: "Outstanding balance", no_debt: "No debt", no_finance_data: "No charges yet", no_payments_yet: "No payments yet",
    mon: "Monday", tue: "Tuesday", wed: "Wednesday", thu: "Thursday", fri: "Friday", sat: "Saturday", sun: "Sunday",
    today_badge: "Today", no_lessons_day: "No lessons",
    balance: "Balance", debt: "Debt", debt_none: "No debt", debt_credit_note: "Credit for next month",
    coins: "GlobalCoins", credit_note: "Balance: {sum} — will reduce your next charge",
    progress_title: "My progress", progress_none: "No data yet",
    progress_great: "Great! Keep it up", progress_ok: "Not bad, but could be better",
    progress_bad: "Too many absences — try not to miss classes",
    trend_up: "Improving", trend_down: "Declining", trend_same: "Stable",
    lessons_attended: "lessons attended", streak_days: "in a row, no misses", avg_grade: "average grade",
    progress_homework: "homework done", progress_coins: "coins",
    homework_show_old: "Show older ({n})", hw_tab_tasks: "Tasks", hw_tab_checked: "Checked", hw_checked_empty: "Your checked homework with feedback will appear here — it is kept forever.", hw_checked_hint: "All your checked work with feedback and teacher comments. It is kept forever.", hw_archived_note: "The teacher removed this task — your work and feedback are saved.", homework_hide_old: "Hide older",
    no_group: "No group assigned yet", teacher_label: "Teacher",
    attendance_grades: "Attendance & grades", no_attendance: "No attendance records yet",
    homework: "Homework", no_homework: "No homework yet", open_material: "Open material",
    homework_submit: "Submit work", homework_submit_again: "Submit again",
    homework_pending: "Submitted — awaiting review", homework_reviewed: "Reviewed",
    homework_pick_photo: "Photo", homework_pick_file: "File", homework_note_placeholder: "Comment (optional)",
    ai_checking: "The AI is checking your work… usually 10–30 seconds", ai_title: "AI review", ai_disclaimer: "The AI can make mistakes. If you disagree, message your teacher.", hw_accepted: "Accepted ✓", hw_needs_redo: "Needs more work", hw_previous_attempt: "Previous attempt", hw_show_notes: "Show notes ({n})", hw_submit_fixed: "Send the corrected work", hw_mostly_done_note: "Almost done. Your teacher will take a look.", ai_submit_hint: "The AI will check your work right away. Photograph the whole page, straight, in good light, without glare.", hw_redo_not_readable: "We couldn't read the photo. Retake it closer, in good light, with the whole page.", hw_redo_irrelevant: "This doesn't look like this task. Check and send a photo of the right work.", hw_redo_not_done: "The task isn't done. Do it and send a photo.", hw_redo_partial: "Only part of the task is done. Finish it and send again.", hw_redo_duplicate: "This photo was already sent before. Please send a photo of this work.", hw_redo_duplicate_other: "This photo was already sent. Please send a photo of your own work.", hw_redo_teacher_redo: "Your teacher asks you to improve it:",
    lesson_cta_title: "Close your homework: review and pass a mini-test", lesson_cta_desc: "{topics} · {n} questions · need 4 of 5", lesson_start: "Start", lesson_generating: "Preparing a topic review and mini-test for you…", lesson_closed_title: "Homework closed ✓", lesson_passed_desc: "Mini-test passed: {s}", lesson_waived: "Your teacher closed it without the test", lesson_out_title: "No attempts left", lesson_out_desc: "The test wasn't passed in all attempts. Talk to your teacher — they'll help and close the homework.", lesson_failed_title: "Test not passed ({s})", lesson_failed_desc: "Study the material again — new questions are coming", lesson_new_questions_wait: "Preparing new questions…", lesson_reread: "Study", lesson_reread_note: "Read the explanation carefully again — the next test will have new questions.", lesson_read_to_unlock: "Read the explanation to the end to unlock the test", lesson_restudy_btn: "Study the material again", hw_grade_locked: "Your grade appears after you pass the mini-test", quiz_need: "need {n} of {t}", quiz_closed_note: "Homework closed. Grade is set.", quiz_failed_note: "You need at least {n} of {t}. Check the correct answers, study again — then take a test with new questions.", lesson_title: "Topic review", lesson_topic: "Topic", step_learn: "Explanation", step_quiz: "Test", step_result: "Result", lesson_rule: "Rule", lesson_examples: "Examples", lesson_your_mistakes: "Your mistakes", lesson_tip: "Tip", lesson_go_quiz: "To the test ({n} questions)", quiz_question: "Question {i} of {n}", quiz_next: "Next", quiz_finish: "Check answers", quiz_checking: "Checking…", quiz_passed_title: "Great! You've got it", quiz_failed_title: "Not yet", quiz_your_answer: "Your answer", quiz_correct_answer: "Correct", quiz_no_answer: "no answer", quiz_done: "Done", quiz_back_to_result: "Back to test result", lesson_banner: "Close your homework: review and pass a mini-test", lesson_open: "Open", adm_blocked_title: "Not admitted to the lesson ({date})", adm_blocked_desc: "homework not closed in a row: {n}. Close at least one to be admitted again.", adm_warning: "Homework not closed in a row: {n}. One more and you won't be admitted", adm_warn_mode: "Homework not closed in a row: {n}", adm_overridden: "Your teacher admitted you to the lesson ({date})", adm_how_to_close: "Close homework = submit the work and pass the mini-test (if given)", adm_item_not_closed: "sent, not closed", adm_item_not_sent: "not sent",
    ex_ok: "no mistakes", ex_not_done: "not done", ex_unreadable: "unreadable", ex_errors_btn: "mistakes ({n})", ex_hide_errors: "hide", hw_checked_exercises: "Exercises checked: {n}",
    homework_send: "Send", cancel: "Cancel", homework_sent: "Homework submitted", avatar_updated: "Photo updated",
    important_notice: "Important notice",
    your_balance: "Your balance", shop_empty: "Shop is empty for now", buy: "Buy", buy_confirm: "Confirm purchase?",
    next_reward_label: "Next reward:", coins_left_to_go: "{n} GC to go",
    missing_gc: "{sum} GC more needed", shop_hint: "After purchase, the admin and director see your request right away — just wait for them to hand over the reward.",
    my_orders: "My orders", order_done: "Delivered", order_pending: "Pending",
    rank_you: "you", place_label: "Your place", of_label: "of",
    contact: "Contact", contact_admin: "Message admin", contact_teacher: "Message {name}",
    logout: "Log out", payment_history: "Payment history",
    login_title: "Sign in", login_phone: "Phone number", login_password: "Password",
    login_button: "Sign in", login_error_generic: "Sign-in failed", login_remember: "After your first sign-in this device will remember you.",
    login_phone_hint: "The number from the centre's message with your password (yours or your parent's)", login_password_hint: "Capital and small letters are different. Tap 👁 to check the password.",
    login_show_password: "Show password", login_hide_password: "Hide password", login_retry: "Try again",
    login_err_not_found: "This number was not found. Check it or ask the administrator which number is in your profile.",
    login_err_no_password: "No password has been created for this number yet. Ask the administrator to create one.",
    login_err_bad_password: "Wrong password. Type it exactly as in the centre's message: capital and small letters are different.",
    login_err_too_many: "Too many wrong attempts. Wait 15 minutes and try again.",
    login_err_closed: "Access has been closed by the administrator. Please contact the centre.",
    loading: "Loading…", settings: "Settings", language: "Language", theme: "Theme",
    theme_light: "Light", theme_dark: "Dark",
    month_breakdown: "Breakdown by month", discount_label: "Discount −{pct}%",
    service_section_title: "Service",
    service_support_lesson_title: "Book a support lesson",
    service_topic_reexplain_title: "Re-explain a topic",
    service_materials_only_title: "Just need materials",
    service_support_lesson_desc: "Your teacher will get the request and reach out to arrange a time.",
    service_topic_reexplain_desc: "Tell us which topic needs re-explaining — the request goes to your teacher.",
    service_materials_only_desc: "If you don't need a full lesson, just the presentation/materials on a topic.",
    service_group_label: "Subject", service_group_placeholder: "Choose a subject",
    service_topic_label: "Which topic?", service_topic_placeholder: "E.g.: past tense, topic 5",
    service_send_btn: "Send request", service_request_sent: "Request sent to your teacher",
    empty_student: "Student not found", refresh: "Refresh",
    rating_title: "Group rating", rating_subtitle: "{name} · by GlobalCoins", rank_up: "Moved up since last time", rank_down: "Moved down since last time",
    rating_no_group: "Rating will appear once a group is assigned", rating_empty: "No one in the group yet",
    avg_grade_line: "Average grade: {value}", you_suffix: " (you)",
    info_title: "Information", group_label: "Group", course_label: "Course", profile_lessons_total: "lessons attended",
    achievements_title: "Achievements",
    ach_streak: "{n} lessons in a row, no misses", ach_homework: "Homework submitted: {n}", ach_reviewed: "Homework reviewed: {n}",
    ach_grades: "Good grades: {n}", ach_coins: "{n} GC saved up",
    recent_payments: "Recent payments", teacher_fallback: "the teacher",
    identity_error: "Could not verify your identity — please reopen the app and try again.",
    order_sent: "Request sent! Wait for the admin to hand over the reward.",
    coins_awarded: "GlobalCoins awarded!", no_schedule: "not set", today_lesson_label: "You have class today", new_grade_popup: "New grade!",
    server_timeout: "The server did not respond in time — check your connection and try again.",
    server_unreachable: "No connection to server: {msg}",
    offer_title: "Public offer", offer_doc_lang: "Document language", offer_intro: "To use the app, please read the Global Up public offer and confirm that you accept its terms. You can choose the document language above. The offer is always available later in Profile → Documents.", offer_for: "Students: {names}", offer_check_read: "I have read the public offer and accept its terms", offer_check_adult: "I am 18 or older, or I am the student's parent / legal guardian", offer_adult_hint: "If the student is under 18, the offer is accepted by a parent or legal guardian (clause 2.2 of the offer).", offer_accept: "Accept and continue", offer_accept_short: "Accept the offer", offer_saving: "Saving…", offer_tick_both: "Tick both boxes to continue", offer_accepted_on: "Offer accepted on {date}", offer_accepted: "Offer accepted", offer_not_accepted: "Not accepted yet — tap to read", offer_docs_title: "Documents", offer_thanks: "Thank you! Your acceptance has been saved",
    offer_minor_btn: "I'm under 18 — send the offer to my parent", offer_parent_title: "Send the offer to your parent", offer_parent_text: "Your parent opens the link on their phone, reads the offer and accepts it. No app or login needed.", offer_send_tg: "Telegram", offer_copy: "Copy link", offer_copied: "Link copied — send it to your parent", offer_link_making: "Preparing the link…", offer_link_error: "Couldn't create the link. Check your connection and try again.", offer_retry: "Try again", offer_continue_later: "Continue — my parent will accept later", offer_back_adult: "I'm 18+ or a parent — accept myself", offer_waiting_parent: "Waiting for parent's acceptance", offer_waiting_parent_on: "Waiting for parent · link from {date}", offer_parent_intro: "Your child ({names}) studies at Global Up. Please read the public offer and accept it as a parent or legal guardian. You can choose the document language above.", offer_parent_name: "Your full name", offer_parent_name_ph: "e.g. Dilnoza Karimova", offer_check_parent: "I am the parent / legal guardian of the student ({names})", offer_parent_fill: "Enter your name and tick both boxes", offer_parent_done: "Thank you! Your child will see this in the Global Up app. You can close this page.", offer_save_error: "Couldn't save. Check your connection and try again.", offer_loading: "Opening the offer…", offer_link_bad_title: "This link has expired", offer_link_bad_text: "Ask your child to send a new link from the Global Up app: Profile → Documents → Public offer.", offer_link_error_title: "No connection",
    faq_title: "Questions & answers",
    faq_q1: "How are GlobalCoins awarded?",
    faq_a1: "The teacher awards coins for grades and activity in class, for good attendance without misses, for achievements, and 200 coins for every friend you refer who starts studying — see details on the home screen next to the coins balance (the «i» icon).",
    faq_q2: "What happens if I miss a class without an excused reason?",
    faq_a2: "It is marked in the attendance log, but the lesson still has to be paid for, as if you attended. Only an excused absence, marked by the teacher, is free of charge.",
    faq_q3: "What should I do if I know in advance I will miss a class due to illness or another valid reason?",
    faq_a3: "Let the teacher or the center administration know in advance, in person or via Telegram.",
    faq_q4: "How do I change or find out my login password?",
    faq_a4: "The login and password are issued by the center administration. Contact them in person or via Telegram to find out your current password or get a new one.",
    faq_q5: "How do I pay for my classes?",
    faq_a5: "Payments are accepted by the center administration, in cash, by card, or by transfer. The amount is reflected in this app right after payment.",
    faq_q6: "What is the balance / overpayment?",
    faq_a6: "If you paid more than you owed, the difference is kept as a balance and automatically reduces your next charge. The money is never lost.",
    debt_popup_title: "You have an outstanding balance",
    debt_popup_text: "There is a debt of {sum} for your classes. Please pay it as soon as possible — payments are accepted by the center administration in cash, by card, or by transfer.",
    debt_popup_close: "Got it",
    coins_info_title: "How to earn GlobalCoins",
    coins_info_referral_title: "Invite a friend — 200 GC",
    coins_info_referral_text: "For every friend who joins Global Up on your recommendation and starts studying — 200 GlobalCoins. No limit on the number of friends — invite as many as you like. Tell the administration who invited you when your friend enrolls.",
    coins_info_grades_title: "Grades and activity",
    coins_info_grades_text: "The teacher awards coins for good grades and activity in class.",
    coins_info_attendance_title: "Attendance",
    coins_info_attendance_text: "For good attendance without missing classes.",
    coins_info_achievements_title: "Achievements",
    coins_info_achievements_text: "Wins at olympiads, high test scores, and other achievements.",
  },
  uz: {
    voc_title: "So'zlar", voc_round: "Bir martada", voc_due_n: "{n} takrorlash", voc_learned_words: "so'z yodlangan", voc_home_title: "So'z yodlash", voc_home_sub: "Kartochkalar, mashqlar, takrorlash", voc_hero_title: "Mening so'zlarim", voc_hero_learned: "Yodlangan so'zlar: {n}", voc_review_btn: "So'zlarni takrorlash ({n})", voc_review_none: "Hozircha takrorlash yo'q", voc_nothing_due: "Hozir takrorlash kerak emas", voc_my_level: "mening darajam", voc_new_chip: "yangi", voc_learned_of: "{m} dan {n} tasi yodlandi", voc_unit_line: "Yodlandi {l} · o'rganyapman {s} · jami {m}", voc_words_n: "So'zlar: {n}", voc_empty: "Faningiz bo'yicha hozircha so'zlar yo'q — markaz ularni testlar bilan birga yuklaydi.", voc_all_units: "Barcha unitlar", voc_st_new: "Yangi", voc_st_learning: "O'rganyapman", voc_st_due: "Takrorlash", voc_st_learned: "Yodlandi", voc_how_learn: "Qanday o'rganish", voc_mode_cards: "Kartochkalar", voc_mode_cards_sub: "So'zni ko'rasan, kartani aylantirasan — tarjima", voc_mode_choice: "Tarjimani tanla", voc_mode_choice_sub: "4 ta variant", voc_mode_type: "So'zni yoz", voc_mode_type_sub: "{l} yozasan — eng yaxshi yodlash usuli", voc_round_hint: "Bir raundda {n} ta so'z: avval takrorlash kerak bo'lganlari, keyin yangilari.", voc_word_list: "Unitning barcha so'zlari ({n})", voc_show: "Ko'rsatish", voc_hide: "Yashirish", voc_done_title: "Raund tugadi!", voc_done_first: "Birinchi urinishda to'g'ri: {n} dan {c}", voc_done_learned: "Yangi yodlangan so'zlar: {n}", voc_done_hint: "Xato qilingan so'zlar takrorlashga qaytadi.", voc_back_unit: "Unitga", voc_again: "Yana raund", voc_repeat_word: "Bu so'z yana", voc_tap_flip: "Tarjimani ko'rish uchun bos", voc_dont_know: "Bilmayman", voc_know: "Bilaman", voc_choose_ru: "Tarjimani tanla", voc_choose_en: "So'zni tanla ({l})", voc_right_is: "To'g'ri:", voc_type_prompt: "Yoz ({l})", voc_first_letter: "Birinchi harf «{l}» · uzunligi {n}", voc_type_ph: "So'z ({l})", voc_type_ph_zh: "Iyeroglif yoki pinyin", voc_zh_hint: "Iyerogliflar: {n} · pinyin bilan yozish mumkin, tonlar shart emas", voc_show_answer: "Bilmayman", voc_check: "Tekshirish", voc_next: "Keyingi", voc_all_n: "Hammasi ({n})", voc_will_all: "Barcha {n} ta so'zni birdaniga o'rganasan: avval takrorlash kerak bo'lganlari, keyin yangilari.", voc_will_n: "{n} ta so'zni o'rganasan: avval takrorlash kerak bo'lganlari, keyin yangilari.", voc_will_sel: "Tanlangan so'zlar: {n}", voc_hint_sel: "Faqat tanlangan so'zlarni o'rganasan — uchta usulning istalganida.", voc_select: "So'zlarni tanlash", voc_select_done: "Tayyor", voc_sel_hint: "O'rganmoqchi bo'lgan so'zlarni bos yoki guruhni tanla:", voc_sel_all: "Hammasi", voc_sel_new: "Yangilari", voc_sel_due: "Takrorlash", voc_sel_hard: "Xatolilar", voc_sel_learning: "O'rganyapman", voc_sel_clear: "Bekor qilish", voc_learn_sel: "Tanlanganlarni o'rganish: {n}", voc_choose_short: "Tanlash", voc_search_ph: "So'z qidirish…", voc_search_none: "Hech narsa topilmadi",
    test_words_n: "{n} ta so'z",
    vocab_ph_ru: "Ruscha tarjima", vocab_ph_en: "English word",
    close: "Yopish", tests_title: "Testlar", tests_sub_todo: "Yangi test", tests_sub_wait: "O'qituvchini kutamiz", tests_sub_done: "Hammasi topshirildi", tests_sub_none: "Hozircha yo'q",
    tests_empty: "O'qituvchi hali guruhingiz uchun test ochmagan", tests_todo: "Topshirish kerak", tests_done: "Topshirilgan va yopilgan",
    test_st_new: "Yangi", test_st_in_progress: "Boshlangan", test_st_retake: "Qayta topshirish kerak", test_st_needs_teacher: "O'qituvchi bilan takrorlash", test_st_checking: "Tekshirilmoqda", test_st_passed: "Topshirildi", test_st_failed_final: "Topshirilmadi",
    test_btn_start: "Testni boshlash", test_btn_continue: "Davom etish", test_btn_retake: "Takrorlab, qayta topshirish", test_btn_result: "Natijani ko'rish",
    test_pass_short: "o'tish bali {p}%", test_best: "{m} dan {s}", test_attempts_used: "{m} dan {n}-urinish", test_minutes: "{n} daq",
    test_attempt_n: "{m} dan {n}-urinish", test_exercise_n: "{m} dan {n}-mashq", test_exercise_short: "{n}-mashq", test_points_n: "{n} ball",
    test_bank: "Javob uchun so'zlar — qo'yish uchun bosing", test_pick_letter: "Javob harfini tanlang", test_writing_placeholder: "Inglizcha yozing…", test_words: "So'zlar: {n}", test_tr_placeholder: "Rus yoki o'zbek tilidagi tarjima…", test_en_placeholder: "Inglizcha yozing…", test_open_placeholder: "O'zingiz haqingizda inglizcha javob bering…", test_tgt_ph: "Javobni {l} yozing…", test_open_ph: "O'zingiz haqingizda {l} javob bering…", test_writing_ph: "Matnni {l} yozing…", test_chips_hint: "So'zlarni tartib bilan bosing yoki o'zingiz yozing", test_chips_undo: "so'z", test_chips_clear: "Tozalash", test_sample: "Namuna", test_part_points: "Qisman qabul qilindi: {m} dan {n}",
    test_submit: "Testni topshirish", test_checking: "Tekshirilmoqda…", test_checking_long: "Javoblar tekshirilmoqda… Bu bir daqiqagacha vaqt olishi mumkin.",
    test_confirm_title: "Testni topshirasizmi?", test_confirm_unanswered: "Javobsiz: {n}. Ular noto'g'ri deb hisoblanadi.", test_confirm_all: "Barcha savollarga javob berilgan.", test_time_spent: "Vaqt: {time}", test_back_to_test: "Qaytish",
    test_result_title: "Test natijasi", test_of_max: "{m} dan", test_passed_big: "Test topshirildi!", test_failed_big: "Test topshirilmadi", test_checking_big: "Deyarli tayyor",
    test_res_passed: "Ajoyib! Baho jurnalga qo'yildi.", test_res_retake: "{p}% to'plash kerak. Xatolaringiz bo'yicha takrorlab, testni qayta topshiring.",
    test_res_needs_teacher: "Yarmidan kam. O'qituvchi siz bilan qayta dars o'tadi — keyin qayta topshirish ochiladi.",
    test_res_checking: "Ba'zi javoblarni o'qituvchi tekshiradi — natija keyinroq chiqadi.", test_res_failed_final: "Urinishlar tugadi. Baho eng yaxshi urinish bo'yicha qo'yildi.",
    test_grade_n: "Baho {n}", test_by_exercise: "Mashqlar bo'yicha ballar", test_writing_title: "Yozma topshiriq", test_writing_pending_chip: "O'qituvchi tekshiradi", test_writing_pending: "Sun'iy intellekt matnni tekshira olmadi — uni o'qituvchi tekshiradi.",
    test_mistakes: "Xatolar", test_restudy_title: "Mavzuni takrorlash", test_restudy_btn: "Mavzuni takrorlash",
    test_restudy_intro: "Xato bo'lgan har bir mashq qoidasini o'qing va to'g'ri javoblarni ko'ring. Keyin testni qayta topshirish mumkin.",
    login_exam_link: "Markazda kompyuterda test topshiryapsanmi? Kompyuter versiyasini ochish →",
    kiosk_title: "Kompyuterda testlar", kiosk_sub: "Markaz xabaridagi login va parol bilan kiring", kiosk_login: "Login (telefon raqami)", kiosk_password: "Parol", kiosk_enter: "Kirish", kiosk_fill: "Telefon raqami va parolni kiriting",
    kiosk_shared: "Kompyuter umumiy: kirish eslab qolinmaydi. Tugatgach «Chiqish»ni bosing. 15 daqiqa harakatsizlikdan keyin avtomatik chiqiladi.", kiosk_logout: "Chiqish", kiosk_refresh: "Yangilash",
    kiosk_hello: "{name}, testni tanla", kiosk_hint: "Bu yerda o'qituvchilar ochgan testlar — barcha fanlaring bo'yicha.", kiosk_teacher: "o'qituvchi {n}", kiosk_no_tests: "O'qituvchi bu fan bo'yicha hali test ochmagan.",
    kiosk_who: "Testni kim topshiradi?", kiosk_switch: "O'quvchini almashtirish", kiosk_idle_title: "Shu yerdamisan?", kiosk_idle_text: "Uzoq vaqt harakat yo'q. {n} soniyadan keyin chiqiladi.", kiosk_idle_stay: "Shu yerdaman",
    kiosk_done_title: "Test yakunlandi", kiosk_done_text: "Boshqa test bo'lmasa — chiq, keyingi o'quvchi hisobingga kirib qolmasin. {n} soniyadan keyin avtomatik chiqiladi.", kiosk_done_out: "Hozir chiqish", kiosk_done_more: "Yana test topshirish", kiosk_session_over: "Seans tugadi — qayta kiring",
    test_rules_title: "Test qoidalari", test_rule_own: "O'zing yech — test nimani bilishingni ko'rsatadi.", test_rule_copy: "Test paytida matnni nusxalash va qo'yish mumkin emas.", test_rule_away: "Ilovadan chiqsang (tarjimon, brauzer, boshqa ilova) — o'qituvchi buni ko'radi.", test_rule_keyboard: "Klaviatura takliflari va avtotuzatishni o'chirib, so'zlarni o'zing yozganing ma'qul — avtotuzatish javobni buzishi mumkin.", test_rules_ok: "Tushunarli, boshlash",
    test_away_warn: "Testdan chiqding (marta: {n}). O'qituvchi buni ko'radi.", test_paste_blocked: "Test paytida matn qo'yish mumkin emas", test_copy_blocked: "Test paytida matnni nusxalash mumkin emas",
    test_retake_plan: "Qayta topshirish: {d}", test_retake_open: "O'qituvchi qayta topshirishni tayinladi — testni yana topshirish mumkin", test_grades_title: "Test baholari", test_grade_can_retake: "qayta topshirish mumkin",
    test_restudy_plan: "O'qituvchi bilan takroriy dars: {d}", test_restudy_note: "Takrorlash: {n}", test_extra_attempt: "O'qituvchi yana bitta urinish berdi",
    hw_self_title: "Topshiriqsiz uy vazifasini topshirish", hw_self_sub: "O'qituvchi topshiriq qo'shmadimi? Unitni tanlang va ish rasmini yuboring", hw_self_desc: "Fan va unitni tanlang, ishingizni rasmga oling — u o'qituvchiga tekshirishga yuboriladi.", hw_self_subject: "Fan", hw_self_unit: "Unit", hw_self_loading: "Unitlar yuklanmoqda…", hw_self_other: "Boshqa mavzu — o'zim yozaman", hw_self_topic_ph: "Masalan: Present Simple, 3–5-mashqlar", hw_self_photos: "Ish rasmlari (5 tagacha)", hw_self_need_unit: "Unitni tanlang yoki mavzuni yozing", hw_self_need_photo: "Ish rasmini qo'shing", hw_self_tag: "O'qituvchi topshirig'isiz topshirildi",
    hw_redo_wrong_subject: "Bu boshqa fan bo'yicha ishga o'xshaydi. Uni kerakli fan vazifasiga topshir, bu yerga esa shu fan bo'yicha ishni yubor.", hw_teacher_will_check: "Ishni o'qituvchi tekshiradi", hw_teacher_will_check_sub: "Sun'iy intellekt ishni ishonchli o'qiy olmadi, shuning uchun uni o'qituvchi ko'radi. Hech narsa qilish shart emas.",
    hw_all_courses: "Barcha fanlar", hw_submit_to: "Topshirilmoqda: {c}", hw_teacher_short: "o'qituvchi {n}",
    test_retake_btn: "Qayta topshirish ({m} dan {n}-urinish)", test_no_retakes: "Boshqa urinish yo'q", test_wait_teacher: "O'qituvchi bilan qayta darsni kutamiz", test_attempts_left: "Qolgan urinishlar: {n}",
    lesson_now: "hozir davom etmoqda", lesson_in_min: "{m} daqiqadan keyin", lesson_in_hm: "{h} soat {m} daqiqadan keyin", lesson_also: "Bugun yana",
    homework_short: "Uy vazifa", progress_short: "Natijalar", service_support_lesson_short: "Qo'shimcha dars", service_topic_reexplain_short: "Mavzuni tushuntirish", service_materials_only_short: "Materiallar",
    hw_sub_todo: "Topshirilmagan bor", hw_sub_checking: "Tekshirilmoqda", hw_sub_done: "Hammasi topshirildi", avg_short: "baho", notices_none_short: "Yangi yo'q",
    adm_home_blocked_short: "Qaytarish uchun vazifani yoping", adm_home_warn_short: "Darsgacha vazifani yoping", hw_all_closed_sub_short: "Ajoyib!",
    study_title: "O'qish", hw_row_sub_todo: "Kerak: {what}", prog_row_att: "davomat {n}%", prog_row_avg: "o'rtacha {n}", notices_none: "Yangi e'lonlar yo'q",
    service_support_lesson_sub: "O'qituvchi bilan alohida dars", service_topic_reexplain_sub: "Mavzu tushunarsiz qolgan bo'lsa", service_materials_only_sub: "Mavzu bo'yicha taqdimot yoki materiallar",
    adm_home_blocked: "Darsga ruxsat yo'q", adm_home_blocked_sub: "Ketma-ket yopilmagan vazifa: {n}. Yopish uchun bosing", adm_home_warn: "Ketma-ket yopilmagan vazifa: {n}", adm_home_warn_sub: "Ruxsatni saqlash uchun vazifani yoping", adm_home_override: "O'qituvchi sizni darsga qo'ydi",
    today_lesson_short: "Bugun", room_short: "xona", hw_todo_now: "Hozir qilish kerak", hw_all_tasks: "Barcha vazifalar", back: "Orqaga",
    hello_name: "Salom, {name}", next_lesson_label: "Keyingi dars", today_short: "bugun", adm_no_access_short: "Darsga ruxsat yo'q", adm_chip_yes: "Ruxsat bor", adm_chip_no: "Ruxsat yo'q",
    debt_tap_hint: "Qanday to'lashni bilish uchun bosing", coins_how: "Qanday olinadi?", notices_title: "E'lonlar",
    hw_tasks_count: "vazifa: {n}", hw_all_closed_short: "Hammasi yopildi", hw_all_closed_title: "Barcha vazifalar yopildi", hw_all_closed_sub: "Ajoyib! Yangi vazifa darsdan keyin chiqadi.",
    hw_btn_submit: "Topshirish", hw_btn_redo: "Qayta qilish", hw_btn_quiz: "Boshlash", hw_task_submit_sub: "topshirish kerak", hw_task_redo_sub: "tuzatib, qayta yuboring",
    hw_task_quiz_sub: "mavzuni takrorlab, mini-testdan o'ting", hw_task_quiz_title: "Mini-test", hw_task_checking_sub: "sun'iy intellekt tekshirmoqda…", hw_task_preparing_sub: "mavzu takrori tayyorlanmoqda…", hw_more_tasks: "yana {n} ta — pastda",
    service_section_hint: "O'qituvchi yordami kerakmi? Ariza qoldiring", my_groups_title: "Mening guruhlarim", attendance_more: "Ko'proq ko'rsatish", attendance_less: "Yig'ish",
    tab_home: "Asosiy", tab_schedule: "Dars jadvali", tab_finance: "Moliya", tab_rating: "Reyting", tab_shop: "Do'kon", tab_profile: "Profil",
    debt_label: "Qarzdorlik", no_debt: "Qarz yo'q", no_finance_data: "Hozircha hisoblar yo'q", no_payments_yet: "Hozircha to'lovlar yo'q",
    mon: "Dushanba", tue: "Seshanba", wed: "Chorshanba", thu: "Payshanba", fri: "Juma", sat: "Shanba", sun: "Yakshanba",
    today_badge: "Bugun", no_lessons_day: "Dars yo'q",
    balance: "Balans", debt: "Qarz", debt_none: "Qarz yo'q", debt_credit_note: "Keyingi oyga hisobga olinadi",
    coins: "GlobalCoins", credit_note: "Balansda {sum} so'm — keyingi to'lovni kamaytiradi",
    progress_title: "Mening natijam", progress_none: "Hozircha ma'lumot yo'q",
    progress_great: "Ajoyib! Shu tarzda davom eting", progress_ok: "Yomon emas, lekin yaxshiroq bo'lishi mumkin",
    progress_bad: "Ko'p qoldirilgan darslar — darslarni qoldirmaslikka harakat qiling",
    trend_up: "O'smoqda", trend_down: "Pasaymoqda", trend_same: "Barqaror",
    lessons_attended: "dars qatnashildi", streak_days: "ketma-ket, qoldirmasdan", avg_grade: "o'rtacha baho",
    progress_homework: "vazifa topshirildi", progress_coins: "tanga",
    homework_show_old: "Eskilarini ko'rsatish ({n})", hw_tab_tasks: "Vazifalar", hw_tab_checked: "Tekshirilgan", hw_checked_empty: "Bu yerda tahlili bilan tekshirilgan uyga vazifalaringiz paydo bo'ladi — ular doim saqlanadi.", hw_checked_hint: "Tahlil va o'qituvchi izohlari bilan barcha tekshirilgan ishlaringiz. Ular doim saqlanadi.", hw_archived_note: "O'qituvchi vazifani olib tashladi — ishingiz va tahlil saqlangan.", homework_hide_old: "Eskilarini yashirish",
    no_group: "Hali guruh biriktirilmagan", teacher_label: "O'qituvchi",
    attendance_grades: "Davomat va baholar", no_attendance: "Hozircha davomat belgilari yo'q",
    homework: "Uyga vazifa", no_homework: "Hozircha uyga vazifa yo'q", open_material: "Materialni ochish",
    homework_submit: "Ishni topshirish", homework_submit_again: "Yana yuborish",
    homework_pending: "Yuborildi — tekshiruv kutilmoqda", homework_reviewed: "Tekshirildi",
    homework_pick_photo: "Foto", homework_pick_file: "Fayl", homework_note_placeholder: "Izoh (ixtiyoriy)",
    ai_checking: "Sun'iy intellekt ishni tekshirmoqda… odatda 10–30 soniya", ai_title: "Sun'iy intellekt tahlili", ai_disclaimer: "Sun'iy intellekt xato qilishi mumkin. Rozi bo'lmasangiz — o'qituvchiga yozing.", hw_accepted: "Qabul qilindi ✓", hw_needs_redo: "Qayta ishlash kerak", hw_previous_attempt: "Oldingi urinish", hw_show_notes: "Belgilarni ko'rsatish ({n})", hw_submit_fixed: "Tuzatilgan ishni yuborish", hw_mostly_done_note: "Deyarli hammasi bajarilgan. Ishni o'qituvchi ko'radi.", ai_submit_hint: "Ishni darhol sun'iy intellekt tekshiradi. Butun varaqni to'g'ri, yorug'da, yaltiramasdan suratga oling.", hw_redo_not_readable: "Rasmni o'qib bo'lmadi. Yaqinroq, yorug'da, butun varaqni qayta suratga oling.", hw_redo_irrelevant: "Rasmda bu vazifa emasga o'xshaydi. Tekshirib, kerakli ish rasmini yuboring.", hw_redo_not_done: "Vazifa bajarilmagan. Bajaring va rasmini yuboring.", hw_redo_partial: "Vazifaning faqat bir qismi bajarilgan. Tugatib, qayta yuboring.", hw_redo_duplicate: "Bu rasm avval yuborilgan. Aynan shu ish rasmini yuboring.", hw_redo_duplicate_other: "Bu rasm avval yuborilgan. O'z ishingiz rasmini yuboring.", hw_redo_teacher_redo: "O'qituvchi qayta ishlashni so'rayapti:",
    lesson_cta_title: "Vazifani yoping: mavzuni takrorlab, mini-testdan o'ting", lesson_cta_desc: "{topics} · {n} savol · 5 tadan 4 tasi kerak", lesson_start: "Boshlash", lesson_generating: "Siz uchun mavzu izohi va mini-test tayyorlanmoqda…", lesson_closed_title: "Vazifa yopildi ✓", lesson_passed_desc: "Mini-test topshirildi: {s}", lesson_waived: "O'qituvchi vazifani testsiz yopdi", lesson_out_title: "Urinishlar tugadi", lesson_out_desc: "Test barcha urinishlarda topshirilmadi. O'qituvchiga murojaat qiling — u yordam beradi va vazifani yopadi.", lesson_failed_title: "Test topshirilmadi ({s})", lesson_failed_desc: "Materialni qayta o'rganing — yangi savollar bo'ladi", lesson_new_questions_wait: "Yangi savollar tayyorlanmoqda…", lesson_reread: "O'rganish", lesson_reread_note: "Izohni yana diqqat bilan o'qing — keyingi testda yangi savollar bo'ladi.", lesson_read_to_unlock: "Testni ochish uchun izohni oxirigacha o'qing", lesson_restudy_btn: "Materialni qayta o'rganish", hw_grade_locked: "Baho mini-testni topshirgach paydo bo'ladi", quiz_need: "{t} tadan {n} ta kerak", quiz_closed_note: "Vazifa yopildi. Baho qo'yildi.", quiz_failed_note: "Kamida {t} tadan {n} ta kerak. To'g'ri javoblarni ko'ring, qayta o'rganing — so'ng yangi savollar bilan testdan o'ting.", lesson_title: "Mavzu takrori", lesson_topic: "Mavzu", step_learn: "Izoh", step_quiz: "Test", step_result: "Natija", lesson_rule: "Qoida", lesson_examples: "Misollar", lesson_your_mistakes: "Xatolaringiz", lesson_tip: "Maslahat", lesson_go_quiz: "Testga ({n} savol)", quiz_question: "{n} tadan {i}-savol", quiz_next: "Keyingi", quiz_finish: "Javoblarni tekshirish", quiz_checking: "Tekshirilmoqda…", quiz_passed_title: "Ajoyib! Mavzu o'zlashtirildi", quiz_failed_title: "Hozircha bo'lmadi", quiz_your_answer: "Javobingiz", quiz_correct_answer: "To'g'ri javob", quiz_no_answer: "javob yo'q", quiz_done: "Tayyor", quiz_back_to_result: "Test natijasiga", lesson_banner: "Vazifani yoping: mavzuni takrorlab, mini-testdan o'ting", lesson_open: "Ochish", adm_blocked_title: "Darsga ruxsat yo'q ({date})", adm_blocked_desc: "ketma-ket yopilmagan vazifalar: {n}. Bittasini yoping — ruxsat qaytadi.", adm_warning: "Ketma-ket yopilmagan vazifalar: {n}. Yana bittasi — darsga ruxsat bo'lmaydi", adm_warn_mode: "Ketma-ket yopilmagan vazifalar: {n}", adm_overridden: "O'qituvchi sizni darsga ruxsat berdi ({date})", adm_how_to_close: "Vazifani yopish = ishni topshirish va mini-testdan o'tish (agar berilgan bo'lsa)", adm_item_not_closed: "topshirilgan, yopilmagan", adm_item_not_sent: "topshirilmagan",
    ex_ok: "xatosiz", ex_not_done: "bajarilmagan", ex_unreadable: "o'qib bo'lmaydi", ex_errors_btn: "xatolar ({n})", ex_hide_errors: "yashirish", hw_checked_exercises: "Tekshirilgan mashqlar: {n}",
    homework_send: "Yuborish", cancel: "Bekor qilish", homework_sent: "Uyga vazifa yuborildi", avatar_updated: "Rasm yangilandi",
    important_notice: "Muhim xabar",
    your_balance: "Balansingiz", shop_empty: "Do'kon hozircha bo'sh", buy: "Sotib olish", buy_confirm: "Rostdan sotib olasizmi?",
    next_reward_label: "Keyingi sovg'agacha:", coins_left_to_go: "Yana kerak: {n} GC",
    missing_gc: "Yana {sum} GC kerak", shop_hint: "Xarid qilingandan so'ng ariza darhol administrator va direktorga ko'rinadi — sovg'a topshirilishini kuting.",
    my_orders: "Mening buyurtmalarim", order_done: "Topshirildi", order_pending: "Navbatda",
    rank_you: "siz", place_label: "Sizning o'rningiz", of_label: "dan",
    contact: "Bog'lanish", contact_admin: "Administratsiyaga yozish", contact_teacher: "{name}ga yozish",
    logout: "Chiqish", payment_history: "To'lovlar tarixi",
    login_title: "Tizimga kirish", login_phone: "Telefon raqami", login_password: "Parol",
    login_button: "Kirish", login_error_generic: "Kirib bo'lmadi", login_remember: "Birinchi marta kirgandan so'ng bu qurilma sizni eslab qoladi.",
    login_phone_hint: "Markaz parol bilan yuborgan xabardagi raqam (sizniki yoki ota-onangizniki)", login_password_hint: "Katta va kichik harflar farq qiladi. Parolni tekshirish uchun 👁 ni bosing.",
    login_show_password: "Parolni ko'rsatish", login_hide_password: "Parolni yashirish", login_retry: "Qayta urinish",
    login_err_not_found: "Bu raqam topilmadi. Raqamni tekshiring yoki administratordan kartangizda qaysi raqam yozilganini so'rang.",
    login_err_no_password: "Bu raqam uchun hali parol yaratilmagan. Administratordan parol yaratishni so'rang.",
    login_err_bad_password: "Parol noto'g'ri. Uni markaz xabaridagidek aynan kiriting: katta va kichik harflar farq qiladi.",
    login_err_too_many: "Juda ko'p noto'g'ri urinish. 15 daqiqa kuting va qayta urinib ko'ring.",
    login_err_closed: "Kirish administrator tomonidan yopilgan. Markazga murojaat qiling.",
    loading: "Yuklanmoqda…", settings: "Sozlamalar", language: "Til", theme: "Mavzu",
    theme_light: "Yorug'", theme_dark: "Tungi",
    month_breakdown: "Oylar bo'yicha taqsimot", discount_label: "Chegirma −{pct}%",
    service_section_title: "Xizmat",
    service_support_lesson_title: "Qo'shimcha darsga yozilish",
    service_topic_reexplain_title: "Mavzuni qayta tushuntirish",
    service_materials_only_title: "Faqat materiallar kerak",
    service_support_lesson_desc: "O'qituvchingiz so'rovni oladi va vaqt belgilash uchun bog'lanadi.",
    service_topic_reexplain_desc: "Qaysi mavzuni qayta tushuntirish kerakligini yozing — so'rov o'qituvchiga boradi.",
    service_materials_only_desc: "To'liq dars kerak bo'lmasa, faqat taqdimot/materiallar kerak bo'lsa.",
    service_group_label: "Fan", service_group_placeholder: "Fanni tanlang",
    service_topic_label: "Qaysi mavzu?", service_topic_placeholder: "Masalan: o'tgan zamon, 5-mavzu",
    service_send_btn: "So'rovni yuborish", service_request_sent: "So'rov o'qituvchiga yuborildi",
    empty_student: "O'quvchi topilmadi", refresh: "Yangilash",
    rating_title: "Guruh reytingi", rating_subtitle: "{name} · GlobalCoins bo'yicha", rank_up: "Oldingi safardan ko'tarildi", rank_down: "Oldingi safardan pasaydi",
    rating_no_group: "Guruh biriktirilgach reyting paydo bo'ladi", rating_empty: "Guruhda hali hech kim yo'q",
    avg_grade_line: "O'rtacha baho: {value}", you_suffix: " (siz)",
    info_title: "Ma'lumot", group_label: "Guruh", course_label: "Kurs", profile_lessons_total: "dars qatnashildi",
    achievements_title: "Yutuqlar",
    ach_streak: "{n} darsda ketma-ket, qoldirmasdan", ach_homework: "Topshirilgan vazifa: {n}", ach_reviewed: "Tekshirilgan vazifa: {n}",
    ach_grades: "Yaxshi baholar: {n}", ach_coins: "{n} GC to'plandi",
    recent_payments: "So'nggi to'lovlar", teacher_fallback: "o'qituvchiga",
    identity_error: "Shaxsni tasdiqlab bo'lmadi — ilovani qayta oching va yana urinib ko'ring.",
    order_sent: "Ariza yuborildi! Administrator sovg'ani topshirishini kuting.",
    coins_awarded: "GlobalCoins berildi!", no_schedule: "belgilanmagan", today_lesson_label: "Bugun darsingiz bor", new_grade_popup: "Yangi baho!",
    server_timeout: "Server javob bermadi — internetni tekshirib, qayta urinib ko'ring.",
    server_unreachable: "Server bilan aloqa yo'q: {msg}",
    offer_title: "Ommaviy oferta", offer_doc_lang: "Hujjat tili", offer_intro: "Ilovadan foydalanish uchun Global Up ommaviy ofertasini o‘qib chiqing va uning shartlariga roziligingizni tasdiqlang. Hujjat tilini yuqorida tanlashingiz mumkin. Keyinchalik oferta doimo «Profil → Hujjatlar» bo‘limida mavjud.", offer_for: "O‘quvchilar: {names}", offer_check_read: "Ommaviy oferta bilan tanishib chiqdim va uning shartlarini qabul qilaman", offer_check_adult: "Menga 18 yosh to‘lgan yoki men o‘quvchining ota-onasi / qonuniy vakiliman", offer_adult_hint: "Agar o‘quvchi 18 yoshga to‘lmagan bo‘lsa, ofertani ota-onasi yoki qonuniy vakili qabul qiladi (ofertaning 2.2-bandi).", offer_accept: "Qabul qilish va davom etish", offer_accept_short: "Ofertani qabul qilish", offer_saving: "Saqlanmoqda…", offer_tick_both: "Davom etish uchun ikkala belgini qo‘ying", offer_accepted_on: "Oferta qabul qilingan: {date}", offer_accepted: "Oferta qabul qilingan", offer_not_accepted: "Hali qabul qilinmagan — o‘qish uchun bosing", offer_docs_title: "Hujjatlar", offer_thanks: "Rahmat! Ofertaga roziligingiz saqlandi",
    offer_minor_btn: "18 yoshga to‘lmaganman — ofertani ota-onamga yuborish", offer_parent_title: "Ofertani ota-onangizga yuboring", offer_parent_text: "Ota-onangiz havolani o‘z telefonida ochadi, ofertani o‘qiydi va qabul qiladi. Ilova ham, kirish ham kerak emas.", offer_send_tg: "Telegram’da", offer_copy: "Nusxalash", offer_copied: "Havola nusxalandi — uni ota-onangizga yuboring", offer_link_making: "Havola tayyorlanmoqda…", offer_link_error: "Havola yaratilmadi. Internetni tekshirib, qayta urinib ko‘ring.", offer_retry: "Qayta urinish", offer_continue_later: "Davom etish — ota-onam keyinroq qabul qiladi", offer_back_adult: "Menga 18 yosh to‘lgan yoki men ota-onaman — o‘zim qabul qilaman", offer_waiting_parent: "Ota-ona roziligi kutilmoqda", offer_waiting_parent_on: "Ota-ona roziligi kutilmoqda · havola {date}", offer_parent_intro: "Farzandingiz ({names}) Global Up’da o‘qiydi. Ommaviy ofertani o‘qib chiqing va uni ota-ona yoki qonuniy vakil sifatida qabul qiling. Hujjat tilini yuqorida tanlashingiz mumkin.", offer_parent_name: "Familiyangiz va ismingiz", offer_parent_name_ph: "Masalan: Karimova Dilnoza", offer_check_parent: "Men o‘quvchining ota-onasi / qonuniy vakiliman ({names})", offer_parent_fill: "Familiya va ismingizni yozing hamda ikkala belgini qo‘ying", offer_parent_done: "Rahmat! Farzandingiz buni Global Up ilovasida ko‘radi. Sahifani yopishingiz mumkin.", offer_save_error: "Saqlanmadi. Internetni tekshirib, qayta urinib ko‘ring.", offer_loading: "Oferta ochilmoqda…", offer_link_bad_title: "Havola eskirgan", offer_link_bad_text: "Farzandingizdan Global Up ilovasidan yangi havola yuborishini so‘rang: «Profil» → «Hujjatlar» → «Ommaviy oferta».", offer_link_error_title: "Aloqa yo‘q",
    faq_title: "Savol-javoblar",
    faq_q1: "GlobalCoins qanday beriladi?",
    faq_a1: "O'qituvchi darsdagi baho va faollik uchun, qoldirilmagan davomat uchun, yutuqlar uchun, shuningdek taklif qilgan har bir do'stingiz o'qishni boshlasa 200 coin beradi — batafsil bosh ekranda coin balansi yonidagi «i» belgisida.",
    faq_q2: "Uzrli sababsiz darsni qoldirsam nima bo'ladi?",
    faq_a2: "Bu davomat jurnaliga qayd etiladi, lekin dars baribir to'lanishi kerak, xuddi qatnashgandek. Faqat o'qituvchi tomonidan uzrli deb belgilangan sabab to'lovdan ozod qiladi.",
    faq_q3: "Kasallik yoki boshqa uzrli sabab bilan darsni oldindan qoldirishimni bilsam, nima qilishim kerak?",
    faq_a3: "O'qituvchi yoki markaz ma'muriyatini oldindan ogohlantiring, shaxsan yoki Telegram orqali.",
    faq_q4: "Kirish parolimni qanday o'zgartirish yoki bilish mumkin?",
    faq_a4: "Login va parolni markaz ma'muriyati beradi. Joriy parolni bilish yoki yangisini olish uchun ular bilan shaxsan yoki Telegram orqali bog'laning.",
    faq_q5: "O'qish uchun qanday to'lov qilaman?",
    faq_a5: "To'lovlar markaz ma'muriyati tomonidan qabul qilinadi: naqd pul, karta yoki o'tkazma orqali. To'lovdan so'ng summa darhol shu ilovada ko'rinadi.",
    faq_q6: "Balans va ortiqcha to'lov nima?",
    faq_a6: "Agar qarzdan ko'proq to'lasangiz, farq balans sifatida saqlanadi va keyingi to'lovni avtomatik kamaytiradi. Pul hech qachon yo'qolmaydi.",
    debt_popup_title: "Sizda qarz bor",
    debt_popup_text: "O'qish uchun {sum} qarz yig'ildi. Iltimos, imkon qadar tezroq to'lang — to'lovlar markaz ma'muriyati tomonidan naqd pul, karta yoki o'tkazma orqali qabul qilinadi.",
    debt_popup_close: "Tushunarli",
    coins_info_title: "GlobalCoins qanday topiladi",
    coins_info_referral_title: "Do'stingizni taklif qiling — 200 GC",
    coins_info_referral_text: "Sizning tavsiyangiz bilan Global Up'ga kelib o'qishni boshlagan har bir do'stingiz uchun — 200 GlobalCoins. Do'stlar soni cheklanmagan — xohlagancha taklif qiling. Do'stingiz ro'yxatdan o'tayotganda kim taklif qilganini ma'muriyatga ayting.",
    coins_info_grades_title: "Baholar va faollik",
    coins_info_grades_text: "O'qituvchi darsda yaxshi baho va faollik uchun coin beradi.",
    coins_info_attendance_title: "Davomat",
    coins_info_attendance_text: "Darslarni qoldirmasdan yaxshi davomat uchun.",
    coins_info_achievements_title: "Yutuqlar",
    coins_info_achievements_text: "Olimpiadalardagi g'alabalar, testlardan yuqori ballar va boshqa yutuqlar.",
  },
};
function translate(lang, key, vars) {
  let str = (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) || TRANSLATIONS.ru[key] || key;
  if (vars) Object.keys(vars).forEach((k) => { str = str.replace(`{${k}}`, vars[k]); });
  return str;
}
const LOCALE_OF = { ru: "ru-RU", en: "en-US", uz: "uz-Latn" };

/* ----------------------------------- App ----------------------------------- */
function tabsFor(t) {
  return [
    { key: "home", label: t("tab_home"), icon: Home },
    { key: "schedule", label: t("tab_schedule"), icon: Calendar },
    { key: "rating", label: t("tab_rating"), icon: Trophy },
    { key: "shop", label: t("tab_shop"), icon: ShoppingBag },
    { key: "profile", label: t("tab_profile"), icon: User },
  ];
}

/* ============================ Компьютерный класс: тесты на компьютере ============================
   Тот же адрес приложения + «?exam» в конце (например, https://адрес-приложения/?exam).
   Только тесты: вход по логину (номер телефона) и паролю из сообщения центра → тесты по всем предметам
   ученика → тест во весь экран → выход. Компьютер общий, поэтому:
     • вход нигде не сохраняется — только в памяти открытой страницы (обновил страницу — войди заново,
       начатый тест продолжится с того же места);
     • браузер не предлагает запомнить пароль;
     • 15 минут без действий — выход сам (за минуту до этого — предупреждение);
     • после сдачи теста — «Выйти сейчас / Сдать ещё тест», через 60 секунд выход сам. */
const KIOSK_IDLE_MS = 15 * 60 * 1000;
const KIOSK_WARN_MS = 60 * 1000;
const KIOSK_REFRESH_MS = 60 * 1000;
function isExamMode() {
  try {
    const q = new URLSearchParams(window.location.search);
    return q.has("exam") || q.has("class") || /^#?exam$/i.test(window.location.hash || "") || /\/exam\/?$/i.test(window.location.pathname || "");
  } catch { return false; }
}

function ExamKiosk() {
  const [lang, setLang] = useState(() => { try { return localStorage.getItem("gu_lang") || "ru"; } catch { return "ru"; } });
  const t = (key, vars) => translate(lang, key, vars);
  const changeLang = (l) => { setLang(l); try { localStorage.setItem("gu_lang", l); } catch {} };
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [creds, setCreds] = useState(null); // { phone, password } — только в памяти страницы
  const [students, setStudents] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [loginError, setLoginError] = useState("");
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [idleLeft, setIdleLeft] = useState(null);   // секунд до выхода по бездействию
  const [finishLeft, setFinishLeft] = useState(null); // секунд до выхода после сдачи теста
  const lastActRef = useRef(Date.now());
  const credsRef = useRef(null);
  credsRef.current = creds;
  // Пароль скрываем точками без поля type="password" — тогда браузер не предлагает его сохранить.
  const maskByCss = useMemo(() => { try { return !!(window.CSS && CSS.supports && CSS.supports("-webkit-text-security", "disc")); } catch { return false; } }, []);
  const student = students.find((s) => s.id === activeId) || null;

  const logout = () => {
    credsRef.current = null;
    setCreds(null); setStudents([]); setActiveId(null);
    setPhone(""); setPassword(""); setShowPass(false);
    setIdleLeft(null); setFinishLeft(null); setLoginError("");
    try { window.scrollTo(0, 0); } catch {}
  };
  const loginErrorText = (data) => (data && data.loginReason && LOGIN_REASON_KEYS[data.loginReason] ? t(LOGIN_REASON_KEYS[data.loginReason]) : (data && data.loginError) || t("login_error_generic"));
  const doLogin = async () => {
    if (loading) return;
    const p = phone.trim(), pw = password.trim();
    if (p.replace(/[^0-9]/g, "").length < 12 || !pw) { setLoginError(t("kiosk_fill")); return; }
    setLoading(true); setLoginError("");
    const res = await miniAppRequest(null, p, pw, { login: true, exam: true });
    setLoading(false);
    if (res?.error) { setLoginError(res.error); return; }
    if (!res?.linked || !(res.students || []).length) { setLoginError(loginErrorText(res)); return; }
    setPassword(""); setShowPass(false);
    setCreds({ phone: p, password: pw });
    setStudents(res.students);
    setActiveId(res.students.length === 1 ? res.students[0].id : null);
    lastActRef.current = Date.now();
  };
  // Запросы тестов — с логином и паролем из памяти страницы; свежие данные ученика сразу применяем.
  const api = async (extra, timeoutMs) => {
    const c = credsRef.current;
    if (!c) return { error: t("kiosk_session_over") };
    const res = await miniAppRequest(null, c.phone, c.password, extra, timeoutMs);
    if (!credsRef.current) return { error: t("kiosk_session_over") };
    if (res?.linked === false) return { error: t("identity_error") };
    if (res?.students) setStudents(res.students);
    return res;
  };
  const refresh = async () => {
    if (refreshing || !credsRef.current) return;
    setRefreshing(true);
    try { await api({}); } finally { setRefreshing(false); }
  };
  // Раз в минуту — свежий список (учитель открыл тест или отметил повторное занятие).
  useEffect(() => {
    if (!creds) return;
    const id = setInterval(() => { if (document.visibilityState === "visible") api({}); }, KIOSK_REFRESH_MS);
    return () => clearInterval(id);
  }, [creds]);
  // Бездействие: любое движение мыши, клавиша, прокрутка — «ученик здесь».
  useEffect(() => {
    if (!creds) return;
    lastActRef.current = Date.now();
    const bump = () => { lastActRef.current = Date.now(); };
    const evs = ["mousemove", "mousedown", "keydown", "wheel", "touchstart", "scroll", "input"];
    evs.forEach((e) => window.addEventListener(e, bump, true));
    const id = setInterval(() => {
      const idle = Date.now() - lastActRef.current;
      if (idle >= KIOSK_IDLE_MS) { logout(); return; }
      setIdleLeft(idle >= KIOSK_IDLE_MS - KIOSK_WARN_MS ? Math.max(1, Math.ceil((KIOSK_IDLE_MS - idle) / 1000)) : null);
    }, 1000);
    return () => { evs.forEach((e) => window.removeEventListener(e, bump, true)); clearInterval(id); };
  }, [creds]);
  // После сдачи теста — выход через 60 секунд, если ученик не выбрал «Сдать ещё тест».
  useEffect(() => {
    if (finishLeft === null) return;
    if (finishLeft <= 0) { logout(); return; }
    const id = setTimeout(() => setFinishLeft((x) => (x === null ? null : x - 1)), 1000);
    return () => clearTimeout(id);
  }, [finishLeft]);

  const langSwitch = (
    <div className="flex items-center gap-0.5 p-1 rounded-full" style={{ background: "var(--surface-alt)" }}>
      {["ru", "en", "uz"].map((l) => (
        <button key={l} onClick={() => changeLang(l)} className="h-8 px-2.5 rounded-full text-[12px] font-extrabold" style={{ background: lang === l ? "var(--surface)" : "transparent", boxShadow: lang === l ? "0 1px 4px rgba(0,0,0,0.12)" : "none" }}>
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
  const shell = (children) => (
    <div className="theme-light min-h-screen" data-kiosk style={{ background: PAPER, color: INK }}>
      <style>{FONT_IMPORT}</style>
      <style>{THEME_VARS}</style>
      {children}
    </div>
  );

  // ---------- Вход ----------
  if (!creds) {
    return shell(
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="w-full max-w-[440px]">
          <div className="flex justify-end mb-4">{langSwitch}</div>
          <div className="rounded-[28px] p-8" style={{ background: "var(--surface)", boxShadow: "0 10px 40px rgba(26,26,23,0.08)" }}>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-white text-[20px] font-extrabold shrink-0" style={{ background: `linear-gradient(135deg, ${RED}, ${RED_D})` }}>GU</div>
              <div>
                <h1 className="text-[22px] font-extrabold leading-tight">{t("kiosk_title")}</h1>
                <p className="text-[13.5px] mt-0.5" style={{ color: "var(--ink-sub)" }}>{t("kiosk_sub")}</p>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-[13px] font-semibold block mb-1.5" style={{ color: "var(--ink-2)" }}>{t("kiosk_login")}</label>
                <div className="flex items-center gap-2">
                  <span className="shrink-0 px-4 py-3.5 rounded-2xl text-[16px] font-semibold" style={{ background: "var(--surface-alt)" }}>+998</span>
                  <input
                    data-kiosk-login
                    inputMode="numeric"
                    value={formatUzPhone((phone || "").replace(/[^0-9]/g, "").replace(/^998/, "").slice(0, 9))}
                    onChange={(e) => { const d = e.target.value.replace(/[^0-9]/g, ""); setPhone("+998 " + formatUzPhone(d.length > 9 ? d.slice(-9) : d)); setLoginError(""); }}
                    onKeyDown={(e) => { if (e.key === "Enter") document.querySelector("[data-kiosk-password]")?.focus(); }}
                    autoComplete="off" autoFocus placeholder="90 123 45 67"
                    className="w-full text-[17px] px-4 py-3.5 rounded-2xl outline-none" style={{ border: `1.5px solid ${LINE}`, background: PAPER, color: INK }}
                  />
                </div>
              </div>
              <div>
                <label className="text-[13px] font-semibold block mb-1.5" style={{ color: "var(--ink-2)" }}>{t("kiosk_password")}</label>
                <div style={{ position: "relative" }}>
                  <input
                    data-kiosk-password
                    type={maskByCss || showPass ? "text" : "password"}
                    value={password}
                    onChange={(e) => { setPassword(e.target.value); setLoginError(""); }}
                    onKeyDown={(e) => { if (e.key === "Enter") doLogin(); }}
                    autoComplete="off" autoCapitalize="none" autoCorrect="off" spellCheck={false} name="gu-exam-code"
                    className="w-full text-[17px] px-4 py-3.5 rounded-2xl outline-none"
                    style={{ border: `1.5px solid ${LINE}`, background: PAPER, color: INK, paddingRight: 54, WebkitTextSecurity: maskByCss && !showPass ? "disc" : "none", fontFamily: showPass ? "ui-monospace, Menlo, monospace" : undefined }}
                  />
                  <button type="button" onClick={() => setShowPass((v) => !v)} aria-label={showPass ? t("login_hide_password") : t("login_show_password")}
                    className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ position: "absolute", right: 6, top: "50%", transform: "translateY(-50%)", color: "var(--ink-3)" }}>
                    {showPass ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>
              </div>
              {loginError && <p className="text-[13px] font-medium" style={{ color: RED_D }} data-kiosk-error>{loginError}</p>}
              <button onClick={doLogin} disabled={loading} className="w-full text-[16px] font-bold py-4 rounded-2xl text-white flex items-center justify-center gap-2" style={{ background: RED, opacity: loading ? 0.7 : 1 }}>
                {loading && <Loader2 size={18} className="animate-spin" />}{t("kiosk_enter")}
              </button>
            </div>
          </div>
          <p className="text-[12.5px] mt-4 text-center px-4 leading-relaxed" style={{ color: "var(--ink-sub)" }}><Lock size={12} className="inline -mt-0.5 mr-1" />{t("kiosk_shared")}</p>
        </div>
      </div>
    );
  }

  // ---------- Шапка ----------
  const header = (
    <header className="sticky top-0 z-30" style={{ background: "var(--surface)", borderBottom: "1px solid var(--line)" }}>
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center gap-4">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white text-[14px] font-extrabold shrink-0" style={{ background: `linear-gradient(135deg, ${RED}, ${RED_D})` }}>GU</div>
        <div className="min-w-0 flex-1">
          <div className="text-[15px] font-extrabold leading-tight truncate">{student ? student.name : t("kiosk_title")}</div>
          <div className="text-[12px] truncate" style={{ color: "var(--ink-sub)" }}>{student ? (student.groups || []).map((g) => g.course || g.name).join(" · ") : t("kiosk_title")}</div>
        </div>
        {students.length > 1 && student && <button onClick={() => setActiveId(null)} className="text-[13px] font-semibold px-3.5 py-2 rounded-full" style={{ background: "var(--surface-alt)" }}>{t("kiosk_switch")}</button>}
        <button onClick={refresh} className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: "var(--surface-alt)" }} aria-label={t("kiosk_refresh")} title={t("kiosk_refresh")}>
          <RefreshCw size={16} className={refreshing ? "animate-spin" : ""} />
        </button>
        {langSwitch}
        <button onClick={logout} data-kiosk-logout className="text-[14px] font-bold px-5 py-2.5 rounded-full text-white flex items-center gap-2" style={{ background: RED }}><LogOut size={16} />{t("kiosk_logout")}</button>
      </div>
    </header>
  );

  return shell(
    <>
      {header}
      <main className="max-w-6xl mx-auto px-6 py-8">
        {!student ? (
          <div className="max-w-md mx-auto">
            <h1 className="text-[24px] font-extrabold mb-4">{t("kiosk_who")}</h1>
            <div className="space-y-2.5">
              {students.map((s) => (
                <button key={s.id} onClick={() => setActiveId(s.id)} className="w-full text-left rounded-[20px] px-5 py-4 flex items-center gap-3" style={{ background: "var(--surface)", boxShadow: "0 4px 16px rgba(26,26,23,0.06)" }}>
                  <div className="w-11 h-11 rounded-full flex items-center justify-center text-white font-extrabold shrink-0" style={{ background: `linear-gradient(135deg, ${RED}, ${RED_D})` }}>{initials(s.name)}</div>
                  <div className="min-w-0 flex-1"><div className="text-[16px] font-bold">{s.name}</div><div className="text-[12.5px]" style={{ color: "var(--ink-sub)" }}>{(s.groups || []).map((g) => g.course || g.name).join(" · ")}</div></div>
                  <ChevronRight size={18} style={{ color: "var(--ink-3)" }} />
                </button>
              ))}
            </div>
          </div>
        ) : (
          <>
            <div className="mb-6">
              <h1 className="text-[26px] font-extrabold leading-tight">{t("kiosk_hello", { name: String(student.name || "").split(" ")[0] })}</h1>
              <p className="text-[14px] mt-1" style={{ color: "var(--ink-sub)" }}>{t("kiosk_hint")}</p>
            </div>
            <TestsScreen key={student.id} student={student} t={t} lang={lang} api={api} desktop onResultClosed={() => setFinishLeft(60)} />
          </>
        )}
        <p className="text-[12.5px] mt-10 text-center" style={{ color: "var(--ink-3)" }}><Lock size={12} className="inline -mt-0.5 mr-1" />{t("kiosk_shared")}</p>
      </main>
      {finishLeft !== null && idleLeft === null && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6" style={{ background: "rgba(0,0,0,0.5)" }} data-kiosk-finish>
          <div className="anim-pop w-full max-w-md rounded-[28px] p-7 text-center" style={{ background: "var(--surface)" }}>
            <div className="w-14 h-14 rounded-full mx-auto flex items-center justify-center" style={{ background: "var(--soft-green-bg)", color: GREEN_D }}><CheckCircle2 size={28} /></div>
            <div className="text-[21px] font-extrabold mt-3">{t("kiosk_done_title")}</div>
            <p className="text-[14px] mt-2 leading-relaxed" style={{ color: "var(--ink-2)" }}>{t("kiosk_done_text", { n: finishLeft })}</p>
            <div className="flex gap-2.5 mt-6">
              <button onClick={() => setFinishLeft(null)} className="flex-1 py-3.5 rounded-2xl text-[15px] font-semibold" style={{ background: "var(--surface-alt)" }}>{t("kiosk_done_more")}</button>
              <button onClick={logout} className="flex-1 py-3.5 rounded-2xl text-[15px] font-bold text-white" style={{ background: RED }}>{t("kiosk_done_out")}</button>
            </div>
          </div>
        </div>
      )}
      {idleLeft !== null && (
        <div className="fixed inset-0 z-[210] flex items-center justify-center p-6" style={{ background: "rgba(0,0,0,0.55)" }} data-kiosk-idle>
          <div className="anim-pop w-full max-w-md rounded-[28px] p-7 text-center" style={{ background: "var(--surface)" }}>
            <div className="text-[21px] font-extrabold">{t("kiosk_idle_title")}</div>
            <p className="text-[14px] mt-2" style={{ color: "var(--ink-2)" }}>{t("kiosk_idle_text", { n: idleLeft })}</p>
            <div className="flex gap-2.5 mt-6">
              <button onClick={logout} className="flex-1 py-3.5 rounded-2xl text-[15px] font-semibold" style={{ background: "var(--surface-alt)" }}>{t("kiosk_logout")}</button>
              <button onClick={() => { lastActRef.current = Date.now(); setIdleLeft(null); }} className="flex-1 py-3.5 rounded-2xl text-[15px] font-bold text-white" style={{ background: BLUE }}>{t("kiosk_idle_stay")}</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// Приложение ученика. С «?exam» в адресе — компьютерный класс (только тесты, вход по логину и паролю).
export default function ParentApp() {
  const exam = useMemo(() => isExamMode(), []);
  // Ссылка на оферту для родителя (?offer=…) — отдельная страница, без Telegram и без входа.
  const offerPage = useMemo(() => { try { return new URLSearchParams(window.location.search).has("offer"); } catch { return false; } }, []);
  if (offerPage) return <OfferParentPage />;
  return exam ? <ExamKiosk /> : <StudentApp />;
}

function StudentApp() {
  const [phase, setPhase] = useState("loading");
  const [errorMsg, setErrorMsg] = useState("");
  const [students, setStudents] = useState([]);
  const [shopItems, setShopItems] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [initData, setInitData] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const [tab, setTabRaw] = useState("home");
  // Отдельные экраны, открываемые с главной: "homework" | "progress" | "notices" (как вкладка, со стрелкой «назад»).
  const [screen, setScreen] = useState(null);
  const setTab = (k) => { setScreen(null); setTabRaw(k); };
  const openScreen = (sc) => { haptic("light"); setTabRaw("home"); setScreen(sc); try { window.scrollTo({ top: 0 }); } catch {} };
  const [redeeming, setRedeeming] = useState(false);
  const [toast, setToast] = useState("");
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [coinGain, setCoinGain] = useState(null); // { amount } — показывает конфетти, когда монеты выросли
  const lastCoinsRef = useRef({}); // studentId -> последний известный баланс монет
  // Публичная оферта: согласие, запомненное на телефоне, и открыта ли оферта из «Профиля».
  const [offerLocal, setOfferLocal] = useState(readOfferLocal);
  const [offerView, setOfferView] = useState(false);
  const offerSyncRef = useRef(false);
  // Ребёнок отправил ссылку родителю: оферта не мешает пользоваться приложением, но напоминает раз в сутки.
  const [offerWait, setOfferWait] = useState(readOfferWait);
  const [offerGateOpen, setOfferGateOpen] = useState(false);

  // Язык и тема — выбор запоминается на этом устройстве
  const [lang, setLang] = useState(() => { try { return localStorage.getItem("gu_lang") || "ru"; } catch { return "ru"; } });
  const [theme, setTheme] = useState(() => { try { return localStorage.getItem("gu_theme") || "light"; } catch { return "light"; } });
  const t = (key, vars) => translate(lang, key, vars);
  const changeLang = (l) => { setLang(l); try { localStorage.setItem("gu_lang", l); } catch {} };
  const changeTheme = (th) => { setTheme(th); try { localStorage.setItem("gu_theme", th); } catch {} };

  // Оборачивает setStudents: сравнивает баланс монет каждого ученика с прошлым разом
  // и, если он вырос (учитель/админ начислил), показывает конфетти с количеством монет.
  // Так же отслеживаем появление новой хорошей оценки (4 или 5) — если поставили только что,
  // а не просто пришли исторические данные при первой загрузке (lastGradeCountRef ещё не задан).
  const lastGradeCountRef = useRef({});
  const applyStudents = (nextStudents) => {
    let gained = 0;
    let newGrade = null;
    (nextStudents || []).forEach((s) => {
      const prev = lastCoinsRef.current[s.id];
      if (prev !== undefined && s.coins > prev) gained += s.coins - prev;
      lastCoinsRef.current[s.id] = s.coins;

      const goodGrades = (s.attendanceLog || []).filter((r) => r.grade >= 4);
      const latestGrade = [...goodGrades].sort((a, b) => new Date(b.date) - new Date(a.date))[0];
      const prevCount = lastGradeCountRef.current[s.id];
      if (prevCount !== undefined && goodGrades.length > prevCount && latestGrade) newGrade = latestGrade.grade;
      lastGradeCountRef.current[s.id] = goodGrades.length;
    });
    if (gained > 0) setCoinGain({ amount: gained });
    else if (newGrade) setCoinGain({ grade: newGrade });
    setStudents(nextStudents || []);
  };

  const loginErrorText = (data) => (data.loginReason && LOGIN_REASON_KEYS[data.loginReason] ? t(LOGIN_REASON_KEYS[data.loginReason]) : data.loginError);
  const loadWithCreds = async (data0, phoneVal, passwordVal, extra) => {
    try {
      const data = phoneVal ? await fetchMyData(data0, phoneVal, passwordVal, undefined, undefined, extra) : await fetchMyData(data0);
      if (data.error) {
        const full = data.debug ? `${data.error} — ${JSON.stringify(data.debug)}` : data.error;
        if (phoneVal) { setLoginError(full); setPhase("not_linked"); return; }
        setErrorMsg(full); setPhase("error"); return;
      }
      if (!data.linked) {
        if (phoneVal) setLoginError(loginErrorText(data) || t("login_error_generic"));
        // Сохранённый номер или пароль больше не подходит (пароль сменили, номер убрали) — забываем его,
        // чтобы приложение не пробовало его при каждом открытии.
        if (phoneVal && !extra?.login && data.loginReason && data.loginReason !== "too_many") { storageRemove("gu_phone"); storageRemove("gu_password"); }
        setPhase("not_linked");
        return;
      }
      applyStudents(data.students);
      setShopItems(data.shopItems || []);
      setActiveId(data.students[0]?.id || null);
      setPhase("ready");
      if (phoneVal && passwordVal) {
        storageSet("gu_phone", phoneVal); storageSet("gu_password", passwordVal);
      }
    } catch (e) {
      setErrorMsg(String(e?.message || e));
      setPhase("error");
    }
  };

  const [refreshing, setRefreshing] = useState(false);
  const pendingMutationsRef = useRef(0); // считает, идёт ли сейчас отправка ДЗ или покупка в магазине
  const lastMutationAppliedRef = useRef(0); // увеличивается каждый раз, когда такое действие реально применило новые данные
  const silentRefresh = async () => {
    if (phase !== "ready") return;
    setRefreshing(true);
    // Запоминаем "версию" действий ДО отправки запроса — если пока он летит, успеет применится
    // отправка ДЗ или покупка, этот снимок может быть сделан раньше них и уже устарел.
    const mutationVersionAtStart = lastMutationAppliedRef.current;
    try {
      const data = await fetchMyData(initData, phone.trim() || null, password.trim() || null);
      if (pendingMutationsRef.current > 0) return; // есть незавершённое действие — не затираем его своим (возможно устаревшим) снимком
      if (lastMutationAppliedRef.current !== mutationVersionAtStart) return; // за время ожидания уже применилось действие — пропускаем устаревший снимок
      if (!data.error && data.linked) {
        applyStudents(data.students);
        setShopItems(data.shopItems || []);
      }
    } finally {
      setRefreshing(false);
    }
  };

  // "Потянуть вниз, чтобы обновить" — привычный мобильный жест. Работает только если страница
  // уже прокручена ровно до самого верха (иначе это просто обычная прокрутка контента).
  const [pullDistance, setPullDistance] = useState(0);
  const pullStartYRef = useRef(null);
  const PULL_THRESHOLD = 64;
  useEffect(() => {
    const onTouchStart = (e) => {
      if (window.scrollY <= 0 && phase === "ready") pullStartYRef.current = e.touches[0].clientY;
    };
    const onTouchMove = (e) => {
      if (pullStartYRef.current === null) return;
      const diff = e.touches[0].clientY - pullStartYRef.current;
      if (diff > 0 && window.scrollY <= 0) setPullDistance(Math.min(diff * 0.5, PULL_THRESHOLD * 1.4));
      else { pullStartYRef.current = null; setPullDistance(0); }
    };
    const onTouchEnd = () => {
      if (pullStartYRef.current !== null && pullDistance >= PULL_THRESHOLD) {
        haptic("light");
        silentRefresh();
      }
      pullStartYRef.current = null;
      setPullDistance(0);
    };
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [pullDistance, phase]);

  // Цвет шапки/фона Telegram под тему приложения — в полноэкранном режиме от него зависит, будут ли
  // видны часы и значки телефона сверху (светлые на тёмном фоне, тёмные на светлом).
  useEffect(() => {
    const tg = window.Telegram?.WebApp;
    if (!tg) return;
    const color = theme === "dark" ? "#16171C" : "#F7F5F0";
    // Сверху теперь красная фирменная шапка — красим под неё и полосу Telegram (часы будут светлыми).
    const headerColor = theme === "dark" ? "#5B1414" : "#DC2626";
    try { tg.setHeaderColor && tg.setHeaderColor(headerColor); } catch {}
    try { tg.setBackgroundColor && tg.setBackgroundColor(color); } catch {}
    try { tg.setBottomBarColor && tg.setBottomBarColor(color); } catch {}
  }, [theme]);

  useEffect(() => {
    // Запрещаем зум страницы (иначе на iPhone/Android при определённых жестах или при фокусе
    // на поле ввода экран мог неожиданно "приближаться" и увеличиваться) — правим тег viewport
    // прямо здесь в коде, чтобы не зависеть от отдельного файла index.html.
    let viewportTag = document.querySelector('meta[name="viewport"]');
    if (!viewportTag) {
      viewportTag = document.createElement("meta");
      viewportTag.name = "viewport";
      document.head.appendChild(viewportTag);
    }
    viewportTag.content = "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover";

    const tg = window.Telegram?.WebApp;
    if (tg) {
      tg.ready();
      tg.expand();
      // Отступы под системные элементы: в полноэкранном режиме сверху лежат часы телефона и кнопки
      // Telegram («Закрыть», «⋯»), снизу — полоска «домой». Telegram сообщает их размеры, а мы кладём
      // их в CSS-переменные --gu-safe-top / --gu-safe-bottom, на которые опирается весь интерфейс.
      const applySafeArea = () => {
        const sa = tg.safeAreaInset || {};
        const ca = tg.contentSafeAreaInset || {};
        const root = document.documentElement.style;
        root.setProperty("--gu-safe-top", `${(sa.top || 0) + (ca.top || 0)}px`);
        root.setProperty("--gu-safe-bottom", `${(sa.bottom || 0) + (ca.bottom || 0)}px`);
      };
      applySafeArea();
      ["safeAreaChanged", "contentSafeAreaChanged", "fullscreenChanged", "viewportChanged"].forEach((ev) => { try { tg.onEvent(ev, applySafeArea); } catch {} });
      // Полноэкранный режим — только на телефонах (на компьютере он растянул бы окно Telegram на весь монитор).
      const isPhone = ["ios", "android", "android_x"].includes(tg.platform);
      const supports = (v) => { try { return !!tg.isVersionAtLeast && tg.isVersionAtLeast(v); } catch { return false; } };
      if (isPhone && supports("8.0") && tg.requestFullscreen && !tg.isFullscreen) { try { tg.requestFullscreen(); } catch {} }
      // Чтобы приложение не закрывалось случайным свайпом вниз (особенно при «потянуть, чтобы обновить»).
      if (supports("7.7") && tg.disableVerticalSwipes) { try { tg.disableVerticalSwipes(); } catch {} }
    }
    const data0 = tg?.initData || "";
    setInitData(data0);
    (async () => {
      // Сначала пробуем без пароля (сработает, если Telegram уже привязан).
      const first = await fetchMyData(data0);
      if (first.linked) {
        applyStudents(first.students);
        setShopItems(first.shopItems || []);
        setActiveId(first.students[0]?.id || null);
        setPhase("ready");
        return;
      }
      // Не привязан — пробуем логин/пароль, сохранённые с прошлого раза на этом устройстве.
      const savedPhone = await storageGet("gu_phone", true);
      const savedPassword = await storageGet("gu_password", true);
      if (savedPhone && savedPassword) {
        setPhone(savedPhone); setPassword(savedPassword);
        await loadWithCreds(data0, savedPhone, savedPassword);
        return;
      }
      // Сервер не ответил — показываем причину на экране входа (иначе казалось бы, что «не пускает»).
      if (first.error) setLoginError(String(first.error));
      setPhase("not_linked");
    })();
  }, []);

  // Обновляем данные сами: когда приложение снова становится видимым и каждые 25 секунд, пока открыто.
  useEffect(() => {
    const onVisible = () => { if (document.visibilityState === "visible") silentRefresh(); };
    document.addEventListener("visibilitychange", onVisible);
    const interval = setInterval(() => silentRefresh(), 25000);
    return () => { document.removeEventListener("visibilitychange", onVisible); clearInterval(interval); };
  }, [phase, initData, phone, password]);

  // Пока нейросеть проверяет чью-то работу — обновляем данные чаще (раз в 5 секунд), чтобы разбор
  // появился почти сразу. Как только проверок «в процессе» нет, возвращаемся к обычным 25 секундам.
  const hasChecking = (students || []).some((st) => (st.homework || []).some((h) => h.aiStatus === "checking" || h.aiLessonStatus === "generating" || h.aiLessonStatus === "regenerating"));
  useEffect(() => {
    if (!hasChecking) return;
    const fast = setInterval(() => silentRefresh(), 5000);
    return () => clearInterval(fast);
  }, [hasChecking, phase, initData, phone, password]);

  const handleLogin = async () => {
    if (!phone.trim() || !password.trim()) return;
    setLoginError("");
    setLoginLoading(true);
    try {
      // login: true — проверить номер и пароль, даже если этот Telegram уже открывает другого ученика.
      await loadWithCreds(initData, phone.trim(), password.trim(), { login: true });
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = () => {
    // Сервер отвязывает этот Telegram от учеников — иначе при следующем открытии снова вошёл бы прежний ученик.
    fetchMyData(initData, null, null, undefined, undefined, { logout: true }).catch(() => {});
    setStudents([]);
    lastCoinsRef.current = {};
    lastGradeCountRef.current = {};
    setPhone(""); setPassword(""); setLoginError("");
    storageRemove("gu_phone"); storageRemove("gu_password");
    setPhase("not_linked");
  };

  const student = students.find((s) => s.id === activeId);

  // Высота красной шапки на главной: до середины карточек «Баланс / GlobalCoins», как бы ни менялся текст урока.
  const [homeBandH, setHomeBandH] = useState(null);
  useEffect(() => {
    if (tab !== "home" || screen) return;
    const measure = () => {
      const el = document.getElementById("gu-band-anchor");
      if (!el) return;
      const r = el.getBoundingClientRect();
      setHomeBandH(Math.round(r.top + window.scrollY + r.height / 2));
    };
    measure();
    const timer = setTimeout(measure, 80);
    const hero = document.getElementById("gu-home-hero");
    const ro = typeof ResizeObserver !== "undefined" && hero ? new ResizeObserver(measure) : null;
    if (ro) ro.observe(hero);
    window.addEventListener("resize", measure);
    return () => { clearTimeout(timer); if (ro) ro.disconnect(); window.removeEventListener("resize", measure); };
  }, [tab, screen, student?.id, lang, phase]);

  // Системная кнопка «Назад» Telegram на отдельных экранах.
  useEffect(() => {
    const bb = window.Telegram?.WebApp?.BackButton;
    if (!bb) return;
    const back = () => setScreen(null);
    try { if (screen) { bb.show(); bb.onClick(back); } else bb.hide(); } catch {}
    return () => { try { bb.offClick(back); } catch {} };
  }, [screen]);
  // Если ученик вышел посреди мини-теста — при входе сразу открываем экран ДЗ (а там и сам тест).
  const restoredScreenRef = useRef(false);
  useEffect(() => {
    if (!student || restoredScreenRef.current) return;
    restoredScreenRef.current = true;
    const key = `gu_open_lesson_${student.id}`;
    let local = null; try { local = localStorage.getItem(key); } catch {}
    if (local) { setScreen("homework"); return; }
    // Вышел посреди теста по юниту — при входе сразу открываем «Тесты» (там тест продолжится).
    if ((student.tests || []).some((x) => x.inProgress && x.canStart)) { setScreen("tests"); return; }
    storageGet(key).then((v) => { if (v) setScreen((cur) => cur || "homework"); });
  }, [student?.id]);

  const handleRedeem = async (itemId) => {
    if (!student) return;
    setRedeeming(true);
    pendingMutationsRef.current++;
    try {
      const data = await fetchMyData(initData, phone.trim() || null, password.trim() || null, itemId, student.id);
      if (data.error) { haptic("error"); setToast(data.error); setTimeout(() => setToast(""), 3000); return; }
      if (!data.linked) { haptic("error"); setToast(t("identity_error")); setTimeout(() => setToast(""), 4000); return; }
      if (data.redeemed) {
        applyStudents(data.students);
        lastMutationAppliedRef.current++;
        haptic("success");
        setToast(t("order_sent"));
        setTimeout(() => setToast(""), 3500);
      }
    } finally {
      pendingMutationsRef.current--;
      setRedeeming(false);
    }
  };

  const handleSubmitHomework = async ({ groupId, materialId, selfUnit, note, fileList }) => {
    if (!student) return { ok: false };
    pendingMutationsRef.current++;
    try {
      const files = [];
      for (const f of fileList || []) files.push(await fileToUploadPayload(f));
      const data = await submitHomeworkRequest(initData, phone.trim() || null, password.trim() || null, {
        studentId: student.id, groupId, materialId, note, files, lang, ...(selfUnit ? { selfUnit } : {}),
      });
      if (data.error) { haptic("error"); setToast(data.error); setTimeout(() => setToast(""), 3500); return { ok: false }; }
      if (!data.linked) { haptic("error"); setToast(t("identity_error")); setTimeout(() => setToast(""), 4000); return { ok: false }; }
      if (data.submitted) {
        applyStudents(data.students);
        lastMutationAppliedRef.current++;
        haptic("success");
        setToast(t("homework_sent"));
        setTimeout(() => setToast(""), 3000);
        return { ok: true };
      }
      return { ok: false };
    } catch (e) {
      setToast(t("server_unreachable", { msg: String(e?.message || e) }));
      setTimeout(() => setToast(""), 3500);
      return { ok: false };
    } finally {
      pendingMutationsRef.current--;
    }
  };

  // Сдача мини-теста после повторения темы — проверяет сервер, сюда приходит результат.
  const handleSubmitQuiz = async (submissionId, answers) => {
    if (!student) return null;
    pendingMutationsRef.current++;
    try {
      const data = await submitQuizRequest(initData, phone.trim() || null, password.trim() || null, { studentId: student.id, submissionId, answers });
      if (data.error) { haptic("error"); setToast(data.error); setTimeout(() => setToast(""), 3500); return null; }
      if (!data.linked) { haptic("error"); setToast(t("identity_error")); setTimeout(() => setToast(""), 4000); return null; }
      applyStudents(data.students);
      lastMutationAppliedRef.current++;
      haptic(data.quiz?.passed ? "success" : "warning");
      return data.quiz;
    } catch (e) {
      setToast(t("server_unreachable", { msg: String(e?.message || e) }));
      setTimeout(() => setToast(""), 3500);
      return null;
    } finally {
      pendingMutationsRef.current--;
    }
  };

  const handleUpdateAvatar = async (file) => {
    if (!student) return { ok: false };
    pendingMutationsRef.current++;
    try {
      const dataBase64 = await imageFileToAvatarPayload(file);
      const data = await updateAvatarRequest(initData, phone.trim() || null, password.trim() || null, {
        studentId: student.id, dataBase64,
      });
      if (data.error) { haptic("error"); setToast(data.error); setTimeout(() => setToast(""), 3500); return { ok: false }; }
      if (!data.linked) { haptic("error"); setToast(t("identity_error")); setTimeout(() => setToast(""), 4000); return { ok: false }; }
      if (data.avatarUpdated) {
        applyStudents(data.students);
        lastMutationAppliedRef.current++;
        haptic("success");
        setToast(t("avatar_updated"));
        setTimeout(() => setToast(""), 3000);
        return { ok: true };
      }
      return { ok: false };
    } catch (e) {
      setToast(t("server_unreachable", { msg: String(e?.message || e) }));
      setTimeout(() => setToast(""), 3500);
      return { ok: false };
    } finally {
      pendingMutationsRef.current--;
    }
  };

  // Запросы тестов (начать, сдать, посмотреть разбор). Свежие данные ученика сразу применяем.
  const testsApi = async (extra, timeoutMs) => {
    pendingMutationsRef.current++;
    try {
      const res = await miniAppRequest(initData, phone.trim() || null, password.trim() || null, extra, timeoutMs);
      if (res?.linked === false) return { error: t("identity_error") };
      if (res?.students) { applyStudents(res.students); lastMutationAppliedRef.current++; }
      return res;
    } finally {
      pendingMutationsRef.current--;
    }
  };

  const handleRequestService = async (type, groupId, topic) => {
    if (!student) return false;
    pendingMutationsRef.current++;
    try {
      const data = await requestServiceRequest(initData, phone.trim() || null, password.trim() || null, {
        studentId: student.id, groupId, type, topic,
      });
      if (data.error) { haptic("error"); setToast(data.error); setTimeout(() => setToast(""), 3500); return false; }
      if (!data.linked) { haptic("error"); setToast(t("identity_error")); setTimeout(() => setToast(""), 4000); return false; }
      if (data.requestSent) {
        applyStudents(data.students);
        haptic("success");
        setToast(t("service_request_sent"));
        setTimeout(() => setToast(""), 3500);
        return true;
      }
      return false;
    } catch (e) {
      setToast(t("server_unreachable", { msg: String(e?.message || e) }));
      setTimeout(() => setToast(""), 3500);
      return false;
    } finally {
      pendingMutationsRef.current--;
    }
  };

  // ---- Публичная оферта ----
  // Ученики (или родитель за нескольких детей), которые ещё не приняли текущую версию оферты.
  const offerPending = phase === "ready" ? students.filter((s) => !offerAccepted(s, offerLocal)) : [];
  // Из них — кому ссылку родителю ещё не отправляли: для них экран оферты обязателен.
  const offerNeedsAnswer = offerPending.filter((s) => !offerParentAsked(s, offerWait));
  // Ссылку уже отправили, а родитель ещё не принял — напоминаем не чаще раза в сутки.
  const offerRemindDue = offerPending.length > 0 && offerNeedsAnswer.length === 0 && Date.now() - (offerWait.shownAt || 0) > OFFER_REMIND_MS;
  const offerGate = offerPending.length > 0 && (offerNeedsAnswer.length > 0 || offerRemindDue || offerGateOpen);
  // Экран открылся — держим его открытым, пока ребёнок сам не нажмёт «Продолжить» (иначе он закрылся бы
  // посреди отправки ссылки, как только сервер отметит «отправлено родителю»).
  useEffect(() => { if (offerGate && !offerGateOpen) setOfferGateOpen(true); }, [offerGate]);
  const handleMakeParentLink = async (docLang) => {
    const ids = students.filter((s) => !offerAccepted(s, offerLocal)).map((s) => s.id);
    if (!ids.length) return null;
    pendingMutationsRef.current++;
    try {
      const res = await miniAppRequest(initData, phone.trim() || null, password.trim() || null, {
        offerParentLink: { studentIds: ids, version: OFFER_VERSION },
      }, 15000);
      if (res && res.offerLink && res.offerLink.token) {
        if (Array.isArray(res.students)) { applyStudents(res.students); lastMutationAppliedRef.current++; }
        const next = { ...readOfferWait(), version: OFFER_VERSION };
        next.ids = [...new Set([...next.ids, ...ids])];
        next.at = next.at || new Date().toISOString();
        writeOfferWait(next);
        setOfferWait(next);
        return offerParentUrl(res.offerLink.token, docLang);
      }
      return null;
    } catch {
      return null;
    } finally {
      pendingMutationsRef.current--;
    }
  };
  const handleOfferContinue = () => {
    const ids = students.filter((s) => !offerAccepted(s, offerLocal)).map((s) => s.id);
    const next = { ...readOfferWait(), version: OFFER_VERSION };
    next.ids = [...new Set([...next.ids, ...ids])];
    next.at = next.at || new Date().toISOString();
    next.shownAt = Date.now();
    writeOfferWait(next);
    setOfferWait(next);
    setOfferGateOpen(false);
  };
  const sendOfferAcceptance = async (ids, docLang, clientAt) => {
    pendingMutationsRef.current++;
    try {
      const res = await miniAppRequest(initData, phone.trim() || null, password.trim() || null, {
        acceptOffer: { studentIds: ids, version: OFFER_VERSION, lang: docLang === "uz" ? "uz" : "ru", adultOrParent: true, clientAt: clientAt || null },
      }, 15000);
      if (res && res.offerSaved && Array.isArray(res.students)) {
        applyStudents(res.students);
        lastMutationAppliedRef.current++;
        return true;
      }
      return false;
    } catch {
      return false;
    } finally {
      pendingMutationsRef.current--;
    }
  };
  const handleAcceptOffer = async (docLang) => {
    const at = new Date().toISOString();
    const ids = students.filter((s) => !offerOnServer(s)).map((s) => s.id);
    const saved = ids.length ? await sendOfferAcceptance(ids, docLang, at) : true;
    // Запоминаем и на телефоне: если сервер не ответил, приложение больше не спрашивает,
    // а согласие уйдёт на сервер при следующем открытии.
    const next = { version: OFFER_VERSION, ids: [...new Set([...offerLocal.ids, ...students.map((s) => s.id)])], at: offerLocal.at || at, lang: docLang };
    writeOfferLocal(next);
    setOfferLocal(next);
    if (!saved) offerSyncRef.current = false;
    setOfferView(false);
    setOfferGateOpen(false);
    haptic("success");
    setToast(t("offer_thanks"));
    setTimeout(() => setToast(""), 3000);
  };
  // Согласие есть только на этом телефоне (не было связи или на сервере была старая функция) —
  // тихо отправляем его на сервер один раз за запуск приложения.
  useEffect(() => {
    if (phase !== "ready") return;
    const unsynced = students.filter((s) => !offerOnServer(s) && offerLocal.ids.includes(s.id)).map((s) => s.id);
    if (!unsynced.length || offerSyncRef.current) return;
    const timer = setTimeout(() => {
      if (offerSyncRef.current) return;
      offerSyncRef.current = true;
      sendOfferAcceptance(unsynced, offerLocal.lang, offerLocal.at);
    }, 2500);
    return () => clearTimeout(timer);
  }, [phase, students, offerLocal]);

  if (phase === "loading") {
    return (
      <div className={`theme-${theme} min-h-screen pb-10`} style={{ paddingTop: "var(--gu-safe-top, 0px)", background: PAPER }}>
        <style>{FONT_IMPORT}</style>
        <style>{THEME_VARS}</style>
        <style>{`@keyframes skeletonPulse { 0%,100% { opacity: 0.55; } 50% { opacity: 1; } }`}</style>
        <div className="px-4 pt-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full" style={{ background: "var(--surface-alt)", animation: "skeletonPulse 1.3s ease-in-out infinite" }} />
            <div className="flex-1">
              <div className="h-3.5 w-32 rounded-full" style={{ background: "var(--surface-alt)", animation: "skeletonPulse 1.3s ease-in-out infinite" }} />
              <div className="h-2.5 w-20 rounded-full mt-1.5" style={{ background: "var(--surface-alt)", animation: "skeletonPulse 1.3s ease-in-out infinite" }} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 mt-5">
            <div className="h-24 rounded-3xl" style={{ background: "var(--surface-alt)", animation: "skeletonPulse 1.3s ease-in-out infinite" }} />
            <div className="h-24 rounded-3xl" style={{ background: "var(--surface-alt)", animation: "skeletonPulse 1.3s ease-in-out infinite" }} />
          </div>
          <div className="h-28 rounded-3xl mt-3" style={{ background: "var(--surface-alt)", animation: "skeletonPulse 1.3s ease-in-out infinite" }} />
          <div className="h-40 rounded-3xl mt-3" style={{ background: "var(--surface-alt)", animation: "skeletonPulse 1.3s ease-in-out infinite" }} />
          <div className="h-32 rounded-3xl mt-3" style={{ background: "var(--surface-alt)", animation: "skeletonPulse 1.3s ease-in-out infinite" }} />
        </div>
      </div>
    );
  }

  if (phase === "error") {
    return (
      <div className={`theme-${theme} min-h-screen flex items-center justify-center p-4`} style={{ paddingTop: "calc(16px + var(--gu-safe-top, 0px))", background: PAPER, color: INK }}>
        <style>{FONT_IMPORT}</style>
        <style>{THEME_VARS}</style>
        <div className="max-w-sm text-center">
          <XCircle size={30} className="mx-auto mb-2" style={{ color: BRICK }} />
          <p className="text-[14px] font-bold mb-1.5">{t("login_error_generic")}</p>
          <p className="text-[12.5px] opacity-55 break-words">{errorMsg}</p>
          <button onClick={() => { try { window.location.reload(); } catch {} }} className="mt-4 px-5 py-2.5 rounded-2xl text-[14px] font-bold text-white" style={{ background: RED }}>{t("login_retry")}</button>
        </div>
      </div>
    );
  }

  if (phase === "not_linked") {
    return <LoginScreen phone={phone} setPhone={setPhone} password={password} setPassword={setPassword} loginError={loginError} loginLoading={loginLoading} onLogin={handleLogin} lang={lang} changeLang={changeLang} theme={theme} changeTheme={changeTheme} t={t} />;
  }

  return (
    <div className={`theme-${theme} min-h-screen anim-fade relative`} style={{ background: PAPER, color: INK, paddingBottom: "calc(112px + var(--gu-safe-bottom, env(safe-area-inset-bottom, 0px)))" }}>
      <style>{FONT_IMPORT}</style>
      <style>{THEME_VARS}</style>

      {coinGain && <ConfettiOverlay amount={coinGain.amount} grade={coinGain.grade} onDone={() => setCoinGain(null)} t={t} />}

      {/* Публичная оферта: при первом входе — обязательно принять; из «Профиля» — перечитать. */}
      {offerGate ? (
        <OfferSheet key="offer-gate" mode="gate" lang={lang} names={students.length > 1 ? offerPending.map((s) => s.name) : []} childNames={offerPending.map((s) => s.name)} onAccept={handleAcceptOffer}
          initialStep={offerNeedsAnswer.length > 0 ? "accept" : "parent"}
          parentFlow={{ makeLink: handleMakeParentLink, onContinue: handleOfferContinue, continueKey: "offer_continue_later" }} />
      ) : offerView ? (
        <OfferSheet key="offer-view" mode="view" lang={lang} accepted={!!student && offerAccepted(student, offerLocal)} acceptedAt={student ? offerAcceptedAt(student, offerLocal) : null} onAccept={handleAcceptOffer} onClose={() => setOfferView(false)}
          childNames={offerPending.map((s) => s.name)}
          initialStep={student && offerParentAsked(student, offerWait) ? "parent" : "accept"}
          parentFlow={offerPending.length ? { makeLink: handleMakeParentLink, onContinue: () => setOfferView(false), continueKey: "close" } : null} />
      ) : null}

      {pullDistance > 0 && (
        <div className="fixed top-0 left-0 right-0 flex justify-center z-40 pointer-events-none" style={{ paddingTop: "calc(10px + var(--gu-safe-top, 0px))", opacity: Math.min(1, pullDistance / 40) }}>
          <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: "var(--surface)", boxShadow: "0 2px 8px rgba(0,0,0,0.15)" }}>
            <RefreshCw size={15} style={{ color: RED, transform: `rotate(${pullDistance * 4}deg)`, opacity: pullDistance >= PULL_THRESHOLD ? 1 : 0.5 }} />
          </div>
        </div>
      )}

      {toast && (
        <div className="fixed left-4 right-4 z-50 px-4 py-3 rounded-2xl text-[13px] font-medium text-white text-center" style={{ top: "calc(16px + var(--gu-safe-top, 0px))", background: RED_D, boxShadow: "0 4px 16px rgba(0,0,0,0.2)" }}>
          {toast}
        </div>
      )}

      {/* Красная фирменная шапка: на главной она выше — на ней лежат баланс и монеты, а карточка урока «заходит» на неё. */}
      <div aria-hidden className="absolute left-0 right-0 top-0 overflow-hidden pointer-events-none" style={{ height: tab === "home" && !screen ? (homeBandH ? `${homeBandH}px` : "calc(var(--gu-safe-top, 0px) + 236px)") : "calc(var(--gu-safe-top, 0px) + 92px)", background: theme === "dark" ? "linear-gradient(160deg, #7F1D1D, #5B1414 55%, #3B0D0D)" : "linear-gradient(160deg, #EF4444, #B91C1C 60%, #7F1D1D)", borderRadius: "0 0 32px 32px", transition: "height .25s ease" }}>
        <div className="absolute rounded-full" style={{ width: 220, height: 220, right: -70, top: -60, background: "rgba(255,255,255,0.08)" }} />
        <div className="absolute rounded-full" style={{ width: 140, height: 140, left: -50, bottom: -50, background: "rgba(255,255,255,0.06)" }} />
      </div>

      <div className="relative px-4 pb-2 flex items-center justify-between gap-3 text-white" style={{ paddingTop: "calc(14px + var(--gu-safe-top, 0px))" }}>
        {screen ? (
          <div className="flex items-center gap-2.5 min-w-0">
            <button onClick={() => { haptic("light"); setScreen(null); }} className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 active:scale-90 transition-transform" style={GLASS_BTN} aria-label={t("back")}><ChevronLeft size={20} /></button>
            <div className="text-[18px] font-extrabold truncate">{screen === "homework" ? t("homework") : screen === "progress" ? t("progress_title") : screen === "tests" ? t("tests_title") : screen === "words" ? t("voc_title") : t("notices_title")}</div>
          </div>
        ) : (
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="rounded-full shrink-0" style={{ boxShadow: "0 0 0 2.5px rgba(255,255,255,0.85)", borderRadius: 999 }}>
            <Avatar name={student?.name || "?"} size={42} avatarUrl={student?.avatarUrl} />
          </div>
          <div className="min-w-0">
            <div className="text-[16.5px] font-extrabold leading-tight truncate">{tab === "home" ? t("hello_name", { name: (student?.name || "").split(" ")[0] }) : student?.name}</div>
            {students.length > 1 ? (
              <div className="relative inline-flex items-center mt-0.5">
                <select value={activeId} onChange={(e) => setActiveId(e.target.value)} className="appearance-none text-[12px] font-semibold pl-2.5 pr-6 py-0.5 rounded-full outline-none text-white" style={{ background: "rgba(255,255,255,0.18)", border: "1px solid rgba(255,255,255,0.25)", fontSize: 12 }}>
                  {students.map((s) => <option key={s.id} value={s.id} style={{ color: "#1A1A17" }}>{s.name}</option>)}
                </select>
                <ChevronDownIcon size={13} className="absolute right-1.5 pointer-events-none" />
              </div>
            ) : (
              <div className="text-[11.5px] mt-0.5 truncate" style={{ color: "rgba(255,255,255,0.75)" }}>{(student?.groups || []).map((g) => g.name).join(" · ") || student?.group?.name || "Global Up"}</div>
            )}
          </div>
        </div>
        )}
        <div className="flex items-center gap-1.5 shrink-0">
          {!screen && (student?.notifications || []).length > 0 && (
            <button onClick={() => openScreen("notices")} className="relative w-9 h-9 rounded-full flex items-center justify-center active:scale-90 transition-transform" style={GLASS_BTN} aria-label={t("notices_title")}>
              <Bell size={17} />
              <span className="absolute -top-1 -right-1 min-w-[17px] h-[17px] px-1 rounded-full text-[10px] font-black flex items-center justify-center" style={{ background: "#fff", color: RED_D }}>{student.notifications.length}</span>
            </button>
          )}
          <div className="relative" style={{ display: screen ? "none" : "block" }}>
            <button onClick={() => setLangMenuOpen((v) => !v)} className="h-9 px-2.5 rounded-full flex items-center justify-center gap-1 text-[11.5px] font-extrabold active:scale-90 transition-transform" style={GLASS_BTN}>
              <Globe size={15} />{LANG_FLAGS[lang]}
            </button>
            {langMenuOpen && (
              <>
                <button aria-label="close" className="fixed inset-0 z-30 cursor-default" onClick={() => setLangMenuOpen(false)} />
                <div className="absolute right-0 mt-2 p-2 rounded-2xl z-40 w-[176px]" style={{ background: "var(--surface)", color: "var(--ink)", boxShadow: "0 8px 24px rgba(0,0,0,0.18)", border: `1px solid ${LINE}` }}>
                  {[["ru", "Русский"], ["en", "English"], ["uz", "O'zbekcha"]].map(([l, name]) => (
                    <button key={l} onClick={() => { changeLang(l); setLangMenuOpen(false); }} className="w-full flex items-center gap-2 px-2.5 py-2 rounded-xl text-[13px] font-semibold" style={{ background: lang === l ? "var(--surface-alt)" : "transparent" }}>
                      <span className="w-7 h-5 rounded-md text-[10px] font-black flex items-center justify-center" style={{ background: lang === l ? RED : "var(--surface-alt)", color: lang === l ? "#fff" : "var(--ink)" }}>{LANG_FLAGS[l]}</span>{name}
                    </button>
                  ))}
                  <div className="flex items-center gap-1 pt-1.5 mt-1" style={{ borderTop: `1px solid ${LINE}` }}>
                    <button onClick={() => changeTheme("light")} className="flex-1 text-[11.5px] font-semibold py-1.5 rounded-full flex items-center justify-center gap-1" style={{ background: theme === "light" ? "var(--surface-alt)" : "transparent" }}><Sun size={13} />{t("theme_light")}</button>
                    <button onClick={() => changeTheme("dark")} className="flex-1 text-[11.5px] font-semibold py-1.5 rounded-full flex items-center justify-center gap-1" style={{ background: theme === "dark" ? "var(--surface-alt)" : "transparent" }}><Moon size={13} />{t("theme_dark")}</button>
                  </div>
                </div>
              </>
            )}
          </div>
          <button onClick={silentRefresh} disabled={refreshing} className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 active:scale-90 transition-transform" style={GLASS_BTN} title={t("refresh")}>
            <RefreshCw size={15} style={{ animation: refreshing ? "spin 0.7s linear infinite" : "none" }} />
          </button>
        </div>
      </div>
      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
      {!student ? (
        <div className="relative px-4"><EmptyState text={t("empty_student")} /></div>
      ) : (
        <div className="relative px-4" style={{ paddingTop: tab === "home" && !screen ? 0 : 30 }}>
          {tab === "home" && !screen && <HomeTab student={student} notifications={student.notifications || []} t={t} lang={lang} onRequestService={handleRequestService} onOpenScreen={openScreen} />}
          {tab === "home" && screen === "homework" && <HomeworkScreen student={student} t={t} lang={lang} api={testsApi} onSubmitHomework={handleSubmitHomework} onSubmitQuiz={handleSubmitQuiz} />}
          {tab === "home" && screen === "progress" && <ProgressScreen student={student} t={t} lang={lang} />}
          {tab === "home" && screen === "tests" && <TestsScreen student={student} t={t} lang={lang} api={testsApi} />}
          {tab === "home" && screen === "words" && <VocabScreen student={student} t={t} lang={lang} api={testsApi} />}
          {tab === "home" && screen === "notices" && <NoticesScreen notifications={student.notifications || []} t={t} lang={lang} />}
          {tab === "schedule" && <ScheduleTab student={student} t={t} lang={lang} />}
          {tab === "rating" && <RatingTab student={student} t={t} />}
          {tab === "shop" && <ShopTab student={student} shopItems={shopItems} onRedeem={handleRedeem} redeeming={redeeming} t={t} lang={lang} />}
          {tab === "profile" && <ProfileTab student={student} onLogout={handleLogout} t={t} lang={lang} changeLang={changeLang} theme={theme} changeTheme={changeTheme} onUpdateAvatar={handleUpdateAvatar} offerStatus={{ accepted: offerAccepted(student, offerLocal), at: offerAcceptedAt(student, offerLocal), waiting: !offerAccepted(student, offerLocal) && offerParentAsked(student, offerWait), requestedAt: offerParentAskedAt(student, offerWait) }} onOpenOffer={() => setOfferView(true)} />}
        </div>
      )}

      {/* Нижняя навигация — тёмная «таблетка» по центру; активная вкладка красная и с подписью. */}
      {(() => {
        const badge = homeBadgeCount(student);
        return (
          <div className="fixed left-0 right-0 z-20 flex justify-center px-3 pointer-events-none" style={{ bottom: "calc(14px + var(--gu-safe-bottom, env(safe-area-inset-bottom, 0px)))" }}>
            <nav className="pointer-events-auto flex items-center gap-1 p-1.5 rounded-full" style={{ background: theme === "dark" ? "#2E2F36" : "#1A1A17", boxShadow: "0 10px 30px rgba(0,0,0,0.28)" }}>
              {tabsFor(t).map((tabItem) => {
                const active = tab === tabItem.key;
                return (
                  <button key={tabItem.key} onClick={() => { haptic("light"); setTab(tabItem.key); try { window.scrollTo({ top: 0 }); } catch {} }} aria-label={tabItem.label} className="relative h-12 rounded-full flex items-center justify-center gap-1.5 transition-all duration-200 active:scale-95" style={{ background: active ? RED : "transparent", padding: active ? "0 16px" : "0", width: active ? "auto" : 48 }}>
                    <tabItem.icon size={20} style={{ color: active ? "#fff" : "#9a9a94" }} strokeWidth={active ? 2.4 : 2} />
                    {active && <span className="text-[12.5px] font-bold text-white whitespace-nowrap">{tabItem.label}</span>}
                    {tabItem.key === "home" && badge > 0 && !active && (
                      <span className="absolute top-1.5 right-1.5 min-w-[16px] h-4 px-1 rounded-full text-[9.5px] font-black text-white flex items-center justify-center" style={{ background: RED, boxShadow: "0 0 0 2px " + (theme === "dark" ? "#2E2F36" : "#1A1A17") }}>{badge}</span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>
        );
      })()}
    </div>
  );
}
