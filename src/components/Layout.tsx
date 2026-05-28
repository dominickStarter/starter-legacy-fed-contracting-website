import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { company, disclaimer, navigation } from "../content/siteContent";

type LayoutProps = {
  children: React.ReactNode;
};

export function Layout({ children }: LayoutProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#f7f9fc] text-navy-900">
      <header className="sticky top-0 z-50 border-b border-steel-200 bg-white/95 text-navy-950 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <Link className="focus-ring flex shrink-0 items-center rounded" to="/" onClick={() => setOpen(false)}>
            <img className="h-12 w-auto sm:h-14" src="/brand/starter-legacy-logo.svg" alt={`${company.name} logo`} />
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-4 lg:flex">
            {navigation.map((item) => (
              <NavLink
                className={({ isActive }) =>
                  `focus-ring rounded text-sm font-semibold transition hover:text-gold-500 ${isActive ? "text-gold-500" : "text-navy-950"}`
                }
                key={item.href}
                to={item.href}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <button
            aria-expanded={open}
            aria-label="Toggle navigation"
            className="focus-ring rounded p-2 lg:hidden"
            onClick={() => setOpen((current) => !current)}
            type="button"
          >
            {open ? <X aria-hidden="true" className="h-6 w-6" /> : <Menu aria-hidden="true" className="h-6 w-6" />}
          </button>
        </div>

        {open ? (
          <nav aria-label="Mobile navigation" className="border-t border-steel-200 bg-white px-4 py-4 lg:hidden">
            <div className="mx-auto grid max-w-7xl gap-2">
              {navigation.map((item) => (
                <NavLink
                  className={({ isActive }) =>
                    `focus-ring rounded px-3 py-3 text-sm font-semibold ${isActive ? "bg-gold-100 text-navy-950" : "text-navy-950"}`
                  }
                  key={item.href}
                  onClick={() => setOpen(false)}
                  to={item.href}
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </nav>
        ) : null}
      </header>

      <main>{children}</main>

      <footer className="bg-navy-950 text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1fr_2fr] lg:px-8">
          <div>
            <div className="inline-block rounded bg-white p-3">
              <img className="h-14 w-auto" src="/brand/starter-legacy-logo.svg" alt={`${company.name} logo`} />
            </div>
            <p className="mt-2 text-sm leading-6 text-steel-200">Business readiness and setup coordination for government contracting preparation.</p>
            <div className="mt-5 space-y-1 text-sm text-steel-200">
              <p>{company.email}</p>
              <p>{company.phone}</p>
              <p>{company.location}</p>
            </div>
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-gold-400">Important disclaimer</p>
            <p className="mt-3 text-sm leading-6 text-steel-200">{disclaimer}</p>
            <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-sm text-steel-200">
              {navigation.map((item) => (
                <Link className="focus-ring rounded hover:text-gold-400" key={item.href} to={item.href}>
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
