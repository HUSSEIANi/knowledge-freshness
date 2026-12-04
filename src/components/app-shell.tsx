import Link from "next/link";
import type { ReactNode } from "react";
import { sections } from "@/lib/navigation";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="app-shell">
      <aside className="sidebar" aria-label="Main navigation">
        <Link className="brand" href="/" aria-label="Knowledge Freshness home">
          <span className="brand-mark">k<span>.</span></span>
          <span>Knowledge Freshness</span>
        </Link>
        <div className="sidebar-label">WORKSPACE</div>
        <nav className="main-nav" aria-label="Main">
          {sections.map(({ label, href, icon }) => (
            <Link key={href} href={href} className="nav-link">
              <span className="nav-icon" aria-hidden="true">{icon}</span>{label}
            </Link>
          ))}
        </nav>
        <div className="sidebar-foot">
          <span className="status-dot" /> Your space is ready
          <p>Make what you learn last.</p>
        </div>
      </aside>
      <div className="main-area">
        <header className="topbar">
          <span className="mobile-brand">Knowledge Freshness</span>
          <span className="topbar-eyebrow">YOUR PERSONAL LEARNING SPACE</span>
          <span className="topbar-badge">EARLY PREVIEW</span>
        </header>
        <main className="content">{children}</main>
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {sections.map(({ label, href, icon }) => (
            <Link key={href} href={href}><span aria-hidden="true">{icon}</span>{label}</Link>
          ))}
        </nav>
      </div>
    </div>
  );
}