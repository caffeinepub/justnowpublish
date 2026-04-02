import { Skeleton } from "@/components/ui/skeleton";
import type { Article } from "../backend.d";
import { ArticleCard } from "./ArticleCard";

interface CategorySectionProps {
  title: string;
  articles: Article[];
  isLoading?: boolean;
  accentColor?: string;
}

const SKELETON_KEYS = ["sk-a", "sk-b", "sk-c", "sk-d"];

export function CategorySection({
  title,
  articles,
  isLoading,
  accentColor = "var(--accent-blue)",
}: CategorySectionProps) {
  return (
    <section className="mb-12" aria-label={`${title} news section`}>
      <div className="section-heading">
        <h2
          className="text-base font-bold uppercase tracking-widest shrink-0"
          style={{ color: accentColor }}
        >
          {title}
        </h2>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SKELETON_KEYS.map((key) => (
            <div
              key={key}
              className="rounded-lg overflow-hidden"
              style={{ backgroundColor: "var(--card-bg)" }}
            >
              <Skeleton className="w-full aspect-[16/9]" />
              <div className="p-4 space-y-2">
                <Skeleton className="h-3 w-16" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-3 w-24" />
              </div>
            </div>
          ))}
        </div>
      ) : articles.length === 0 ? (
        <div
          className="text-center py-12 rounded-lg"
          style={{
            backgroundColor: "var(--card-bg)",
            color: "var(--text-muted)",
          }}
          data-ocid="article.empty_state"
        >
          <p>No articles found in this category.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {articles.slice(0, 4).map((article, i) => (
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
