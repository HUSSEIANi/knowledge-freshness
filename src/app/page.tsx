import Link from "next/link";

export default function TodayPage() {
  return (
    <div className="section-stack">
      <div className="page-heading today-heading">
        <div><p className="eyebrow">YOUR DAILY PRACTICE</p><h1>Good to see you<span className="heading-accent">.</span></h1><p className="lead">A little practice today helps your knowledge stay with you tomorrow.</p></div>
        <span className="date-chip">DAY ONE · YOUR SPACE IS READY</span>
      </div>
      <section className="hero-card">
        <div className="hero-copy"><div className="hero-kicker"><span className="pulse-dot" /> A FRESH START</div><h2>Build a habit of <em>remembering.</em></h2><p>Save what you learn, turn it into practice, and revisit each idea at the right time. Your first step is to add a topic to your library.</p><Link className="primary-button" href="/library">Explore your library <span aria-hidden="true">↗</span></Link></div>
        <div className="hero-art" aria-hidden="true"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="orbit orbit-three"/><div className="hero-core">✦</div></div>
      </section>
      <div className="stats-grid">
        <div className="stat-card"><span className="stat-icon">▤</span><p>TOPICS</p><strong>0</strong><small>Your library starts here</small></div>
        <div className="stat-card"><span className="stat-icon">◈</span><p>DUE TODAY</p><strong>0</strong><small>All caught up</small></div>
        <div className="stat-card"><span className="stat-icon">↗</span><p>PRACTICE SESSIONS</p><strong>0</strong><small>First session coming soon</small></div>
      </div>
      <section className="queue-card"><div><p className="eyebrow">YOUR QUEUE</p><h2>No practice items yet</h2><p>Once you add knowledge and questions, we’ll show what needs a review here.</p></div><span className="queue-icon" aria-hidden="true">✳</span></section>
    </div>
  );
}