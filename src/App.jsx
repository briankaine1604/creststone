import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/Home";
import Portfolio from "./pages/Portfolio";
import Advisory from "./pages/Advisory";
import Journal from "./pages/Journal";
import Contact from "./pages/Contact";
import DossierTool from "./pages/DossierTool";
import MatchmakerQuiz from "./components/MatchMakerQuiz";
import ChecklistTool from "./pages/checklistTool";
import Concierge from "./components/Concierge";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/advisory" element={<Advisory />} />
          <Route path="/journal" element={<Journal />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/advisor-tools/dossier" element={<DossierTool />} />
          <Route path="/matchmaker" element={<MatchmakerQuiz />} />
          <Route path="/advisor-tools/checklist" element={<ChecklistTool />} />
        </Routes>
      </main>
      <Concierge />
      <Footer />
    </div>
  );
}
