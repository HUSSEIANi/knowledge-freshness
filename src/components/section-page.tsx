import Link from "next/link";

type SectionPageProps = {
  eyebrow: string;
  title: string;
  description: string;
  symbol: string;
  nextStep: string;
};

export function SectionPage({ eyebrow, title, description, symbol, nextStep }: SectionPageProps) {
  return (
    <div className="section-stack">
      <div className="page-heading"><div><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="lead">{description}</p></div></div>
      <section className="empty-panel" aria-label={`${title} empty state`}>
        <div className="empty-symbol" aria-hidden="true">{symbol}</div>
        <p className="eyebrow">READY WHEN YOU ARE</p>
        <h2>Nothing here yet.</h2>
        <p>{nextStep}</p>
        <Link className="text-link" href="/">Back to Today <span aria-hidden="true">↗</span></Link>
      </section>
    </div>
  );
}