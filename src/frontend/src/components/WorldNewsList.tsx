import { Skeleton } from "@/components/ui/skeleton";
import type { Article } from "../backend.d";
import { formatTimeAgo } from "../utils/time";

interface WorldNewsListProps {
  articles: Article[];
  isLoading?: boolean;
}

const SKELETON_KEYS = ["sk-a", "sk-b", "sk-c", "sk-d"];

function WorldNewsItem({
  article,
  index,
}: { article: Article; index: number }) {
  return (
    <a
      href={article.sourceUrl || "/"}
      target="_blank"
      rel="noopener noreferrer"
      className="flex gap-3 p-3 rounded-lg transition-colors group"
      data-ocid={`world.item.${index}`}
    >
      <div
        className="flex-shrink-0 w-20 h-16 rounded overflow-hidden"
        style={{ backgroundColor: "var(--card-bg)" }}
      >
        <img
          src={
            article.imageUrl ||
            `https://picsum.photos/seed/${article.id}/160/120`
          }
          alt={article.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          loading="lazy"
        />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span
            className="text-xs font-semibold"
            style={{ color: "var(--accent-cyan)" }}
          >
            {article.category}
          </span>
        </div>
        <h4
          className="text-sm font-semibold leading-snug line-clamp-2 transition-colors group-hover:text-[var(--accent-blue)]"
          style={{ color: "var(--text-primary)" }}
        >
          {article.title}
        </h4>
        <div
          className="flex items-center gap-2 mt-1 text-xs"
          style={{ color: "var(--text-muted)" }}
        >
          <span>{article.source}</span>
          <span>·</span>
          <span>{formatTimeAgo(article.publishedAt)}</span>
        </div>
      </div>
    </a>
  );
}

export function WorldNewsList({ articles, isLoading }: WorldNewsListProps) {
  return (
    <section className="mb-12" aria-label="World news list">
      <div className="section-heading">
        <h2
          className="text-base font-bold uppercase tracking-widest shrink-0"
          style={{ color: "var(--accent-blue)" }}
        >
          World News
        </h2>
      </div>

      <div
        className="rounded-lg overflow-hidden divide-y divide-[var(--border-color)]"
        style={{ backgroundColor: "var(--card-bg)" }}
      >
        {isLoading ? (
          SKELETON_KEYS.map((key) => (
            <div key={key} className="flex gap-3 p-3">
              <Skeleton className="w-20 h-16 rounded flex-shrink-0" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-3 w-16" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-3 w-24" />
              </div>
            </div>
          ))
        ) : articles.length === 0 ? (
          <div
            className="text-center py-8"
            style={{ color: "var(--text-muted)" }}
            data-ocid="world.empty_state"
          >
            No world news articles found.
          </div>
        ) : (
          articles
            .slice(0, 5)
            .map((article, i) => (
              <WorldNewsItem
                key={String(article.id)}
                article={article}
                index={i + 1}
              />
            ))
        )}
      </div>
    </section>
  );
}
