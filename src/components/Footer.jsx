import { Link } from "react-router-dom";
import Logo from "./Logo";

const WA_URL = "https://wa.me/221708290950";
const DEV_WA_URL = "https://wa.me/221775238201";

export default function Footer() {
  return (
    <footer className="bg-djolof-green-d text-white/70 py-12 px-4">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">

        <div>
          <Logo size={44} />
          <p className="mt-3 text-sm leading-relaxed text-white/60 max-w-xs">
            Saveurs naturelles du Sénégal. Jus artisanaux, cannettes fraîches,
            livrés directement chez vous à Dakar.
          </p>
        </div>

        <div>
          <h4 className="text-white font-display font-bold text-base mb-4">Navigation</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-djolof-gold transition-colors">Accueil</Link></li>
            <li><Link to="/boutique" className="hover:text-djolof-gold transition-colors">Boutique</Link></li>
            <li><Link to="/a-propos" className="hover:text-djolof-gold transition-colors">À Propos</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-display font-bold text-base mb-4">Contact</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a href={WA_URL} target="_blank" rel="noreferrer" className="hover:text-djolof-gold transition-colors flex items-center gap-2">
                <span>📱</span> WhatsApp
              </a>
            </li>
            <li className="flex items-center gap-2">
              <span>📍</span> Dakar, Sénégal
            </li>
          </ul>
        </div>

      </div>

      <div className="max-w-6xl mx-auto mt-10 pt-6 border-t border-white/10 text-center text-xs text-white/40 space-y-1">
        <p>© {new Date().getFullYear()} Djolof Jus. Tous droits réservés.</p>
        <p>Site conçu par <a href={DEV_WA_URL} target="_blank" rel="noreferrer" className="text-djolof-gold hover:text-yellow-300 font-semibold transition-colors">Mamadoubadev</a></p>
      </div>
    </footer>
  );
}