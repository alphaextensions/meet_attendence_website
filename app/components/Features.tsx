export default function Features() {
  return (
    <section id="features" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="section-head">
          <div className="kicker">what&apos;s actually in the box</div>
          <h2>
            Everything you&apos;d build yourself,{" "}
            <em>if you had a free Saturday.</em>
          </h2>
          <p>
            Built from a teacher&apos;s wishlist, not an engineer&apos;s
            roadmap. Each one solves a real little frustration.
          </p>
        </div>

        <div className="benefits">
          <div className="benefit">
            <h3>&ldquo;Who&apos;s been late three weeks in a row?&rdquo;</h3>
            <p>
              Trackr remembers across sessions. Set your late threshold, and
              the dashboard quietly highlights the pattern before it becomes a
              problem.
            </p>
            <div className="vis">
              <div className="story">
                <b>Sofia Reyes</b> — late 3 of last 4 sessions ⚠
                <br />
                <b>Jaden Brooks</b> — perfect attendance · 14/14 ✓
                <br />
                <b>Olivia Tan</b> — hasn&apos;t shown in 2 weeks 🤔
              </div>
            </div>
          </div>

          <div className="benefit">
            <h3>Your roster, cross-checked automatically</h3>
            <p>
              Paste your class list once. From then on, Trackr highlights
              who&apos;s here, who&apos;s late, and who&apos;s missing — at a
              glance, no manual ticking.
            </p>
            <div className="vis">
              <div className="r-grid">
                <div className="p">Maya</div>
                <div className="p">Jaden</div>
                <div className="l">Sofia</div>
                <div className="p">Amir</div>
                <div className="a">Olivia</div>
                <div className="p">Ravi</div>
                <div className="p">Zara</div>
                <div className="p">Noah</div>
                <div className="l">Wei</div>
                <div className="p">Leo</div>
                <div className="a">Pia</div>
                <div className="p">Sam</div>
              </div>
            </div>
          </div>

          <div className="benefit">
            <h3>Trends, but human</h3>
            <p>
              See attendance go up after you started doing the warm-up
              activity. See it dip during midterms. The chart is there when
              you&apos;re curious — never in your way.
            </p>
            <div className="vis">
              <div className="trend">
                <div className="b" style={{ height: "38%" }}></div>
                <div className="b" style={{ height: "52%" }}></div>
                <div className="b warn" style={{ height: "28%" }}>
                  <span className="arr">flu week</span>
                </div>
                <div className="b" style={{ height: "48%" }}></div>
                <div className="b" style={{ height: "64%" }}></div>
                <div className="b" style={{ height: "78%" }}></div>
                <div className="b cool" style={{ height: "92%" }}></div>
              </div>
              <div className="trend-x">
                <span>wk 1</span>
                <span>wk 2</span>
                <span>wk 3</span>
                <span>wk 4</span>
                <span>wk 5</span>
                <span>wk 6</span>
                <span>wk 7</span>
              </div>
            </div>
          </div>

          <div className="benefit">
            <h3>The bots stay out of your roster</h3>
            <p>
              Otter, Fireflies, Read.ai and friends get politely ignored. Your
              numbers are about people, not transcribers.
            </p>
            <div className="vis">
              <div className="bots">
                <span>Otter.ai</span>
                <span>Fireflies</span>
                <span>Gong</span>
                <span>Read.ai</span>
                <span>Fathom</span>
                <span>tl;dv</span>
                <span>Avoma</span>
                <span>Notta</span>
                <span>+8 more</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
