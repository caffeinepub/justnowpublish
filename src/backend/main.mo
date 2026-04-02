import Nat "mo:core/Nat";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Iter "mo:core/Iter";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import List "mo:core/List";
import Map "mo:core/Map";

actor {
  type Article = {
    id : Nat;
    title : Text;
    snippet : Text;
    category : Text;
    imageUrl : Text;
    source : Text;
    sourceUrl : Text;
    publishedAt : Int;
    isBreaking : Bool;
    isTrending : Bool;
  };

  module Article {
    public func compare(article1 : Article, article2 : Article) : Order.Order {
      Int.compare(article1.publishedAt, article2.publishedAt);
    };
  };

  // Store articles in persistent Map
  let articles = Map.empty<Nat, Article>();

  var articleId = 0;

  func toArticleArray() : [Article] {
    articles.values().toArray();
  };

  public query ({ caller }) func getAllArticles() : async [Article] {
    toArticleArray().sort();
  };

  public query ({ caller }) func getArticle(id : Nat) : async Article {
    switch (articles.get(id)) {
      case (null) { Runtime.trap("Article does not exist") };
      case (?article) { article };
    };
  };

  public query ({ caller }) func getArticlesByCategory(category : Text) : async [Article] {
    toArticleArray().filter(func(article) { article.category == category }).sort();
  };

  public query ({ caller }) func getBreakingNews() : async [Article] {
    toArticleArray().filter(func(article) { article.isBreaking }).sort();
  };

  public query ({ caller }) func getTrendingArticles() : async [Article] {
    toArticleArray().filter(func(article) { article.isTrending }).sort();
  };

  public query ({ caller }) func searchArticles(keyword : Text) : async [Article] {
    let lowercaseKeyword = keyword.toLower();
    toArticleArray().filter(
      func(article) {
        article.title.toLower().contains(#text lowercaseKeyword) or article.snippet.toLower().contains(#text lowercaseKeyword);
      }
    ).sort();
  };

  public shared ({ caller }) func addArticle(
    title : Text,
    snippet : Text,
    category : Text,
    imageUrl : Text,
    source : Text,
    sourceUrl : Text,
    publishedAt : Int,
    isBreaking : Bool,
    isTrending : Bool,
  ) : async Nat {
    let id = articleId;
    let article : Article = {
      id;
      title;
      snippet;
      category;
      imageUrl;
      source;
      sourceUrl;
      publishedAt;
      isBreaking;
      isTrending;
    };
    articles.add(id, article);
    articleId += 1;
    id;
  };

  public shared ({ caller }) func updateArticle(id : Nat, article : Article) : async () {
    if (not articles.containsKey(id)) { Runtime.trap("Article does not exist") };
    articles.add(id, article);
  };

  public shared ({ caller }) func deleteArticle(id : Nat) : async () {
    if (not articles.containsKey(id)) { Runtime.trap("Article does not exist") };
    articles.remove(id);
  };

  public shared ({ caller }) func seedArticles() : async () {
    let seedArticles = List.empty<Article>();

    seedArticles.add({
      id = 0;
      title = "IC Announces Major Upgrade";
      snippet = "The Internet Computer platform has rolled out a significant update, enhancing scalability and security.";
      category = "Tech";
      imageUrl = "https://example.com/ic-upgrade.jpg";
      source = "TechCrunch";
      sourceUrl = "https://example.com/ic-upgrade";
      publishedAt = Time.now();
      isBreaking = true;
      isTrending = true;
    });

    seedArticles.add({
      id = 1;
      title = "Global Markets Rally";
      snippet = "Stock markets worldwide saw a surge today, driven by positive economic indicators.";
      category = "Finance";
      imageUrl = "https://example.com/markets-rally.jpg";
      source = "Bloomberg";
      sourceUrl = "https://example.com/markets-rally";
      publishedAt = Time.now();
      isBreaking = false;
      isTrending = true;
    });

    seedArticles.add({
      id = 2;
      title = "New AI Model Released";
      snippet = "A new artificial intelligence model promises to revolutionize natural language processing.";
      category = "Tech";
      imageUrl = "https://example.com/ai-model.jpg";
      source = "Wired";
      sourceUrl = "https://example.com/ai-model";
      publishedAt = Time.now();
      isBreaking = false;
      isTrending = true;
    });

    seedArticles.add({
      id = 3;
      title = "Government Unveils Climate Plan";
      snippet = "A comprehensive new climate plan aims to reduce emissions by 50% over the next decade.";
      category = "Politics";
      imageUrl = "https://example.com/climate-plan.jpg";
      source = "Reuters";
      sourceUrl = "https://example.com/climate-plan";
      publishedAt = Time.now();
      isBreaking = true;
      isTrending = false;
    });

    seedArticles.add({
      id = 4;
      title = "Championship Finals Tonight";
      snippet = "The highly anticipated championship finals will take place tonight at 8 PM.";
      category = "Sports";
      imageUrl = "https://example.com/championship.jpg";
      source = "ESPN";
      sourceUrl = "https://example.com/championship";
      publishedAt = Time.now();
      isBreaking = false;
      isTrending = true;
    });

    seedArticles.add({
      id = 5;
      title = "Art Exhibition Opens";
      snippet = "A new art exhibition featuring contemporary artists has opened downtown.";
      category = "Culture";
      imageUrl = "https://example.com/art-exhibition.jpg";
      source = "NY Times";
      sourceUrl = "https://example.com/art-exhibition";
      publishedAt = Time.now();
      isBreaking = false;
      isTrending = false;
    });

    seedArticles.add({
      id = 6;
      title = "SpaceX Launch Successful";
      snippet = "SpaceX has successfully launched its latest mission, marking another milestone in space exploration.";
      category = "World";
      imageUrl = "https://example.com/spacex-launch.jpg";
      source = "CNN";
      sourceUrl = "https://example.com/spacex-launch";
      publishedAt = Time.now();
      isBreaking = true;
      isTrending = false;
    });

    seedArticles.add({
      id = 7;
      title = "Cryptocurrency Market Update";
      snippet = "The cryptocurrency market experienced significant volatility today.";
      category = "Finance";
      imageUrl = "https://example.com/crypto-update.jpg";
      source = "Coindesk";
      sourceUrl = "https://example.com/crypto-update";
      publishedAt = Time.now();
      isBreaking = false;
      isTrending = true;
    });

    let seededArticles = seedArticles.toArray();
    for (article in seededArticles.values()) {
      articles.add(article.id, article);
    };
    articleId := seededArticles.size();
  };
};
