import { Toaster } from "@/components/ui/sonner";
import { useEffect, useState } from "react";
import type { Article } from "./backend.d";
import { CategorySection } from "./components/CategorySection";
import { FinanceSection } from "./components/FinanceSection";
import { HeroSection } from "./components/HeroSection";
import { Navbar } from "./components/Navbar";
import { NewsletterFooter } from "./components/NewsletterFooter";
import { SearchResults } from "./components/SearchResults";
import { SportsSection } from "./components/SportsSection";
import { TrendingTicker } from "./components/TrendingTicker";
import { WorldNewsList } from "./components/WorldNewsList";
import {
  getSampleBreaking,
  getSampleByCategory,
  getSampleTrending,
  sampleArticles,
  searchSample,
} from "./data/sampleArticles";
import { useActor } from "./hooks/useActor";
import {
  useAllArticles,
  useArticlesByCategory,
  useBreakingNews,
  useSearchArticles,
  useTrendingArticles,
} from "./hooks/useQueries";

function useSeeded() {
  const { actor, isFetching } = useActor();
  const [seeded, setSeeded] = useState(false);

  useEffect(() => {
    if (!actor || isFetching || seeded) return;
    actor
      .seedArticles()
      .then(() => setSeeded(true))
      .catch(() => setSeeded(true));
  }, [actor, isFetching, seeded]);
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState("HOME");
  const [searchQuery, setSearchQuery] = useState("");

  useSeeded();

  const { data: backendBreaking, isLoading: breakingLoading } =
    useBreakingNews();
  const { data: backendTrending, isLoading: trendingLoading } =
    useTrendingArticles();
  const { data: backendTech, isLoading: techLoading } =
    useArticlesByCategory("Tech");
  const { data: backendFinance, isLoading: financeLoading } =
    useArticlesByCategory("Finance");
  const { data: backendWorld, isLoading: worldLoading } =
    useArticlesByCategory("World");
  const { data: backendSports, isLoading: sportsLoading } =
    useArticlesByCategory("Sports");
  const { data: backendAll } = useAllArticles();
  const { data: backendSearch, isLoading: searchLoading } =
    useSearchArticles(searchQuery);

  function mergeWithSample(
    backend: Article[] | undefined,
    sample: Article[],
  ): Article[] {
    if (backend && backend.length > 0) return backend;
    return sample;
  }

  const breaking = mergeWithSample(backendBreaking, getSampleBreaking());
  const trending = mergeWithSample(backendTrending, getSampleTrending());
  const techArticles = mergeWithSample(
    backendTech,
    getSampleByCategory("Tech"),
  );
  const financeArticles = mergeWithSample(
    backendFinance,
    getSampleByCategory("Finance"),
  );
  const worldArticles = mergeWithSample(
    backendWorld,
    getSampleByCategory("World"),
  );
  const sportsArticles = mergeWithSample(
    backendSports,
    getSampleByCategory("Sports"),
  );
  const searchResults = mergeWithSample(
    backendSearch,
    searchQuery ? searchSample(searchQuery) : [],
  );

  function getFilteredArticles(): Article[] {
    if (activeCategory === "HOME") return [];
    const cat =
      activeCategory.charAt(0).toUpperCase() +
      activeCategory.slice(1).toLowerCase();
    const backend = backendAll?.filter(
      (a) => a.category.toLowerCase() === cat.toLowerCase(),
    );
    return mergeWithSample(
      backend,
      sampleArticles.filter(
        (a) => a.category.toLowerCase() === cat.toLowerCase(),
      ),
    );
  }

  const isSingleCategory = activeCategory !== "HOME";
  const singleCategoryArticles = isSingleCategory ? getFilteredArticles() : [];
  const isLoading = breakingLoading || trendingLoading;

  return (
    <div className="min-h-screen flex flex-col">
      <TrendingTicker articles={trending} />
      <Navbar
        activeCategory={activeCategory}
        onCategoryChange={(cat) => {
          setActiveCategory(cat);
          setSearchQuery("");
        }}
        onSearch={setSearchQuery}
        searchQuery={searchQuery}
      />

      <main className="flex-1 max-w-[1200px] mx-auto w-full px-4 md:px-6 py-8">
        {searchQuery.trim() && (
          <SearchResults
            query={searchQuery}
            articles={searchResults}
            isLoading={searchLoading}
          />
        )}

        {isSingleCategory && !searchQuery && (
          <CategorySection
            title={activeCategory}
            articles={singleCategoryArticles}
            isLoading={isLoading}
          />
        )}

        {!isSingleCategory && !searchQuery && (
          <>
            <HeroSection breakingArticles={breaking} />

            <CategorySection
              title="Just Now · Tech"
              articles={techArticles}
              isLoading={techLoading}
              accentColor="var(--accent-cyan)"
            />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
              <div className="lg:col-span-2">
                <WorldNewsList
                  articles={worldArticles}
                  isLoading={worldLoading}
                />
              </div>
              <div>
                <FinanceSection
                  articles={financeArticles}
                  isLoading={financeLoading}
                />
              </div>
            </div>

            <SportsSection
              articles={sportsArticles}
              isLoading={sportsLoading}
            />

            <CategorySection
              title="Trending Now"
              articles={trending.slice(0, 4)}
              isLoading={trendingLoading}
              accentColor="#F2D35C"
            />
          </>
        )}
      </main>

      <NewsletterFooter />
      <Toaster />
    </div>
  );
}
