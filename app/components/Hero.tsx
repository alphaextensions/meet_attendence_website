const CHROME_URL =
  "https://chromewebstore.google.com/detail/trackr-meet-attendance-tr/kpoenffbfhbnabeibidmmiagjmopeajk";

export default function Hero() {
  return (
    <header className="hero">
      <div className="wrap hero-grid">
        <div>
          <span className="eyebrow">free, forever · no sign-up</span>
          <h1>
            Finally, attendance{" "}
            <span className="underline">
              takes itself.
              <svg viewBox="0 0 200 12" preserveAspectRatio="none">
                <path
                  d="M2 8 Q 50 2, 100 6 T 198 5"
                  stroke="currentColor"
                  strokeWidth="3"
                  fill="none"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <br />
            <em>You teach.</em> <em>You coach.</em> <em>You lead.</em>
          </h1>
          <p className="lede">
            Trackr is a tiny browser add-on that quietly notes who showed up
            to your Google Meet — when they joined, when they left, who was
            late, who&apos;s been slipping. So you can stop chasing names and
            get back to your people.
          </p>
          <div className="hero-cta">
            <a
              className="btn btn-marker"
              href={CHROME_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Add to Chrome — free →
            </a>
            <a className="btn btn-ghost" href="#stories">
              See how teachers use it
            </a>
          </div>
          <div className="hero-mini">
            <span>
              <span className="star">★</span> Loved by 12k+ educators
            </span>
            <span>
              <span className="star">★</span> Works in 17 languages
            </span>
            <span>
              <span className="star">★</span> Zero setup
            </span>
          </div>
        </div>

        <div style={{ position: "relative" }}>
          <div className="clipboard">
            <div className="clip-head">
              <div className="title">Tuesday Cohort</div>
              <div className="date">Apr 22 · 9am</div>
            </div>

            <div className="clip-row">
              <div className="tick checked"></div>
              <div className="clip-name">
                Maya Patel <small>joined right on time</small>
              </div>
              <div className="clip-time">9:00</div>
            </div>
            <div className="clip-row">
              <div className="tick checked"></div>
              <div className="clip-name">
                Jaden Brooks <small>full session</small>
              </div>
              <div className="clip-time">9:00</div>
            </div>
            <div className="clip-row">
              <div className="tick late"></div>
              <div className="clip-name">
                Sofia Reyes <small>4 mins late, again</small>
              </div>
              <div className="clip-time late">9:04</div>
            </div>
            <div className="clip-row">
              <div className="tick checked"></div>
              <div className="clip-name">
                Amir Khalil <small>came back from break</small>
              </div>
              <div className="clip-time">9:00 · rejoin</div>
            </div>
            <div className="clip-row">
              <div className="tick absent"></div>
              <div
                className="clip-name"
                style={{ opacity: 0.7, textDecoration: "line-through" }}
              >
                Olivia Tan
              </div>
              <div className="clip-time absent">absent</div>
            </div>
            <div className="clip-row">
              <div className="tick checked"></div>
              <div className="clip-name">
                Ravi Sharma <small>quiet but here</small>
              </div>
              <div className="clip-time">9:01</div>
            </div>

            <div className="clip-foot">
              <span>5 of 6 here today</span>
              <span className="pill">83% attendance</span>
            </div>
          </div>

          <svg
            className="scribble"
            viewBox="0 0 130 80"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M10 60 Q 30 20, 70 30 T 120 20" />
            <path d="M115 15 L 122 22 L 110 24" />
          </svg>

          <div className="sticky">
            Sofia&apos;s been late
            <br />3 weeks in a row 🤔
            <br />— check in?
          </div>
        </div>
      </div>

      <div className="who-strip">
        <div className="wrap who-row">
          <span className="word">teachers</span>
          <span className="word">coaches</span>
          <span className="word">therapists</span>
          <span className="word">team leads</span>
          <span className="word">course creators</span>
          <span className="word">community organizers</span>
        </div>
      </div>
    </header>
  );
}
