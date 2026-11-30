
import { useEffect, useState } from "react";
import { Link } from "../router.jsx";
import Icon from "../components/Icon.jsx";
import { Reveal } from "../components/Layout.jsx";
import { PostCover } from "../components/Illustrations.jsx";
import { CTA, PageHero, SectionHead, fmtDate, useSEO } from "../components/UI.jsx";
import { POSTS, RESOURCES } from "../data/content.js";
import { SITE } from "../data/site.js";
import NotFound from "./NotFound.jsx";

const BLOGS_API = "https://ehub.teeawebs.com/api/collections/blogs/top";

// Convert API HTML descriptions into clean text for article previews.
function cleanDescription(html = "") {
  return html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/\s+/g, " ")
    .trim();
}

export function Insights() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useSEO(
    "Insights",
    "Practical thinking on visibility, trust and growth for ambitious brands, from the strategist behind TEEA Digitals."
  );

  useEffect(() => {
    const controller = new AbortController();

    async function fetchArticles() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(BLOGS_API, {
          signal: controller.signal,
          headers: {
            Accept: "application/json",
          },
        });

        if (!response.ok) {
          throw new Error(`Unable to load articles (${response.status}).`);
        }

        const data = await response.json();

        if (!data.success || !Array.isArray(data.collection)) {
          throw new Error("The articles response was not in the expected format.");
        }

        const publishedArticles = data.collection.filter(
          (article) => article.status === "published"
        );

        setArticles(publishedArticles);
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("Insights API error:", err);
          setError("We couldn't load the latest articles. Please try again.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchArticles();

    return () => controller.abort();
  }, []);

  return (
    <>
      <PageHero
        crumbs={[{ label: "Insights" }]}
        eyebrow="Insights"
        title="Insights on visibility, trust and growth"
        lead="Practical thinking for ambitious brands, from the strategist behind TEEA Digitals."
      />

      <section>
        <div className="wrap">
          <SectionHead title="Latest articles" />

          {loading && (
            <div className="insights-message">
              <span className="insights-loader" />
              <p>Loading the latest insights...</p>
            </div>
          )}

          {!loading && error && (
            <div className="insights-message insights-error">
              <Icon name="alert-circle" size={25} />
              <p>{error}</p>
              <button
                className="btn ghost dark"
                onClick={() => window.location.reload()}
              >
                Try again
              </button>
            </div>
          )}

          {!loading && !error && articles.length === 0 && (
            <div className="insights-message">
              <Icon name="book-open" size={30} />
              <h3>Nothing here just yet</h3>
              <p>We're preparing new insights. Check back soon.</p>
            </div>
          )}

          {!loading && !error && articles.length > 0 && (
            <div className="posts">
              {articles.map((article, index) => {
                const description = cleanDescription(article.description);
                const image = article.thumbnail || article.banner;
                const author = article.user?.name || SITE.founder;

                return (
                  <Reveal key={article.uuid || article.id} delay={index * 80}>
                    <Link
                      to={`https://ehub.teeawebs.com/read/blogs/${article.uuid}`}
                      className="post"
                    >
                      <div className="insight-cover">
                        {image ? (
                          <img
                            src={image}
                            alt={article.title}
                            loading={index < 2 ? "eager" : "lazy"}
                          />
                        ) : (
                          <PostCover seed={index} label="" />
                        )}
                      </div>

                      <div className="post-body">
                        <small>
                          {author} <span>·</span>{" "}
                          {fmtDate(article.created_at)}
                        </small>

                        <h3>{article.title}</h3>

                        <p>
                          {description
                            ? `${description.slice(0, 150)}${description.length > 150 ? "..." : ""}`
                            : "Explore this article for practical insights and ideas."}
                        </p>

                        <span className="more">
                          Read more <Icon name="arrow" size={15} />
                        </span>
                      </div>
                    </Link>
                  </Reveal>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <section className="tint">
        <div className="wrap">
          <SectionHead title="Resources worth bookmarking" />

          <div className="cards three">
            {RESOURCES.map((resource) => (
              <div
                key={resource.title}
                className={`card ${resource.tone}`}
              >
                <h3>{resource.title}</h3>
                <p>{resource.text}</p>
                <p>
                  <a
                    className="more"
                    href={resource.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {resource.cta} <Icon name="arrow" size={15} />
                  </a>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}

export function Post({ slug }) {
  const idx = POSTS.findIndex((p) => p.slug === slug);
  const p = POSTS[idx];

  useSEO(p?.title, p?.excerpt);

  if (!p) return <NotFound />;

  const others = POSTS.filter((x) => x.slug !== slug);

  return (
    <>
      <PageHero
        crumbs={[
          { label: "Insights", to: "/insights" },
          { label: p.category },
        ]}
        eyebrow={p.category}
        title={p.title}
      >
        <p className="byline">
          <span>By {SITE.founder}</span>
          <span>{fmtDate(p.date)}</span>
          <span><Icon name="clock" size={14} /> {p.read}</span>
        </p>
      </PageHero>

      <section>
        <div className="wrap post-layout">
          <article className="article">
            <PostCover seed={idx} label={p.title} />

            {p.body.map((b, i) => (
              <div key={i}>
                {b.h && <h2>{b.h}</h2>}
                <p>{b.p}</p>
              </div>
            ))}

            <div className="row" style={{ marginTop: 34 }}>
              <Link className="btn" to="/contact">
                Book a strategy call
              </Link>
              <Link className="btn ghost dark" to="/insights">
                Back to insights
              </Link>
            </div>
          </article>

          <aside className="side">
            <div className="side-card">
              <h3>Keep reading</h3>
              <ul className="reads">
                {others.map((other) => (
                  <li key={other.slug}>
                    <Link to={`/insights/${other.slug}`}>
                      <small>{other.category}</small>
                      {other.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
