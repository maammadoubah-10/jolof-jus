import { useState } from "react";
import { Link } from "react-router-dom";

const WA_URL = "https://wa.me/221708290950";

/* ── Icône WhatsApp ── */
function WAIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

/* ── Données produits ── */
const categories = ["Tous", "Bissap", "Bouye", "Moringa", "Gingembre", "Cocktails"];

const produits = [
 {
    id: 1,
    nom: "Bissap Classique",
    categorie: "Bissap",
    prix: 2250,
    format: "1,5L sucré",
    desc: "Hibiscus rouge, légèrement sucré. La saveur emblématique du Sénégal.",
    badge: "Best-seller",
    badgeColor: "#c8962a",
    couleur: "#c0392b",
    image: "/images/produits/bissap.png",
  },
  {
    id: 2,
    nom: "Bouye Baobab",
    categorie: "Bouye",
    prix: 2175,
    format: "1,5L sucré",
    desc: "Le fruit du baobab, crémeux et naturellement riche en vitamines C.",
    badge: "Nouveau",
    badgeColor: "#2d7a3a",
    couleur: "#e67e22",
    image: "/images/produits/bouye.png",
  },
  {
    id: 3,
    nom: "Moringa Pur",
    categorie: "Moringa",
    prix: 2175,
    format: "1,5L sucré",
    desc: "Superfood sénégalais, détoxifiant et énergisant.",
    badge: null,
    couleur: "#27ae60",
    image: "/images/produits/moringa.png",
  },
 {
    id: 4,
    nom: "JUS CITRON DJOLOF ELOC 1,5L",
    categorie: "Citron",
    prix: 2175,
    format: "1,5L sucré",
    desc: "Le mariage parfait entre l'hibiscus et le moringa.",
    badge: "Populaire",
    badgeColor: "#8e44ad",
    couleur: "#c0392b",
    image: "/images/produits/citron.png",
  },
  {
    id: 5,
    nom: "JUS MANGUE-ORANGE DJOLOF",
    categorie: "Bouye",
    prix: 2175,
    format: "1,5L sucrée",
    desc: "Baobab et moringa réunis. Douceur crémeuse et vertus nutritionnelles.",
    badge: null,
    couleur: "#e67e22",
    image: "/images/produits/mangue-orange.png",
  },
  {
    id: 6,
    nom: "Canette Bissap",
    categorie: "Bissap",
    prix: 800,
    format: "33cl canette",
    desc: "Hibiscus rouge, légèrement sucré. La saveur emblématique du Sénégal",
    badge: null,
    couleur: "#f39c12",
    image: "/images/produits/cannet-bissap.png",
  },
 {
    id: 7,
    nom: "Canette Bouye",
    categorie: "Bouye",
    prix: 800,
    format: "33cl canette",
    desc: "Baobab et moringa réunis. Douceur crémeuse et vertus nutritionnelles.",
    badge: null,
    couleur: "#795548",
    image: "/images/produits/canette-bouye.png",
  },
  {
    id: 8,
    nom: "Cocktail Tropical",
    categorie: "Cocktails",
    prix: 1500,
    format: "33cl canette",
    desc: "Ananas, orange et gingembre — une explosion de fruits tropicaux.",
    badge: "Nouveau",
    badgeColor: "#2d7a3a",
    couleur: "#f1c40f",
    image: "/images/produits/bouye.png",
  },
   {
    id: 9,
    nom: "Ananas Frais",
    categorie: "Cocktails",
    prix: 1500,
    format: "33cl canette",
    desc: "Pur jus d'ananas pressé, sans sucre ajouté.",
    badge: null,
    couleur: "#f39c12",
    image: "/images/produits/mangue-orange.png",
  },
];

/* ── Modal commande ── */
function ModalCommande({ produit, onClose }) {
  const [prenom, setPrenom] = useState("");
  const [nom, setNom] = useState("");
  const [tel, setTel] = useState("");
  const [adresse, setAdresse] = useState("");
  const [qte, setQte] = useState(1);

  function handleCommander() {
    if (!prenom || !tel || !adresse) return;
    const msg =
      "Bonjour, je voudrais commander :" +
      "%0A%0AProduit : " + produit.nom +
      "%0AFormat : " + produit.format +
      "%0AQuantité : " + qte +
      "%0APrix total : " + (produit.prix * qte).toLocaleString("fr-FR") + " FCFA" +
      "%0A%0ANom : " + prenom + " " + nom +
      "%0ATéléphone : " + tel +
      "%0AAdresse : " + adresse;
    window.open(WA_URL + "?text=" + msg, "_blank");
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: "rgba(0,0,0,0.6)" }}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden">
        {/* Header */}
        <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest" style={{ color: "#2d7a3a" }}>Commander</p>
            <h3 className="font-display font-black text-xl text-gray-900">{produit.nom}</h3>
            <p className="text-lg font-black" style={{ color: "#2d7a3a" }}>{(produit.prix * qte).toLocaleString("fr-FR")} FCFA</p>
          </div>
          <button onClick={onClose} className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200 transition-colors text-lg font-bold">
            x
          </button>
        </div>

        {/* Form */}
        <div className="px-6 py-5 space-y-4">
          {/* Quantité */}
          <div className="flex items-center gap-4">
            <span className="text-sm font-semibold text-gray-700">Quantité</span>
            <div className="flex items-center gap-3 bg-gray-100 rounded-full px-4 py-2">
              <button onClick={() => setQte(Math.max(1, qte - 1))} className="w-6 h-6 font-black text-gray-700 hover:text-green-700 text-lg leading-none">-</button>
              <span className="font-black text-gray-900 w-4 text-center">{qte}</span>
              <button onClick={() => setQte(qte + 1)} className="w-6 h-6 font-black text-gray-700 hover:text-green-700 text-lg leading-none">+</button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-gray-600 mb-1 block">Prénom *</label>
              <input
                value={prenom} onChange={e => setPrenom(e.target.value)}
                placeholder="Prénom"
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-green-500 transition-colors"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-600 mb-1 block">Nom</label>
              <input
                value={nom} onChange={e => setNom(e.target.value)}
                placeholder="Nom"
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-green-500 transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-600 mb-1 block">Téléphone *</label>
            <input
              value={tel} onChange={e => setTel(e.target.value)}
              placeholder="77 123 45 67"
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-green-500 transition-colors"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-600 mb-1 block">Adresse de livraison *</label>
            <input
              value={adresse} onChange={e => setAdresse(e.target.value)}
              placeholder="Quartier, rue, repères..."
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-green-500 transition-colors"
            />
          </div>

          <div className="bg-green-50 rounded-2xl px-4 py-3 text-xs text-green-800 space-y-1">
            <p>✓ Livraison à domicile à Dakar</p>
            <p>✓ Paiement à la réception</p>
            <p>✓ Confirmation par WhatsApp</p>
          </div>

          <button
            onClick={handleCommander}
            disabled={!prenom || !tel || !adresse}
            className="w-full flex items-center justify-center gap-2 text-white font-bold py-4 rounded-2xl transition-all text-sm disabled:opacity-40 disabled:cursor-not-allowed"
            style={{ backgroundColor: "#25D366" }}
          >
            <WAIcon size={20} />
            Envoyer ma commande sur WhatsApp
          </button>
        </div>
      </div>
    </div>
  );
}

/* ── Carte produit ── */
function CarteP({ produit, onCommander }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="bg-white rounded-3xl overflow-hidden border border-gray-100 transition-all duration-300 cursor-pointer"
      style={{ boxShadow: hovered ? "0 20px 60px rgba(0,0,0,0.12)" : "0 2px 12px rgba(0,0,0,0.06)", transform: hovered ? "translateY(-4px)" : "none" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image / visuel */}
     <div className="relative h-52 overflow-hidden" style={{ backgroundColor: produit.couleur + "15" }}>
  {produit.badge && (
    <span className="absolute top-3 left-3 z-10 text-white text-xs font-bold px-3 py-1 rounded-full" style={{ backgroundColor: produit.badgeColor }}>
      {produit.badge}
    </span>
  )}

  <img
    src={produit.image}
    alt={produit.nom}
    className="w-full h-full object-contain p-6 transition-transform duration-300"
    style={{ transform: hovered ? "scale(1.05)" : "scale(1)" }}
  />

  <div
    className="absolute inset-0 flex items-center justify-center transition-all duration-300"
    style={{ backgroundColor: "rgba(0,0,0,0.45)", opacity: hovered ? 1 : 0 }}
  >
    <button
      onClick={() => onCommander(produit)}
      className="flex items-center gap-2 text-white font-bold px-6 py-3 rounded-full text-sm"
      style={{ backgroundColor: "#25D366" }}
    >
      <WAIcon size={16} /> Commander
    </button>
  </div>
</div>

      {/* Infos */}
      <div className="p-5">
        <p className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: produit.couleur }}>
          {produit.categorie}
        </p>
        <h3 className="font-display font-black text-lg text-gray-900 mb-1">{produit.nom}</h3>
        <p className="text-gray-400 text-xs mb-3">{produit.format}</p>
        <p className="text-gray-600 text-sm leading-relaxed mb-4">{produit.desc}</p>
        <div className="flex items-center justify-between">
          <p className="font-black text-xl" style={{ color: "#2d7a3a" }}>
            {produit.prix.toLocaleString("fr-FR")} <span className="text-xs font-semibold text-gray-400">FCFA</span>
          </p>
          <button
            onClick={() => onCommander(produit)}
            className="flex items-center gap-1.5 text-white text-xs font-bold px-4 py-2 rounded-full transition-colors"
            style={{ backgroundColor: "#2d7a3a" }}
            onMouseOver={e => e.currentTarget.style.backgroundColor = "#1a5225"}
            onMouseOut={e => e.currentTarget.style.backgroundColor = "#2d7a3a"}
          >
            <WAIcon size={14} /> Commander
          </button>
        </div>
      </div>
    </div>
  );
}

/* ══ PAGE BOUTIQUE ══ */
export default function Boutique() {
  const [catActive, setCatActive] = useState("Tous");
  const [produitModal, setProduitModal] = useState(null);

  const produitsFiltres = catActive === "Tous"
    ? produits
    : produits.filter(p => p.categorie === catActive);

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#faf7f0" }}>

      {/* ── HERO BOUTIQUE ── */}
      <section
        className="relative py-24 px-4 flex items-center justify-center text-center overflow-hidden"
        style={{
          backgroundImage: "url('/images/hero-bg.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "340px",
        }}
      >
        <div className="absolute inset-0" style={{ backgroundColor: "rgba(0,0,0,0.6)" }} />
        <div className="relative z-10">
          <span className="inline-block bg-white/10 border border-white/25 text-white text-xs font-semibold tracking-widest uppercase px-4 py-1.5 rounded-full mb-5">
            Jus naturels du Sénégal
          </span>
          <h1 className="font-display font-black text-5xl sm:text-6xl text-white mb-3">
            Nos Produits
          </h1>
          <p className="text-white/70 text-base max-w-md mx-auto">
            {produits.length} saveurs 100% naturelles, livrées chez vous à Dakar
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 50" preserveAspectRatio="none" className="w-full h-10">
            <path d="M0 50 Q360 0 720 25 Q1080 50 1440 10 L1440 50 Z" fill="#faf7f0" />
          </svg>
        </div>
      </section>

      {/* ── FILTRES CATÉGORIES ── */}
      <div className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-gray-100 py-4 px-4">
        <div className="max-w-6xl mx-auto flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setCatActive(cat)}
              className="flex-shrink-0 px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200"
              style={catActive === cat
                ? { backgroundColor: "#2d7a3a", color: "white" }
                : { backgroundColor: "#f3f4f6", color: "#6b7280" }
              }
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* ── GRILLE PRODUITS ── */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <p className="text-sm text-gray-500">
            <span className="font-bold text-gray-900">{produitsFiltres.length}</span> produit{produitsFiltres.length > 1 ? "s" : ""}
          </p>
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <span className="w-2 h-2 rounded-full bg-green-400 inline-block"></span>
            Livraison disponible à Dakar
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {produitsFiltres.map(p => (
            <CarteP key={p.id} produit={p} onCommander={setProduitModal} />
          ))}
        </div>
      </section>

      {/* ── BANNIÈRE BAS ── */}
      <section className="py-16 px-4" style={{ background: "linear-gradient(135deg,#1a5225 0%,#2d7a3a 100%)" }}>
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-white/60 text-xs font-bold uppercase tracking-widest mb-3">Livraison express</p>
          <h2 className="font-display font-black text-3xl text-white mb-3">
            Pas sûr de votre choix ?
          </h2>
          <p className="text-white/70 text-sm mb-6 max-w-sm mx-auto">
            Contactez-nous directement sur WhatsApp. On vous conseille et on livre en moins de 2h à Dakar.
          </p>
          <a
            href={WA_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-white font-bold px-8 py-4 rounded-full text-sm shadow-xl transition-opacity hover:opacity-90"
            style={{ backgroundColor: "#25D366" }}
          >
            <WAIcon size={20} />
            Nous contacter sur WhatsApp
          </a>
        </div>
      </section>

      {/* ── MODAL ── */}
      {produitModal && (
        <ModalCommande produit={produitModal} onClose={() => setProduitModal(null)} />
      )}

      <style>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
}