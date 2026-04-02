import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Article {
    id: bigint;
    title: string;
    source: string;
    publishedAt: bigint;
    isBreaking: boolean;
    snippet: string;
    sourceUrl: string;
    imageUrl: string;
    category: string;
    isTrending: boolean;
}
export interface backendInterface {
    addArticle(title: string, snippet: string, category: string, imageUrl: string, source: string, sourceUrl: string, publishedAt: bigint, isBreaking: boolean, isTrending: boolean): Promise<bigint>;
    deleteArticle(id: bigint): Promise<void>;
    getAllArticles(): Promise<Array<Article>>;
    getArticle(id: bigint): Promise<Article>;
    getArticlesByCategory(category: string): Promise<Array<Article>>;
    getBreakingNews(): Promise<Array<Article>>;
    getTrendingArticles(): Promise<Array<Article>>;
    searchArticles(keyword: string): Promise<Array<Article>>;
    seedArticles(): Promise<void>;
    updateArticle(id: bigint, article: Article): Promise<void>;
}
