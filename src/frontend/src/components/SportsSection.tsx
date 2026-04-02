import type { Article } from "../backend.d";
import { formatTimeAgo } from "../utils/time";
import { ArticleCard } from "./ArticleCard";

interface SportsSectionProps {
  articles: Article[];
  isLoading?: boolean;
}

export function SportsSection({ articles, isLoading }: SportsSectionProps) {
  const lead = articles[0];
  const rest = articles.slice(1, 4);

  return (
    <section className="mb-12" aria-label="Sports news section">
      <div className="section-heading">
        <h2
          className="text-base font-bold uppercase tracking-widest shrink-0"
          style={{ color: "#FF5B6B" }}
        >
          Sports
        </h2>
      </div>

      {isLoading ? (
        <div
          className="rounded-lg h-64 animate-pulse"
          style={{ backgroundColor: "var(--card-bg)" }}
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
          {/* Wide featured card */}
          {lead && (
            <a
              href={lead.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="lg:col-span-3 news-card block rounded-lg overflow-hidden relative group h-64"
              data-ocid="sports.item.1"
            >
              <img
                src={lead.imageUrl}
                alt={lead.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="img-overlay absolute inset-0" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <span
                  className="text-xs font-semibold"
                  style={{ color: "#FF5B6B" }}
                >
                  Sports
                </span>
                <h3
                  className="font-bold text-xl leading-tight mt-1 mb-2"
                  style={{ color: "var(--text-primary)" }}
                >
                  {lead.title}
                </h3>
                <p
                  className="text-sm line-clamp-2"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {lead.snippet}
                </p>
                <div
                  className="flex items-center gap-2 mt-2 text-xs"
                  style={{ color: "var(--text-muted)" }}
                >
                  <span style={{ color: "var(--accent-blue)" }}>
                    {lead.source}
                  </span>
                  <span>·</span>
                  <span>{formatTimeAgo(lead.publishedAt)}</span>
                </div>
              </div>
            </a>
          )}

          {/* Right column cards */}
          <div className="lg:col-span-2 grid grid-cols-1 gap-4">
            {rest.map((article, i) => (
              <ArticleCard
                key={String(article.id)}
                article={article}
                index={i + 2}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
