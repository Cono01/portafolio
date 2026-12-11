import { useState } from "react";
import Hero from "./components/hero";
import { TRANSLATIONS } from "./data/translations";

export default function App() {
  const [lang, setLang] = useState("es");
  const t = TRANSLATIONS[lang];

  const handleStart = () => {
    const nextSection = document.getElementById("proyectos");
    nextSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="relative min-h-screen w-full">
      {/* Botones ES / EN */}
      <div
        role="group"
        aria-label="Selector de idioma"
        className="fixed top-4 right-4 z-50 flex items-center gap-1 rounded border-2 border-slate-900 bg-white/90 p-1 text-xs font-bold shadow-[0_3px_0_#111827]"
      >
        <button
          type="button"
          onClick={() => setLang("es")}
          className={`px-2.5 py-1 rounded-xs cursor-pointer transition ${
            lang === "es"
              ? "bg-slate-900 text-amber-200"
              : "text-slate-900 hover:bg-purple-200/70"
          }`}
        >
          ES
        </button>
        <button
          type="button"
          onClick={() => setLang("en")}
          className={`px-2.5 py-1 rounded-xs cursor-pointer transition ${
            lang === "en"
              ? "bg-slate-900 text-amber-200"
              : "text-slate-900 hover:bg-purple-200/70"
          }`}
        >
          EN
        </button>
      </div>

      {/* Pasamos los textos del idioma activo al Hero */}
      <Hero onStart={handleStart} t={t.hero} />

      <section id="proyectos" className="min-h-screen bg-white p-10">
        <h2 className="text-3xl font-bold text-slate-900">
          {t.projects.heading}
        </h2>
        <p className="mt-2 text-slate-600">{t.projects.subtitle}</p>
      </section>
    </main>
  );
}