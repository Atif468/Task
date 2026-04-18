import GradientButton from "../components/ui/GradientButton.jsx";
import GradientText from "../components/ui/GradientText.jsx";

export default function HeroSection({ hero }) {
  const highlightText = "success stories";
  const subheadlineParts = hero.subheadline.split(highlightText);
  const hasHighlight = subheadlineParts.length === 2;

  return (
    <section className="hero-section">
      <div className="hero-section__copy">
        <h1 className="hero-section__title">
          {hero.headlinePrefix}{" "}
          <GradientText>{hero.headlineGradient}</GradientText>
        </h1>
        <p className="hero-section__subtitle">
          {hasHighlight ? (
            <>
              {subheadlineParts[0]}
              <strong>{highlightText}</strong>
              {subheadlineParts[1]}
            </>
          ) : (
            hero.subheadline
          )}
        </p>
        <GradientButton label={hero.cta.label} href={hero.cta.url} />
      </div>
    </section>
  );
}
