
import { useEffect, useState } from "react";
import { Link } from "../router.jsx";
import Icon from "../components/Icon.jsx";
import { Reveal } from "../components/Layout.jsx";
import { CTA, PageHero, useSEO } from "../components/UI.jsx";
import { SITE } from "../data/site.js";

const API_URL =
  "https://ehub.teeawebs.com/api/collections/course_categories/top";

const WHAT = [
  {
    icon: "book",
    title: "Practical courses",
    text: "Learn digital skills you can apply the same day.",
  },
  {
    icon: "spark",
    title: "Recorded training",
    text: "Learn at your own pace and revisit lessons any time.",
  },
  {
    icon: "pen",
    title: "Resources",
    text: "Guides and tools for creators, entrepreneurs and teams.",
  },
];

export default function Academy() {
  useSEO(
    "TEEAcademy",
    "Practical digital courses and training for creators, entrepreneurs and teams."
  );

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;

    async function fetchCategories() {
      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Unable to load categories");
        }

        const data = await response.json();

        if (active && data.success && Array.isArray(data.collection)) {
          setCategories(data.collection);
        }
      } catch (err) {
        console.error("Academy categories:", err);
        if (active) setError(true);
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchCategories();

    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <PageHero
        crumbs={[{ label: "TEEAcademy" }]}
        eyebrow="Learn with us"
        title="TEEAcademy"
        lead="Practical digital courses and training for creators, entrepreneurs and teams."
      />

      {/* INTRODUCTION */}
      <section>
        <div className="wrap">
          <Reveal className="academy">
            <div>
              <h2>Prefer to learn it yourself?</h2>
              <p>
                TEEAcademy is our home for practical digital courses,
                recorded training and resources. Learn the skills,
                apply them straight away and grow with confidence.
              </p>
            </div>

            <div>
              <a
                className="btn green"
                href={SITE.academyUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Explore TEEAcademy courses
              </a>
            </div>
          </Reveal>

          <div className="cards three" style={{ marginTop: 40 }}>
            {WHAT.map((w, i) => (
              <Reveal
                key={w.title}
                className="card feature"
                delay={i * 70}
              >
                <span className="ico">
                  <Icon name={w.icon} size={26} />
                </span>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* COURSE CATEGORIES */}
      <section className="tint academy-categories">
        <div className="wrap">

          <Reveal className="academy-category-heading">
            <span className="eyebrow dark">FIND YOUR LEARNING PATH</span>
            <h2>Explore Our Course Categories</h2>
            <p>
              Discover practical learning opportunities designed
              to help you develop new skills, unlock opportunities
              and move your ideas forward.
            </p>
        </Reveal>

          {loading ? (
            <div className="center-block" style={{ padding: "55px 0" }}>
              <p>Loading course categories...</p>
            </div>
          ) : error ? (
            <div className="center-block" style={{ padding: "45px 0" }}>
              <p>
                We're having trouble loading our course categories.
                Please visit TEEAcademy to explore available courses.
              </p>
              <a
                className="btn green"
                href={SITE.academyUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit TEEAcademy
              </a>
            </div>
          ) : categories.length > 0 ? (
            <>
              <div className="cards three" style={{ marginTop: 40 }}>
                {categories.map((category, i) => (
                  <Reveal
                    key={category.id}
                    className="card feature academy-category-card"
                    delay={i * 70}
                  >
                    {category.thumbnail ? (
                      <div className="academy-category-image">
                        <img
                          src={category.thumbnail}
                          alt={category.title}
                          loading="lazy"
                        />
                      </div>
                    ) : (
                      <div className="academy-category-placeholder">
                        <Icon
                          name={category.icon || "book"}
                          size={34}
                        />
                      </div>
                    )}

                    <div className="academy-category-content">
                      <div className="academy-category-meta">
                        <span>
                          <Icon name="book" size={14} />
                          {category.courses_count}{" "}
                          {category.courses_count === 1 ? "Course" : "Courses"}
                        </span>
                      </div>

                      <h3>{category.title}</h3>

                      <p>
                        {category.description ||
                          "Explore practical courses and develop valuable new skills."}
                      </p>

                      <a
                        className="academy-category-link"
                        href={SITE.academyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Explore category
                        <Icon name="arrow-right" size={16} />
                      </a>
                    </div>
                  </Reveal>
                ))}
              </div>

              <Reveal className="center-block" style={{ marginTop: 45 }}>
                <a
                  className="btn green"
                  href={SITE.academyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Browse all courses
                  <Icon name="arrow-right" size={17} />
                </a>
              </Reveal>
            </>
          ) : (
            <div className="center-block" style={{ padding: "45px 0" }}>
              <p>New course categories are coming soon.</p>
            </div>
          )}
        </div>
      </section>

      {/* CORPORATE TRAINING */}
      <section className="tint">
        <div className="wrap center-block">
          <h2>Need training for your whole team?</h2>
          <p className="sub">
            Ask us about corporate workshops.
          </p>
          <Link className="btn" to="/contact?topic=training">
            Enquire about team training
          </Link>
        </div>
      </section>

      <CTA />
    </>
  );
}

