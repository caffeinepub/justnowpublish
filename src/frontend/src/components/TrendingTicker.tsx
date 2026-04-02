import type { Article } from "../backend.d";

interface TrendingTickerProps {
  articles: Article[];
}

const DEFAULT_ITEMS = [
  {
    id: "d0",
    title: "Federal Reserve signals rate cuts as inflation falls to 2.1%",
  },
  {
    id: "d1",
    title: "Apple unveils revolutionary M4 Pro with AI Neural Engine",
  },
  { id: "d2", title: "Bitcoin surges past $120,000 on institutional demand" },
  {
    id: "d3",
    title: "Real Madrid wins Champions League 4-3 in dramatic final",
  },
  { id: "d4", title: "UN emergency climate summit convenes in Geneva" },
  { id: "d5", title: "SpaceX completes first commercial lunar cargo mission" },
];

export function TrendingTicker({ articles }: TrendingTickerProps) {
  const items =
    articles.length > 0
      ? articles.map((a) => ({ id: String(a.id), title: a.title }))
      : DEFAULT_ITEMS;

  const doubled = [...items, ...items];

  return (
    <div
      className="w-full overflow-hidden"
      style={{
        backgroundColor: "var(--ticker-bg)",
        color: "var(--ticker-text)",
      }}
      aria-label="Trending news ticker"
    >
      <div className="flex items-center h-9">
        <div
          className="flex items-center gap-2 px-3 h-full shrink-0 font-bold text-xs tracking-widest uppercase"
          style={{ backgroundColor: "#0A1322", color: "var(--ticker-bg)" }}
        >
          <span
            className="live-dot inline-block w-2 h-2 rounded-full"
            style={{ backgroundColor: "#FF5B6B" }}
          />
          LIVE
        </div>

        <div className="flex-1 overflow-hidden relative">
          <div className="ticker-track inline-flex items-center">
            {doubled.map((item, i) => (
              <span
                key={`${item.id}-${i}`}
                className="inline-flex items-center"
              >
                <span
                  className="text-xs font-semibold px-4"
                  style={{ color: "var(--ticker-text)" }}
                >
                  {item.title}
                </span>
                <span
                  className="text-xs font-bold opacity-40"
                  style={{ color: "var(--ticker-text)" }}
                >
                  |
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
