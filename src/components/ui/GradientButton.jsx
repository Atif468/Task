export default function GradientButton({ label, href, onClick }) {
  if (href) {
    return (
      <a className="gradient-button" href={href}>
        {label}
      </a>
    );
  }

  return (
    <button type="button" className="gradient-button" onClick={onClick}>
      {label}
    </button>
  );
}
