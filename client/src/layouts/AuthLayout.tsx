import { Link } from "react-router";
import type { ReactNode } from "react";
import "./AuthLayout.css";

type AuthLayoutProps = {
  children: ReactNode;
};

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <main className="auth-page">
      <section className="auth-panel">
        <Link className="auth-logo" to="/" aria-label="Hira homepage">
          Hira<span>.</span>
        </Link>
        {children}
        <Link className="auth-back" to="/">← Back to homepage</Link>
      </section>
    </main>
  );
}
