import { TrendingDown, TrendingUp } from "lucide-react";
import type { Article } from "../backend.d";
import { formatTimeAgo } from "../utils/time";

interface FinanceSectionProps {
  articles: Article[];
  isLoading?: boolean;
}

const MARKET_DATA = [
  { name: "S&P 500", value: "5,842.31", change: "+1.24%", up: true },
  { name: "NASDAQ", value: "18,431.45", change: "+1.87%", up: true },
  { name: "Bitcoin", value: "$121,408", change: "+3.52%", up: true },
  { name: "Crude Oil", value: "$82.14", change: "-0.34%", up: false },
  { name: "Gold", value: "$2,418", change: "+0.71%", up: true },
  { name: "EUR/USD", value: "1.0884", change: "-0.12%", up: false },
];

export function FinanceSection({ articles, isLoading }: FinanceSectionProps) {
  const lead = articles[0];
  const rest = articles.slice(1, 4);

  return (
    <section className="mb-12" aria-label="Finance news section">
      <div className="section-heading">
        <h2
          className="text-base font-bold uppercase tracking-widest shrink-0"
          style={{ color: "var(--market-up)" }}
        >
          Finance
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Featured article + small list */}
        <div className="lg:col-span-2 space-y-4">
          {isLoading ? (
            <div
              className="rounded-lg h-64 animate-pulse"
              style={{ backgroundColor: "var(--card-bg)" }}
            />
          ) : lead ? (
            <a
              href={lead.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="news-card block rounded-lg overflow-hidden group relative h-64"
              data-ocid="finance.item.1"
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
                  style={{ color: "var(--accent-cyan)" }}
                >
                  Finance
                </span>
                <h3
                  className="font-bold text-xl leading-tight mt-1 mb-2"
                  style={{ color: "var(--text-primary)" }}
                >
                  {lead.title}
                </h3>
                <div
                  className="flex items-center gap-2 text-xs"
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
          ) : null}

          {/* Additional finance articles */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {rest.map((article, i) => (
              <a
                key={String(article.id)}
                href={article.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="news-card block rounded-lg p-4"
                data-ocid={`finance.item.${i + 2}`}
              >
                <span
                  className="text-xs font-semibold"
                  style={{ color: "var(--accent-cyan)" }}
                >
                  Finance
                </span>
                <h4
                  className="text-sm font-bold mt-1 line-clamp-3"
                  style={{ color: "var(--text-primary)" }}
                >
                  {article.title}
                </h4>
                <div
                  className="mt-2 text-xs"
                  style={{ color: "var(--text-muted)" }}
                >
                  {formatTimeAgo(article.publishedAt)}
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Market widget */}
        <div
          className="rounded-lg p-5"
          style={{
            backgroundColor: "var(--card-bg)",
            border: "1px solid var(--border-color)",
          }}
        >
          <h3
            className="text-sm font-bold uppercase tracking-widest mb-4"
            style={{ color: "var(--text-secondary)" }}
          >
            Market Overview
          </h3>
          <div className="space-y-3">
            {MARKET_DATA.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between"
              >
                <span
                  className="text-sm font-medium"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {item.name}
                </span>
                <div className="text-right">
                  <div
                    className="text-sm font-bold"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {item.value}
                  </div>
                  <div
                    className="text-xs font-semibold flex items-center gap-0.5 justify-end"
                    style={{
                      color: item.up
                        ? "var(--market-up)"
                        : "var(--market-down)",
                    }}
                  >
                    {item.up ? (
                      <TrendingUp size={10} />
                    ) : (
                      <TrendingDown size={10} />
                    )}
                    {item.change}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div
            className="mt-4 pt-3 text-xs"
            style={{
              color: "var(--text-muted)",
              borderTop: "1px solid var(--border-color)",
            }}
          >
            Market data delayed 15 min
          </div>
        </div>
      </div>
    </section>
  );
}
