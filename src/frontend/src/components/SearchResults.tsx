import { Search } from "lucide-react";
import type { Article } from "../backend.d";
import { ArticleCard } from "./ArticleCard";

interface SearchResultsProps {
  query: string;
  articles: Article[];
  isLoading?: boolean;
}

export function SearchResults({
  query,
  articles,
  isLoading,
}: SearchResultsProps) {
  if (!query.trim()) return null;

  return (
    <section
      className="mb-12"
      aria-label="Search results"
      data-ocid="search.panel"
    >
      <div className="section-heading">
        <h2
          className="text-base font-bold uppercase tracking-widest shrink-0"
          style={{ color: "var(--accent-blue)" }}
        >
          Search: "{query}"
        </h2>
      </div>

      {isLoading ? (
        <div
          className="text-center py-8"
          style={{ color: "var(--text-muted)" }}
          data-ocid="search.loading_state"
        >
          Searching...
        </div>
      ) : articles.length === 0 ? (
        <div
          className="flex flex-col items-center py-16 gap-4 rounded-lg"
          style={{
            backgroundColor: "var(--card-bg)",
            color: "var(--text-muted)",
          }}
          data-ocid="search.empty_state"
        >
          <Search size={40} />
          <p>No results found for "{query}"</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {articles.slice(0, 8).map((article, i) => (
            <ArticleCard
              key={String(article.id)}
              article={article}
              index={i + 1}
            />
          ))}
        </div>
      )}
    </section>
  );
}
