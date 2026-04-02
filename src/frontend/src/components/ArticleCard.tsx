import type { Article } from "../backend.d";
import { formatTimeAgo } from "../utils/time";

interface ArticleCardProps {
  article: Article;
  index: number;
}

export function ArticleCard({ article, index }: ArticleCardProps) {
  return (
    <a
      href={article.sourceUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="news-card block rounded-lg overflow-hidden group"
      data-ocid={`article.item.${index}`}
    >
      <div className="aspect-[16/9] overflow-hidden">
        <img
          src={
            article.imageUrl ||
            `https://picsum.photos/seed/${article.id}/600/340`
          }
          alt={article.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
      </div>
      <div className="p-4">
        <div className="flex items-center gap-2 mb-2">
          <span
            className="text-xs font-semibold uppercase tracking-wide"
            style={{ color: "var(--accent-cyan)" }}
          >
            {article.category}
          </span>
        </div>
        <h3
          className="font-bold text-base leading-snug mb-2 line-clamp-2"
          style={{ color: "var(--text-primary)" }}
        >
          {article.title}
        </h3>
        <p
          className="text-sm line-clamp-2 mb-3"
          style={{ color: "var(--text-secondary)" }}
        >
          {article.snippet}
        </p>
        <div
          className="flex items-center gap-2 text-xs"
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
