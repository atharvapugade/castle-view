import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

export default function PageHeader({
  badge,
  title,
  description,
  breadcrumbs = [],
}) {
  return (
    <section className="relative pt-32 pb-16 lg:pt-36 lg:pb-20 bg-navy-900 text-white overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,155,53,0.16),transparent_55%)]" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs text-ivory/70 mb-6 flex-wrap"
          >
            <Link href="/" className="inline-flex items-center gap-1 hover:text-gold-400">
              <Home className="w-3.5 h-3.5" />
              Home
            </Link>
            {breadcrumbs.map((crumb, idx) => (
              <span key={crumb.label} className="inline-flex items-center gap-2">
                <ChevronRight className="w-3.5 h-3.5 opacity-50" />
                {crumb.href && idx < breadcrumbs.length - 1 ? (
                  <Link href={crumb.href} className="hover:text-gold-400">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-gold-400 font-medium">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        {badge && (
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-gold-400 mb-3">
            {badge}
          </span>
        )}
        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white max-w-3xl mb-4">
          {title}
        </h1>
        {description && (
          <p className="text-ivory/85 text-base sm:text-lg max-w-2xl leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
