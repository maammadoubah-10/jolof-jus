import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";

const WA_NUMBER = "221708290950";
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

function WAIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function HeroBottle() {
  return (
    <img
      src="/images/canettes-djolof.png"
      alt="Canettes Djolof Jus"
      className="w-48 sm:w-64 md:w-80 mx-auto drop-shadow-2xl object-contain"
    />
  );
}

const avantages = [
  { emoji: "🌿", titre: "100% Naturel",        desc: "Aucun conservateur, aucun colorant artificiel. Juste les fruits et plantes du Sénégal." },
  { emoji: "🍃", titre: "Recettes Ancestrales", desc: "Des saveurs authentiques transmises de génération en génération." },
  { emoji: "🚀", titre: "Livraison Rapide",     desc: "Commandez sur WhatsApp et recevez vos jus à domicile à Dakar." },
  { emoji: "💰", titre: "Prix Accessibles",     desc: "Des jus de qualité premium à des prix pour toute la famille." },
  { emoji: "🥤", titre: "Large Choix",          desc: "Bissap, Bouye, Moringa, Tamarin, Gingembre… Plus de 10 saveurs." },
  { emoji: "❤️", titre: "Fait avec Amour",     desc: "Chaque bouteille est préparée avec soin par notre équipe passionnée." },
];

const etapes = [
  { num: "01", icon: "🛒", titre: "Choisissez", desc: "Parcourez notre boutique et sélectionnez votre saveur et format." },
  { num: "02", icon: "📝", titre: "Remplissez", desc: "Indiquez votre nom, téléphone et adresse de livraison." },
  { num: "03", icon: "💬", titre: "WhatsApp",   desc: "Votre commande part automatiquement sur notre WhatsApp." },
  { num: "04", icon: "🏍️", titre: "Livraison",  desc: "On vous livre à domicile. Paiement à la réception." },
];

const stats = [
  { val: "10+",   label: "Saveurs disponibles" },
  { val: "2",     label: "Formats disponibles" },
  { val: "100%",  label: "Ingrédients naturels" },
  { val: "Dakar", label: "Livraison à domicile" },
];

const saveurs = [
  { label: "Bissap",          cls: "bg-red-50   text-red-800   border-red-200" },
  { label: "Bouye / Baobab",  cls: "bg-yellow-50 text-yellow-800 border-yellow-200" },
  { label: "Moringa",         cls: "bg-green-50  text-green-800  border-green-200" },
  { label: "Tamarin",         cls: "bg-orange-50 text-orange-800 border-orange-200" },
  { label: "Bissap-Moringa",  cls: "bg-pink-50   text-pink-800   border-pink-200" },
  { label: "Bouye-Moringa",   cls: "bg-lime-50   text-lime-800   border-lime-200" },
  { label: "Gingembre",       cls: "bg-amber-50  text-amber-800  border-amber-200" },
  { label: "Ananas",          cls: "bg-yellow-50 text-yellow-900 border-yellow-300" },
  { label: "Orange",          cls: "bg-orange-50 text-orange-900 border-orange-300" },
  { label: "Cocktail Fruits", cls: "bg-purple-50 text-purple-800 border-purple-200" },
];

export default function Accueil() {
  const [statsRef, statsVisible] = useVisible();
  const [avRef,    avVisible]    = useVisible();
  const [etRef,    etVisible]    = useVisible();
  const [savRef,   savVisible]   = useVisible();

  return (
    <div className="overflow-x-hidden">

      {/* ══ HERO ══ */}
      <section
        className="relative min-h-[90vh] flex items-center"
        style={{
          backgroundImage: "url('/images/hero-bg.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="absolute inset-0" style={{ backgroundColor: "rgba(0,0,0,0.55)" }} />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          <div className="text-white order-2 md:order-1" style={{ animation: "fadeUp .7s ease both" }}>
            <span className="inline-block bg-white/10 border border-white/25 text-white text-xs font-semibold tracking-widest uppercase px-4 py-1.5 rounded-full mb-6">
              🌿 100% Naturel • Dakar, Sénégal
            </span>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mb-5">
              Les saveurs du{" "}
              <span style={{ color: "#f9d56e" }} className="block mt-1">
                Sénégal en bouteille
              </span>
            </h1>

            <p className="text-white/80 text-lg leading-relaxed mb-8 max-w-md">
              Bissap, Bouye, Moringa, Tamarin — des jus naturels
              préparés avec amour, livrés directement chez vous à Dakar.
            </p>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/boutique"
                className="inline-flex items-center gap-2 text-white font-semibold px-6 py-3.5 rounded-full transition-colors duration-200 text-sm shadow-lg"
                style={{ backgroundColor: "#c8962a" }}
                onMouseOver={e => e.currentTarget.style.backgroundColor = "#a37820"}
                onMouseOut={e => e.currentTarget.style.backgroundColor = "#c8962a"}
              >
                Voir nos jus
              </Link>
              <a
                href={WA_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-wa hover:bg-wa-d text-white font-semibold px-6 py-3.5 rounded-full transition-colors duration-200 text-sm"
              >
                <WAIcon size={18} /> Commander
              </a>
            </div>
          </div>

          <div className="order-1 md:order-2 flex justify-center"
            style={{ animation: "float 3s ease-in-out infinite" }}>
            <HeroBottle />
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-10 sm:h-16">
            <path d="M0 60 Q360 0 720 30 Q1080 60 1440 20 L1440 60 Z" fill="#faf7f0" />
          </svg>
        </div>
      </section>

      {/* ══ STATS ══ */}
      <section ref={statsRef} className="bg-white py-10 px-4 border-b border-gray-100">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <div key={i} className="text-center transition-all duration-500"
              style={{
                opacity:   statsVisible ? 1 : 0,
                transform: statsVisible ? "none" : "translateY(20px)",
                transitionDelay: i * 100 + "ms",
              }}>
              <div className="font-display text-3xl font-black" style={{ color: "#2d7a3a" }}>{s.val}</div>
              <div className="text-gray-500 text-xs mt-1 font-medium">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ══ AVANTAGES ══ */}
      <section ref={avRef} className="py-20 px-4" style={{ backgroundColor: "#faf7f0" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-xs font-bold tracking-widest uppercase" style={{ color: "#2d7a3a" }}>
              Pourquoi nous choisir
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-black text-gray-900 mt-2">
              La différence Djolof Jus
            </h2>
            <p className="text-gray-500 mt-3 max-w-md mx-auto text-sm">
              Bien plus qu'un jus — une expérience authentique à chaque gorgée.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {avantages.map((a, i) => (
              <div key={i}
                className="bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-lg transition-all duration-300"
                style={{
                  opacity:          avVisible ? 1 : 0,
                  transform:        avVisible ? "none" : "translateY(30px)",
                  transitionDelay:  i * 80 + "ms",
                  transitionProperty: "opacity, transform, box-shadow",
                  transitionDuration: ".5s",
                }}>
                <div className="text-3xl mb-3">{a.emoji}</div>
                <h3 className="font-display font-bold text-lg text-gray-900 mb-2">{a.titre}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ SAVEURS ══ */}
      <section ref={savRef} className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-xs font-bold tracking-widest uppercase" style={{ color: "#2d7a3a" }}>
              Nos saveurs
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-black text-gray-900 mt-2">
              Plus de 10 saveurs naturelles
            </h2>
          </div>
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {saveurs.map((s, i) => (
              <span key={i}
                className={s.cls + " border px-4 py-2 rounded-full text-sm font-semibold"}
                style={{
                  opacity:   savVisible ? 1 : 0,
                  transform: savVisible ? "none" : "scale(0.85)",
                  transition: "opacity .4s " + i * 50 + "ms, transform .4s " + i * 50 + "ms",
                }}>
                {s.label}
              </span>
            ))}
          </div>
          <div className="text-center">
            <Link to="/boutique"
              className="inline-flex items-center gap-2 text-white font-semibold px-8 py-3.5 rounded-full text-sm"
              style={{ backgroundColor: "#2d7a3a" }}
              onMouseOver={e => e.currentTarget.style.backgroundColor = "#1a5225"}
              onMouseOut={e => e.currentTarget.style.backgroundColor = "#2d7a3a"}>
              Découvrir la boutique
            </Link>
          </div>
        </div>
      </section>

      {/* ══ COMMENT COMMANDER ══ */}
      <section ref={etRef} className="py-20 px-4"
        style={{ background: "linear-gradient(135deg,#1a5225 0%,#2d7a3a 100%)" }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-xs font-bold tracking-widest uppercase" style={{ color: "#f9d56e" }}>
              Simple et Rapide
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-black text-white mt-2">
              Comment commander ?
            </h2>
            <p className="text-white/70 mt-3 text-sm">4 étapes et vos jus arrivent chez vous.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {etapes.map((e, i) => (
              <div key={i}
                className="relative rounded-2xl p-6 text-white text-center"
                style={{
                  background: "rgba(255,255,255,0.1)",
                  border: "1px solid rgba(255,255,255,0.2)",
                  opacity:         etVisible ? 1 : 0,
                  transform:       etVisible ? "none" : "translateY(30px)",
                  transitionDelay: i * 120 + "ms",
                  transitionProperty: "opacity, transform",
                  transitionDuration: ".5s",
                }}>
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-white text-xs font-black px-3 py-0.5 rounded-full"
                  style={{ backgroundColor: "#c8962a" }}>
                  {e.num}
                </span>
                <div className="text-4xl mt-2 mb-3">{e.icon}</div>
                <h3 className="font-display font-bold text-lg mb-2">{e.titre}</h3>
                <p className="text-white/65 text-xs leading-relaxed">{e.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a href={WA_URL} target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 bg-wa hover:bg-wa-d text-white font-bold px-8 py-4 rounded-full transition-colors duration-200 shadow-xl text-base">
              <WAIcon size={20} />
              Commander maintenant sur WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* ══ BANNIÈRE FIN ══ */}
      <section className="py-14 px-4" style={{ backgroundColor: "#fdf3e0", borderTop: "1px solid #e8c97a" }}>
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-xs font-semibold tracking-widest uppercase mb-2" style={{ color: "#8b5e3c" }}>
            Fraîcheur garantie
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-black mb-4" style={{ color: "#1a5225" }}>
            Prêt à vous régaler ?
          </h2>
          <p className="text-gray-500 text-sm mb-6">Livraison à domicile à Dakar • Paiement à la réception</p>
          <Link to="/boutique"
            className="inline-flex items-center gap-2 text-white font-semibold px-8 py-3.5 rounded-full text-sm shadow-md"
            style={{ backgroundColor: "#2d7a3a" }}
            onMouseOver={e => e.currentTarget.style.backgroundColor = "#1a5225"}
            onMouseOut={e => e.currentTarget.style.backgroundColor = "#2d7a3a"}>
            Voir tous nos jus
          </Link>
        </div>
      </section>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(30px); }
          to   { opacity: 1; transform: none; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-12px); }
        }
      `}</style>
    </div>
  );
}