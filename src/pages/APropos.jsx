import { useEffect, useRef, useState } from "react";
import Logo from "../components/Logo";

const WA_URL = "https://wa.me/221708290950";

function useVisible() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function WAIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

const valeurs = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    titre: "100% Naturel",
    desc: "Aucun conservateur, aucun colorant artificiel. Uniquement des fruits et plantes cultivés au Sénégal.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="3" width="15" height="13" rx="2"/><path d="M16 8h4l3 5v3h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
      </svg>
    ),
    titre: "Livraison Rapide",
    desc: "Commandez sur WhatsApp, recevez vos jus à domicile dans la journée à Dakar.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
      </svg>
    ),
    titre: "Fait avec Amour",
    desc: "Chaque bouteille est préparée avec soin. La qualité et la passion sont nos ingrédients secrets.",
  },
];

const timeline = [
  { annee: "2022", titre: "Les débuts",       desc: "Tout commence dans une cuisine familiale à Dakar, avec une recette de bissap transmise par notre grand-mère." },
  { annee: "2023", titre: "Premiers clients", desc: "Le bouche-à-oreille fait son effet. Nos premiers clients du quartier deviennent nos plus grands ambassadeurs." },
  { annee: "2024", titre: "Nouvelles saveurs",desc: "On développe la gamme : Bouye, Moringa, Tamarin, Gingembre... 10 saveurs pour satisfaire tous les goûts." },
  { annee: "2025", titre: "Djolof Jus en ligne", desc: "Le lancement de notre site web pour livrer encore plus de familles dakaroises directement à domicile." },
];

export default function APropos() {
  const [histRef,  histVisible]  = useVisible();
  const [valRef,   valVisible]   = useVisible();
  const [timeRef,  timeVisible]  = useVisible();
  const [ctaRef,   ctaVisible]   = useVisible();

  return (
    <div className="overflow-x-hidden">

      {/* ══ HERO ══ */}
      <section
        className="relative py-28 px-4 text-center overflow-hidden"
        style={{ background: "linear-gradient(135deg,#1a5225 0%,#2d7a3a 60%,#3d9e50 100%)" }}
      >
        <div className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: "radial-gradient(circle,#f9d56e 1px,transparent 1px)",
            backgroundSize: "28px 28px",
          }} />
        <div className="relative z-10 max-w-2xl mx-auto">
          <span className="inline-block bg-white/10 border border-white/25 text-white text-xs font-semibold tracking-widest uppercase px-4 py-1.5 rounded-full mb-6">
            Notre histoire
          </span>
          <h1 className="font-display font-black text-5xl sm:text-6xl text-white mb-4">
            À Propos
          </h1>
          <p className="text-white/75 text-lg max-w-md mx-auto">
            Une passion pour les saveurs naturelles du Sénégal, transmise avec amour.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 50" preserveAspectRatio="none" className="w-full h-10">
            <path d="M0 50 Q360 0 720 25 Q1080 50 1440 10 L1440 50 Z" fill="#faf7f0" />
          </svg>
        </div>
      </section>

      {/* ══ HISTOIRE ══ */}
      <section ref={histRef} className="py-20 px-4" style={{ backgroundColor: "#faf7f0" }}>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          <div style={{
            opacity: histVisible ? 1 : 0,
            transform: histVisible ? "none" : "translateX(-30px)",
            transition: "opacity .6s, transform .6s",
          }}>
            <span className="text-xs font-bold tracking-widest uppercase" style={{ color: "#2d7a3a" }}>
              Notre histoire
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-gray-900 mt-2 mb-5">
              Djolof Jus, les saveurs naturelles du Sénégal
            </h2>
            <p className="text-gray-600 text-base leading-relaxed mb-4">
              Djolof Jus est née d'une passion pour les saveurs authentiques de notre terroir. Notre mission est simple : mettre en bouteille les recettes naturelles transmises de génération en génération et les livrer directement chez vous à Dakar.
            </p>
            <p className="text-gray-600 text-base leading-relaxed mb-4">
              Chaque jus est préparé avec des fruits et des plantes soigneusement sélectionnés — sans conservateurs, sans colorants artificiels. Du bissap récolté localement au bouye du baobab sénégalais, chaque bouteille raconte une histoire.
            </p>
            <p className="text-gray-600 text-base leading-relaxed">
              Notre engagement : vous offrir une expérience gustative authentique, saine et accessible, tout en soutenant les producteurs locaux.
            </p>
          </div>

          <div className="flex justify-center" style={{
            opacity: histVisible ? 1 : 0,
            transform: histVisible ? "none" : "translateX(30px)",
            transition: "opacity .6s .15s, transform .6s .15s",
          }}>
            <div
              className="rounded-3xl flex items-center justify-center p-12 w-full max-w-sm"
              style={{ background: "linear-gradient(135deg,#1a5225,#2d7a3a)", aspectRatio: "1/1" }}
            >
              <div className="text-center">
                <Logo size={80} showText={false} />
                <p className="font-display font-black text-3xl text-white mt-4">Djolof</p>
                <p className="font-display font-bold text-base tracking-widest uppercase mt-1" style={{ color: "#f9d56e" }}>Jus</p>
                <p className="text-white/50 text-xs mt-3 tracking-wider">Saveurs naturelles du Sénégal</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ VALEURS ══ */}
      <section ref={valRef} className="py-20 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-xs font-bold tracking-widest uppercase" style={{ color: "#2d7a3a" }}>
              Nos valeurs
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-gray-900 mt-2">
              Ce qui nous définit
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {valeurs.map((v, i) => (
              <div key={i} className="rounded-2xl p-7 border border-gray-100 hover:shadow-lg transition-all duration-300"
                style={{
                  opacity:         valVisible ? 1 : 0,
                  transform:       valVisible ? "none" : "translateY(30px)",
                  transitionDelay: `${i * 100}ms`,
                  transitionProperty: "opacity, transform, box-shadow",
                  transitionDuration: ".5s",
                }}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{ backgroundColor: "#e8f5ea", color: "#2d7a3a" }}>
                  {v.icon}
                </div>
                <h3 className="font-display font-bold text-lg text-gray-900 mb-2">{v.titre}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ TIMELINE ══ */}
      <section ref={timeRef} className="py-20 px-4" style={{ backgroundColor: "#faf7f0" }}>
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-xs font-bold tracking-widest uppercase" style={{ color: "#2d7a3a" }}>
              Notre parcours
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-gray-900 mt-2">
              De la cuisine à votre porte
            </h2>
          </div>
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-0.5" style={{ backgroundColor: "#c8e6c9" }} />
            <div className="space-y-8">
              {timeline.map((t, i) => (
                <div key={i} className="relative flex gap-6 items-start pl-16"
                  style={{
                    opacity:         timeVisible ? 1 : 0,
                    transform:       timeVisible ? "none" : "translateX(-20px)",
                    transitionDelay: `${i * 130}ms`,
                    transitionProperty: "opacity, transform",
                    transitionDuration: ".5s",
                  }}>
                  <div className="absolute left-0 w-12 h-12 rounded-full flex items-center justify-center font-display font-black text-xs text-white flex-shrink-0"
                    style={{ backgroundColor: "#2d7a3a" }}>
                    {t.annee}
                  </div>
                  <div className="bg-white rounded-2xl p-5 border border-gray-100 flex-1 hover:shadow-md transition-shadow">
                    <h3 className="font-display font-bold text-lg text-gray-900 mb-1">{t.titre}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{t.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ CTA CONTACT ══ */}
      <section ref={ctaRef} className="py-20 px-4 text-center"
        style={{ background: "linear-gradient(135deg,#1a5225 0%,#2d7a3a 100%)" }}>
        <div className="max-w-xl mx-auto" style={{
          opacity:   ctaVisible ? 1 : 0,
          transform: ctaVisible ? "none" : "translateY(20px)",
          transition: "opacity .6s, transform .6s",
        }}>
          <span className="text-xs font-bold tracking-widest uppercase" style={{ color: "#f9d56e" }}>
            Contact
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-white mt-2 mb-4">
            On est là pour vous !
          </h2>
          <p className="text-white/70 text-sm mb-3 leading-relaxed">
            Des questions sur nos produits ? Vous voulez passer une commande groupée ? Contactez-nous directement sur WhatsApp.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-8 text-sm text-white/60">
            <span>📍 Dakar, Sénégal</span>
            <span className="hidden sm:block text-white/30">•</span>
            <span>⏰ Lun–Sam, 8h–20h</span>
            <span className="hidden sm:block text-white/30">•</span>
            <span>🚀 Réponse en moins de 30 min</span>
          </div>
          <a href={WA_URL} target="_blank" rel="noreferrer"
            className="inline-flex items-center gap-2 text-white font-bold px-8 py-4 rounded-full text-sm shadow-xl transition-opacity hover:opacity-90"
            style={{ backgroundColor: "#25D366" }}>
            <WAIcon size={20} />
            Nous écrire sur WhatsApp
          </a>
        </div>
      </section>

    </div>
  );
}