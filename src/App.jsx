import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Accueil  from "./pages/Accueil";
import Boutique from "./pages/Boutique";
import APropos  from "./pages/APropos";
import Footer   from "./components/Footer";
import BoutonWA from "./components/BoutonWA";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main>
        <Routes>
          <Route path="/"          element={<Accueil  />} />
          <Route path="/boutique"  element={<Boutique />} />
          <Route path="/a-propos"  element={<APropos  />} />
        </Routes>
      </main>
      <Footer />
      <BoutonWA />
    </BrowserRouter>
  );
}