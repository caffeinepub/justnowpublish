import type { Article } from "../backend.d";
import { formatTimeAgo } from "../utils/time";

interface HeroSectionProps {
  breakingArticles: Article[];
}

const PLACEHOLDER_KEYS = ["ph-a", "ph-b", "ph-c", "ph-d"];

function HeroCard({ article }: { article: Article }) {
  return (
    <a
      href={article.sourceUrl || "/"}
      target="_blank"
      rel="noopener noreferrer"
      className="news-card block rounded-lg overflow-hidden relative group h-[380px] md:h-[480px]"
    >
      <img
        src={
          article.imageUrl || `https://picsum.photos/seed/${article.id}/800/500`
        }
        alt={article.title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        loading="lazy"
      />
      <div className="img-overlay absolute inset-0" />
      <div className="absolute bottom-0 left-0 right-0 p-5">
        <div className="flex items-center gap-2 mb-3">
          {article.isBreaking && (
            <span
              className="text-xs font-bold px-2 py-0.5 rounded uppercase tracking-wider"
              style={{
                backgroundColor: "var(--breaking-bg)",
                color: "var(--breaking-text)",
              }}
            >
              Breaking News
            </span>
          )}
          <span
            className="text-xs font-semibold"
            style={{ color: "var(--accent-cyan)" }}
          >
            {article.category}
          </span>
        </div>
        <h2
          className="font-bold leading-tight mb-2 text-2xl md:text-3xl"
          style={{ color: "var(--text-primary)" }}
        >
          {article.title}
        </h2>
        <p
          className="text-sm line-clamp-2 mb-3"
          style={{ color: "var(--text-secondary)" }}
        >
          {article.snippet}
        </p>
        <div
          className="flex items-center gap-3 text-xs"
          style={{ color: "var(--text-muted)" }}
        >
          <span
            className="font-semibold"
            style={{ color: "var(--accent-blue)" }}
          >
            {article.source}
          </span>
          <span>·</span>
          <span>{formatTimeAgo(article.publishedAt)}</span>
        </div>
      </div>
    </a>
  );
}

function SmallHeroCard({ article }: { article: Article }) {
  return (
    <a
      href={article.sourceUrl || "/"}
      target="_blank"
      rel="noopener noreferrer"
      className="news-card block rounded-lg overflow-hidden relative group h-[180px] md:h-[228px]"
    >
      <img
        src={
          article.imageUrl || `https://picsum.photos/seed/${article.id}/400/280`
        }
        alt={article.title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        loading="lazy"
      />
      <div className="img-overlay absolute inset-0" />
      <div className="absolute bottom-0 left-0 right-0 p-3">
        <div className="flex items-center gap-1.5 mb-1.5">
          <span
            className="text-xs font-semibold"
            style={{ color: "var(--accent-cyan)" }}
          >
            {article.category}
          </span>
        </div>
        <h3
          className="font-bold text-sm leading-snug line-clamp-2"
          style={{ color: "var(--text-primary)" }}
        >
          {article.title}
        </h3>
        <div className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>
          {formatTimeAgo(article.publishedAt)}
        </div>
      </div>
    </a>
  );
}

export function HeroSection({ breakingArticles }: HeroSectionProps) {
  const [lead, ...rest] = breakingArticles;
  const secondary = rest.slice(0, 4);

  if (!lead) return null;

  return (
    <section className="mb-10" aria-label="Breaking news hero">
      <div className="section-heading">
        <span
          className="text-xs font-bold px-2 py-0.5 rounded uppercase tracking-widest"
          style={{
            backgroundColor: "var(--breaking-bg)",
            color: "var(--breaking-text)",
          }}
        >
          Breaking
        </span>
        <span
          className="text-sm font-bold uppercase tracking-widest"
          style={{ color: "var(--text-primary)" }}
        >
          Top Stories
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <div className="md:col-span-3">
          <HeroCard article={lead} />
        </div>

        <div className="md:col-span-2 grid grid-cols-2 gap-4">
          {secondary.length > 0
            ? secondary.map((article) => (
                <SmallHeroCard key={String(article.id)} article={article} />
              ))
            : PLACEHOLDER_KEYS.map((key) => (
                <div
                  key={key}
                  className="rounded-lg h-[180px] md:h-[228px] animate-pulse"
                  style={{ backgroundColor: "var(--card-bg)" }}
                />
              ))}
        </div>
      </div>
    </section>
  );
}
