(function () {
  var content = window.ES_BLOG;
  var main = document.getElementById("main");
  if (!content || !main) return;

  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (character) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }[character];
    });
  }

  function articleById(id) {
    return content.articles.filter(function (article) { return article.id === id; })[0] || null;
  }

  function articleUrl(article) {
    return "blog.html?article=" + encodeURIComponent(article.id);
  }

  function cover(article) {
    return '<figure class="blog-cover-frame"><img class="blog-cover" src="' + escapeHtml(article.coverImage) +
      '" alt="' + escapeHtml(article.imageAlt) + '" width="1200" height="675" loading="lazy">' +
      "<figcaption>Photo: Unsplash</figcaption></figure>";
  }

  function formatDate(date) {
    var parsed = new Date(date + "T00:00:00");
    return new Intl.DateTimeFormat("en", { year: "numeric", month: "long", day: "numeric" }).format(parsed);
  }

  function card(article) {
    return '<a class="blog-card" href="' + escapeHtml(articleUrl(article)) + '">' +
      cover(article) +
      '<p class="blog-category">' + escapeHtml(article.category) + "</p>" +
      "<h3>" + escapeHtml(article.title) + "</h3>" +
      "<p>" + escapeHtml(article.introduction) + "</p>" +
      '<p class="blog-date">' + escapeHtml(formatDate(article.publishedAt)) + "</p></a>";
  }

  function heading() {
    return '<header class="blog-heading"><p class="blog-kicker">ES International</p>' +
      "<h1>Blog</h1>" +
      '<p class="blog-intro">Ideas and perspectives on leadership, citizenship, global trends, work, education and society.</p></header>';
  }

  function featured(article) {
    return '<section class="blog-featured" aria-labelledby="featured-title">' +
      cover(article) +
      '<div><p class="blog-kicker">Featured article</p>' +
      '<p class="blog-category">' + escapeHtml(article.category) + "</p>" +
      '<h2 id="featured-title">' + escapeHtml(article.title) + "</h2>" +
      "<p>" + escapeHtml(article.introduction) + "</p>" +
      '<p class="blog-byline">ES International editorial note · ' + escapeHtml(formatDate(article.publishedAt)) +
      " · Source: " + escapeHtml(article.sourcePublisher) + "</p>" +
      '<a class="blog-link" href="' + escapeHtml(articleUrl(article)) + '">Read article</a></div></section>';
  }

  function listing(category) {
    var filtered = content.articles.slice().sort(function (first, second) {
      return second.publishedAt.localeCompare(first.publishedAt);
    }).filter(function (article) {
      return !category || article.category === category;
    });
    var options = '<option value="">All topics</option>' + content.categories.map(function (name) {
      return '<option value="' + escapeHtml(name) + '"' + (category === name ? " selected" : "") + ">" + escapeHtml(name) + "</option>";
    }).join("");
    return '<section class="blog-listing" aria-labelledby="article-list-title">' +
      '<div class="blog-listing-head"><h2 id="article-list-title">Latest articles</h2>' +
      '<label class="blog-filter" for="blog-category">Filter by topic' +
      '<select id="blog-category" name="category">' + options + "</select></label></div>" +
      (filtered.length
        ? '<div class="blog-grid">' + filtered.map(card).join("") + "</div>"
        : '<p class="blog-empty">There are no articles in this topic yet.</p>') +
      "</section>";
  }

  function home(category) {
    var featuredArticle = articleById(content.featured);
    return heading() + (featuredArticle ? featured(featuredArticle) : "") + listing(category);
  }

  function detail(article) {
    var related = content.articles.filter(function (candidate) {
      return candidate.id !== article.id && candidate.category === article.category;
    }).slice(0, 3);
    return '<header class="blog-heading"><p class="blog-kicker">ES International Blog</p></header>' +
      '<article class="blog-article">' +
      '<a class="blog-kicker" href="blog.html">All articles</a>' +
      '<p class="blog-category">' + escapeHtml(article.category) + "</p>" +
      "<h1>" + escapeHtml(article.title) + "</h1>" +
      '<p class="blog-byline">ES International editorial note · ' + escapeHtml(formatDate(article.publishedAt)) + "</p>" +
      cover(article) +
      '<p class="blog-intro">' + escapeHtml(article.introduction) + "</p>" +
      '<div class="blog-copy">' + article.content.map(function (paragraph) {
        return "<p>" + escapeHtml(paragraph) + "</p>";
      }).join("") + "</div>" +
      '<aside class="blog-source"><p><strong>Original source:</strong> ' + escapeHtml(article.sourcePublisher) +
      " · " + escapeHtml(article.sourceType) + " · " + escapeHtml(article.sourceAccess) + "</p>" +
      '<p>This ES International editorial note introduces an external work. The original material is by ' +
      escapeHtml(article.sourcePublisher) + " and is available from its publisher.</p>" +
      '<p><a href="' + escapeHtml(article.sourceUrl) + '" target="_blank" rel="noopener noreferrer">' +
      escapeHtml(article.sourceAction) + " the original source</a></p></aside>" +
      (related.length
        ? '<section class="blog-related"><h2>Related articles</h2><ul>' + related.map(function (candidate) {
          return '<li><a href="' + escapeHtml(articleUrl(candidate)) + '">' + escapeHtml(candidate.title) + "</a></li>";
        }).join("") + "</ul></section>"
        : "") +
      "</article>";
  }

  var params = new URLSearchParams(window.location.search);
  var currentArticle = articleById(params.get("article"));
  var currentCategory = content.categories.indexOf(params.get("category")) !== -1 ? params.get("category") : "";
  main.innerHTML = currentArticle ? detail(currentArticle) : home(currentCategory);
  if (currentArticle) document.title = currentArticle.title + " - ES International Blog";

  var categorySelect = document.getElementById("blog-category");
  if (categorySelect) {
    categorySelect.addEventListener("change", function () {
      var query = new URLSearchParams();
      if (categorySelect.value) query.set("category", categorySelect.value);
      window.location.href = "blog.html" + (query.toString() ? "?" + query.toString() : "");
    });
  }
})();
