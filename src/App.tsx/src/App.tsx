
import { useState } from "react";

const navigation = [
  { id: "accueil", label: "Accueil", icon: "⌂" },
  { id: "jouer", label: "Jouer", icon: "▣" },
  { id: "classements", label: "Classements", icon: "♛" },
  { id: "communaute", label: "Communauté", icon: "◎" },
  { id: "nova", label: "Nova IA", icon: "✦" },
  { id: "profil", label: "Mon profil", icon: "◉" },
];

const categories = [
  "Culture générale",
  "Culture ivoirienne",
  "Nouchi et expressions ivoiriennes",
  "Langues ivoiriennes et africaines",
  "Histoire de la Côte d'Ivoire",
  "Histoire de l'Afrique",
  "Géographie",
  "Football",
  "Autres sports",
  "Musique ivoirienne et africaine",
  "Musique internationale",
  "Cinéma et divertissement",
  "Gastronomie ivoirienne et africaine",
  "Éducation scolaire",
  "Mathématiques",
  "Sciences physiques et chimiques",
  "Biologie et SVT",
  "Informatique et technologies",
  "Cybersécurité",
  "Intelligence artificielle",
  "Français et littérature",
  "Économie et entrepreneuriat",
  "Actualités et monde",
  "Logique et raisonnement",
  "Inventions et découvertes scientifiques",
];

const levels = [
  "Débutant",
  "Facile",
  "Intermédiaire",
  "Confirmé",
  "Avancé",
  "Expert",
  "Légende",
];

function App() {
  const [activePage, setActivePage] = useState("accueil");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedLevel, setSelectedLevel] = useState("");

  const pageTitle =
    navigation.find((item) => item.id === activePage)?.label ?? "Accueil";

  function openCategory(category: string) {
    setSelectedCategory(category);
    setSelectedLevel("");
    setActivePage("niveaux");
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#" onClick={() => setActivePage("accueil")}>
          <span className="brand-mark">IQ</span>
          <span>
            <strong>IVOQUIZ</strong>
            <small>Le savoir en jeu</small>
          </span>
        </a>

        <div className="sidebar-label">MENU PRINCIPAL</div>

        <nav className="main-nav">
          {navigation.map((item) => (
            <button
              key={item.id}
              className={`nav-item ${activePage === item.id ? "active" : ""}`}
              onClick={() => {
                setActivePage(item.id);
                setSelectedCategory("");
                setSelectedLevel("");
              }}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-message">
            <span className="message-icon">✦</span>
            <strong>Apprends chaque jour.</strong>
            <p>Chaque question te rapproche de la réussite.</p>
          </div>
          <small>IVOQUIZ © 2026</small>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <span className="eyebrow">BIENVENUE SUR IVOQUIZ</span>
            <h1>{selectedCategory || pageTitle}</h1>
          </div>
          <div className="topbar-actions">
            <button className="language-button">FR ▾</button>
            <button className="avatar-button">J</button>
          </div>
        </header>

        {activePage === "accueil" && (
          <>
            <section className="hero">
              <div className="hero-content">
                <span className="hero-tag">LE SAVOIR IVOIRIEN, L'AMBITION AFRICAINE</span>
                <h2>Ton intelligence est ton plus grand pouvoir.</h2>
                <p>
                  Apprends, joue et relève des défis. Découvre tes connaissances
                  et progresse à ton rythme avec IVOQUIZ.
                </p>
                <button
                  className="primary-button"
                  onClick={() => setActivePage("jouer")}
                >
                  Commencer à jouer <span>→</span>
                </button>
              </div>
              <div className="hero-decoration">
                <div className="trophy">🏆</div>
                <span className="decoration-star star-one">✦</span>
                <span className="decoration-star star-two">✧</span>
                <span className="decoration-circle" />
              </div>
            </section>

            <section className="stats-grid">
              <div className="stat-card">
                <span className="stat-icon">▣</span>
                <div><strong>25</strong><span>Catégories</span></div>
              </div>
              <div className="stat-card">
                <span className="stat-icon">◆</span>
                <div><strong>7</strong><span>Niveaux</span></div>
              </div>
              <div className="stat-card">
                <span className="stat-icon">✦</span>
                <div><strong>∞</strong><span>Défis à relever</span></div>
              </div>
            </section>

            <section className="section-block">
              <div className="section-heading">
                <div>
                  <span className="eyebrow">EXPLORE TON SAVOIR</span>
                  <h2>Catégories populaires</h2>
                </div>
                <button className="text-button" onClick={() => setActivePage("jouer")}>
                  Tout voir →
                </button>
              </div>
              <div className="category-grid">
                {categories.slice(0, 6).map((category, index) => (
                  <button
                    className="category-card"
                    key={category}
                    onClick={() => openCategory(category)}
                  >
                    <span className="category-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <strong>{category}</strong>
                    <span className="category-arrow">↗</span>
                  </button>
                ))}
              </div>
            </section>
          </>
        )}

        {activePage === "jouer" && (
          <section className="section-block page-section">
            <span className="eyebrow">CHOISIS TON UNIVERS</span>
            <h2>Toutes les catégories</h2>
            <p className="section-description">
              Sélectionne un domaine pour découvrir ses sept niveaux de difficulté.
            </p>
            <div className="category-grid">
              {categories.map((category, index) => (
                <button
                  className="category-card"
                  key={category}
                  onClick={() => openCategory(category)}
                >
                  <span className="category-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <strong>{category}</strong>
                  <span className="category-arrow">↗</span>
                </button>
              ))}
            </div>
          </section>
        )}

        {activePage === "niveaux" && (
          <section className="section-block page-section">
            <button className="back-button" onClick={() => setActivePage("jouer")}>
              ← Retour aux catégories
            </button>
            <span className="eyebrow">PROGRESSION EN 7 ÉTAPES</span>
            <h2>Choisis ton niveau</h2>
            <p className="section-description">
              Catégorie : <strong>{selectedCategory}</strong>
            </p>
            <div className="level-list">
              {levels.map((level, index) => (
                <button
                  className={`level-card ${selectedLevel === level ? "selected" : ""}`}
                  key={level}
                  onClick={() => setSelectedLevel(level)}
                >
                  <span className="level-number">{index + 1}</span>
                  <span><strong>{level}</strong><small>Niveau {index + 1} sur 7</small></span>
                  <span className="category-arrow">→</span>
                </button>
              ))}
            </div>
            {selectedLevel && (
              <div className="notice-panel">
                <strong>{selectedLevel} sélectionné.</strong>
                <p>Les questions de ce niveau seront ajoutées dans une prochaine étape.</p>
              </div>
            )}
          </section>
        )}

        {activePage !== "accueil" &&
          activePage !== "jouer" &&
          activePage !== "niveaux" && (
            <section className="coming-soon">
              <span className="coming-icon">✦</span>
              <span className="eyebrow">IVOQUIZ EN CONSTRUCTION</span>
              <h2>{pageTitle}</h2>
              <p>
                Cet espace sera développé progressivement. Les fonctionnalités
                arriveront au fil des prochaines étapes.
              </p>
              <button className="primary-button" onClick={() => setActivePage("accueil")}>
                Retour à l'accueil
              </button>
            </section>
          )}

        <footer className="footer">
          <span>IVOQUIZ — Le savoir ivoirien, l'ambition africaine, le jeu universel.</span>
          <span>Une question à la fois. Un savoir sans limites.</span>
        </footer>
      </main>
    </div>
  );
}

export default App;
  
