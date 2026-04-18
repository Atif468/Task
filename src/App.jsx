import useContent from "./hooks/useContent.js";
import HeroSection from "./sections/HeroSection.jsx";
import FeaturesSection from "./sections/FeaturesSection.jsx";
import Skeleton from "./components/ui/Skeleton.jsx";
import "./App.css";

function App() {
  const { hero, features, loading, error, retry } = useContent();

  return (
    <div className="app">
      <main className="page-shell">
        {loading && (
          <div className="loading-state">
            <section className="hero-skeleton">
              <Skeleton className="skeleton--eyebrow" />
              <Skeleton className="skeleton--heading" />
              <Skeleton className="skeleton--copy" />
              <Skeleton className="skeleton--button" />
            </section>
            <section className="features-skeleton">
              <Skeleton className="skeleton--heading" />
              <Skeleton className="skeleton--copy" />
              <div className="skeleton-row">
                <Skeleton className="skeleton--card" />
                <Skeleton className="skeleton--card" />
                <Skeleton className="skeleton--card" />
              </div>
            </section>
          </div>
        )}

        {error && (
          <div className="error-state">
            <p>Unable to load content. Please try again.</p>
            <button type="button" className="retry-button" onClick={retry}>
              Retry
            </button>
          </div>
        )}

        {!loading && !error && hero && features && (
          <>
            <HeroSection hero={hero} />
            <FeaturesSection features={features} />
          </>
        )}
      </main>
    </div>
  );
}

export default App;
