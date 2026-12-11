import { useState } from "react";
import tamagotchiGif from "../assets/tamagotchi-base-1.gif";
import kirariSticker from "../assets/stickers/kirari.png";
import balatroSticker from "../assets/stickers/balatro.png";
import caraTamagotchiSticker from "../assets/stickers/cara tamagotchi.png";
import corazon1Sticker from "../assets/stickers/corazon1.png";
import corazonSticker from "../assets/stickers/corazon.png";

const COLS = 24;
const ROWS = 14;

const FALLBACK = {
  title: "PORTAFOLIO",
  start: "Press start",
  roles: ["UX/UI DESIGNER", "FRONT-END DEV", "ARTIST MIXED MEDIA"],
};

// Repeticiones para el costado izquierdo
const LEFT_STICKERS = [
  { src: kirariSticker, size: "w-16 lg:w-20", rotate: "-rotate-12", offset: "ml-1" },
  { src: corazon1Sticker, size: "w-9 lg:w-11", rotate: "rotate-12", offset: "ml-10" },
  { src: caraTamagotchiSticker, size: "w-12 lg:w-14", rotate: "-rotate-6", offset: "ml-3" },
  { src: corazonSticker, size: "w-9 lg:w-11", rotate: "rotate-6", offset: "ml-12" },
  { src: kirariSticker, size: "w-14 lg:w-16", rotate: "rotate-12", offset: "ml-2" },
  { src: corazon1Sticker, size: "w-8 lg:w-10", rotate: "-rotate-12", offset: "ml-9" },
];

// Repeticiones para el costado derecho
const RIGHT_STICKERS = [
  { src: corazonSticker, size: "w-9 lg:w-11", rotate: "-rotate-12", offset: "mr-10" },
  { src: balatroSticker, size: "w-16 lg:w-20", rotate: "rotate-12", offset: "mr-1" },
  { src: corazon1Sticker, size: "w-9 lg:w-11", rotate: "rotate-6", offset: "mr-12" },
  { src: caraTamagotchiSticker, size: "w-12 lg:w-14", rotate: "-rotate-12", offset: "mr-3" },
  { src: balatroSticker, size: "w-14 lg:w-16", rotate: "-rotate-6", offset: "mr-2" },
  { src: corazonSticker, size: "w-8 lg:w-10", rotate: "rotate-12", offset: "mr-9" },
];

export default function Hero({ onStart, t = FALLBACK }) {
  const [hoverCell, setHoverCell] = useState(null);
  const totalCells = COLS * ROWS;

  return (
    <section className="relative min-h-screen w-full overflow-hidden tamagotchi-lcd select-none">
      {/* Grid interactiva tipo baldosa / agua */}
      <div
        onMouseLeave={() => setHoverCell(null)}
        style={{
          gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${ROWS}, minmax(0, 1fr))`,
        }}
        className="absolute inset-0 grid z-10"
      >
        {Array.from({ length: totalCells }).map((_, index) => {
          const col = index % COLS;
          const row = Math.floor(index / COLS);

          const distance = hoverCell
            ? Math.hypot(col - hoverCell.col, row - hoverCell.row)
            : 999;

          const waveStrength =
            hoverCell && distance < 3.2 ? (3.2 - distance) / 3.2 : 0;

          return (
            <div
              key={index}
              onMouseEnter={() => setHoverCell({ col, row })}
              style={{
                transform: `translateY(${-waveStrength * 6}px) scale(${
                  1 + waveStrength * 0.08
                })`,
                backgroundColor:
                  waveStrength > 0
                    ? `rgba(255, 255, 255, ${0.14 + waveStrength * 0.32})`
                    : "rgba(255, 255, 255, 0.03)",
                boxShadow:
                  waveStrength > 0.25
                    ? `inset 0 0 12px rgba(216, 180, 254, ${waveStrength * 0.65})`
                    : "inset 0 0 1px rgba(255, 255, 255, 0.14)",
              }}
              className="border border-white/10 transition-transform duration-200 ease-out"
            />
          );
        })}
      </div>

      {/* Píxeles + pegatinas repetidas a los costados */}
      <div className="hidden md:flex justify-between items-center pointer-events-none fixed inset-x-4 lg:inset-x-7 top-24 bottom-16 z-[25]">
        {/* Columna izquierda */}
        <div className="relative flex flex-col justify-between h-full py-2">
          {/* Píxeles decorativos izquierda */}
          <div aria-hidden="true" className="pixel-side-cluster flex flex-col gap-1 mb-1">
            <span className="w-2.5 h-2.5 bg-slate-900 block" />
            <span className="w-2.5 h-2.5 bg-purple-300 translate-x-2.5 block" />
            <span className="w-2.5 h-2.5 bg-amber-200 translate-x-5 block" />
          </div>

          {LEFT_STICKERS.map((item, idx) => (
            <img
              key={`left-${idx}`}
              src={item.src}
              alt=""
              aria-hidden="true"
              className={`tamagotchi-sticker pointer-events-none select-none object-contain ${item.size} ${item.rotate} ${item.offset}`}
            />
          ))}

          <div aria-hidden="true" className="pixel-side-cluster flex flex-col gap-1 mt-1">
            <span className="w-2.5 h-2.5 bg-amber-200 translate-x-4 block" />
            <span className="w-2.5 h-2.5 bg-purple-300 translate-x-2 block" />
            <span className="w-2.5 h-2.5 bg-slate-900 block" />
          </div>
        </div>

        {/* Columna derecha */}
        <div className="relative flex flex-col justify-between items-end h-full py-2">
          {/* Píxeles decorativos derecha */}
          <div aria-hidden="true" className="pixel-side-cluster flex flex-col items-end gap-1 mb-1">
            <span className="w-2.5 h-2.5 bg-amber-200 block" />
            <span className="w-2.5 h-2.5 bg-purple-300 -translate-x-2.5 block" />
            <span className="w-2.5 h-2.5 bg-slate-900 -translate-x-5 block" />
          </div>

          {RIGHT_STICKERS.map((item, idx) => (
            <img
              key={`right-${idx}`}
              src={item.src}
              alt=""
              aria-hidden="true"
              className={`tamagotchi-sticker pointer-events-none select-none object-contain ${item.size} ${item.rotate} ${item.offset}`}
            />
          ))}

          <div aria-hidden="true" className="pixel-side-cluster flex flex-col items-end gap-1 mt-1">
            <span className="w-2.5 h-2.5 bg-slate-900 -translate-x-4 block" />
            <span className="w-2.5 h-2.5 bg-purple-300 -translate-x-2 block" />
            <span className="w-2.5 h-2.5 bg-amber-200 block" />
          </div>
        </div>
      </div>

      {/* Contenido de portada */}
      <div className="relative z-20 pointer-events-none flex min-h-screen flex-col items-center justify-between px-6 py-8 text-center">
        <h1 className="pixel-hero-title w-full text-center select-none">
          {t.title}
        </h1>

        <div className="flex flex-col items-center gap-6">
          <img
            src={tamagotchiGif}
            alt="Personaje pixel art"
            style={{ imageRendering: "pixelated" }}
            className="w-28 h-28 md:w-36 md:h-36 object-contain drop-shadow-[0_6px_0_rgba(17,24,39,0.35)]"
          />

          <button
            type="button"
            onClick={onStart}
            className="pointer-events-auto pixel-start-btn inline-flex items-center gap-3.5 cursor-pointer select-none"
          >
            <span aria-hidden="true" className="text-[0.8em] leading-none">
              ▶
            </span>
            <span>{t.start}</span>
          </button>

          {/* Nombre debajo del botón */}
          <p className="rounded border-2 border-slate-900 bg-white/90 px-4 py-1 text-xs md:text-sm font-bold tracking-wider text-slate-900 shadow-[0_3px_0_#111827] backdrop-blur-xs">
            {t.name}
          </p>

        </div>

        <div className="flex flex-wrap justify-center gap-3 text-xs font-bold text-slate-900">
          {t.roles.map((role, index) => (
            <span
              key={role}
              className={`rounded px-3 py-1 backdrop-blur-sm ${
                index === 1
                  ? "bg-purple-200/90"
                  : index === 2
                  ? "bg-amber-200/90"
                  : "bg-white/85"
              }`}
            >
              {role}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}