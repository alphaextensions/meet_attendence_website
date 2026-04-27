export default function Features() {
  return (
    <section id="features" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="section-head">
          <div>
            <div className="kicker">Features</div>
            <h2>Everything you&apos;d build yourself, if you had the time.</h2>
          </div>
          <p>
            Every feature exists because someone was about to resort to a
            spreadsheet. Live data, historical trends, roster checks, bot
            filtering — all free.
          </p>
        </div>

        <div className="features">
          <div className="f-card col-7">
            <div className="f-title">Precise join / leave timeline</div>
            <p className="f-desc">
              See exactly when each person was in the call — down to the
              second. Late arrivals and rejoins render inline so you can spot
              patterns at a glance.
            </p>
            <div className="f-visual">
              <div className="timeline">
                <div className="track">
                  <span>Amara</span>
                  <div className="bar">
                    <i style={{ left: 0, width: "100%" }}></i>
                  </div>
                  <span>24:00</span>
                </div>
                <div className="track">
                  <span>Dev</span>
                  <div className="bar">
                    <i style={{ left: 0, width: "98%" }}></i>
                  </div>
                  <span>23:36</span>
                </div>
                <div className="track">
                  <span>Priya</span>
                  <div className="bar">
                    <i className="late" style={{ left: "18%", width: "82%" }}></i>
                  </div>
                  <span>19:38</span>
                </div>
                <div className="track">
                  <span>Marcus</span>
                  <div className="bar">
                    <i className="split" style={{ left: 0, width: "38%" }}></i>
                    <i className="split" style={{ left: "52%", width: "48%" }}></i>
                  </div>
                  <span>20:36</span>
                </div>
                <div className="track">
                  <span>Hana</span>
                  <div className="bar">
                    <i style={{ left: 0, width: "58%" }}></i>
                  </div>
                  <span>14:02</span>
                </div>
                <div className="track">
                  <span>Lev</span>
                  <div className="bar">
                    <i style={{ left: "4%", width: "26%" }}></i>
                  </div>
                  <span>06:14</span>
                </div>
              </div>
            </div>
          </div>

          <div className="f-card col-5">
            <div className="f-title">Bot filtering, out of the box</div>
            <p className="f-desc">
              Trackr quietly strips notetaker bots from your rosters so your
              numbers only count the humans.
            </p>
            <div className="f-visual">
              <div className="bot-list">
                <span>Otter.ai</span>
                <span>Fireflies</span>
                <span>Gong</span>
                <span>Read.ai</span>
                <span>Fathom</span>
                <span>tl;dv</span>
                <span>Grain</span>
                <span>Avoma</span>
                <span>Fellow</span>
                <span>Notta</span>
                <span>Spinach</span>
                <span>+6 more</span>
              </div>
            </div>
          </div>

          <div className="f-card col-4">
            <div className="f-title">Attendance rate, color-coded</div>
            <p className="f-desc">One glance tells you who was really there.</p>
            <div className="f-visual">
              <div className="rate-rows">
                <div className="rt green">
                  <span>Amara O.</span>
                  <div className="mtr">
                    <i style={{ width: "100%" }}></i>
                  </div>
                  <span className="pct">100%</span>
                </div>
                <div className="rt green">
                  <span>Dev K.</span>
                  <div className="mtr">
                    <i style={{ width: "98%" }}></i>
                  </div>
                  <span className="pct">98%</span>
                </div>
                <div className="rt yellow">
                  <span>Hana R.</span>
                  <div className="mtr">
                    <i style={{ width: "58%" }}></i>
                  </div>
                  <span className="pct">58%</span>
                </div>
                <div className="rt red">
                  <span>Lev W.</span>
                  <div className="mtr">
                    <i style={{ width: "26%" }}></i>
                  </div>
                  <span className="pct">26%</span>
                </div>
              </div>
            </div>
          </div>

          <div className="f-card col-4">
            <div className="f-title">Roster check</div>
            <p className="f-desc">
              Paste your class list. Trackr flags who&apos;s in and who isn&apos;t.
            </p>
            <div className="f-visual">
              <div className="roster-mini">
                <div className="r present">
                  Amara O.<span>●</span>
                </div>
                <div className="r present">
                  Dev K.<span>●</span>
                </div>
                <div className="r absent">
                  Ravi P.<span>—</span>
                </div>
                <div className="r present">
                  Priya S.<span>●</span>
                </div>
                <div className="r absent">
                  Sam J.<span>—</span>
                </div>
                <div className="r present">
                  Marcus T.<span>●</span>
                </div>
              </div>
            </div>
          </div>

          <div className="f-card col-4">
            <div className="f-title">Meetings-per-day trend</div>
            <p className="f-desc">The dashboard shows density across weeks.</p>
            <div className="f-visual">
              <div className="chart">
                <div className="col" style={{ height: "22%" }}></div>
                <div className="col" style={{ height: "44%" }}></div>
                <div className="col" style={{ height: "38%" }}></div>
                <div className="col" style={{ height: "62%" }}></div>
                <div className="col hl" style={{ height: "78%" }}></div>
                <div className="col" style={{ height: "30%" }}></div>
                <div className="col" style={{ height: "52%" }}></div>
                <div className="col" style={{ height: "70%" }}></div>
                <div className="col" style={{ height: "48%" }}></div>
                <div className="col" style={{ height: "58%" }}></div>
                <div className="col" style={{ height: "34%" }}></div>
                <div className="col" style={{ height: "66%" }}></div>
                <div className="col" style={{ height: "82%" }}></div>
                <div className="col hl" style={{ height: "94%" }}></div>
              </div>
              <div className="chart-x">
                <span>Apr 09</span>
                <span>Apr 15</span>
                <span>Apr 22</span>
              </div>
            </div>
          </div>

          <div className="f-card col-8">
            <div className="f-title">Cross-session analytics</div>
            <p className="f-desc">
              See how each person&apos;s attendance trends over weeks — total
              meetings, cumulative minutes, average rate, last-seen date.
              Perfect for catching the quiet drift before it becomes a
              conversation.
            </p>
            <div className="f-visual">
              <div
                className="ex-preview-wrap"
                style={{
                  padding: 0,
                  background: "transparent",
                  border: "none",
                  minHeight: "auto",
                }}
              >
                <table>
                  <thead>
                    <tr>
                      <th>Participant</th>
                      <th>Meetings</th>
                      <th>Total time</th>
                      <th>Avg. rate</th>
                      <th>Last seen</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Amara Okonkwo</td>
                      <td className="num">14 / 14</td>
                      <td className="num">06:12:04</td>
                      <td className="num" style={{ color: "var(--accent-ink)" }}>
                        99%
                      </td>
                      <td>Apr 22</td>
                    </tr>
                    <tr>
                      <td>Dev Kapoor</td>
                      <td className="num">14 / 14</td>
                      <td className="num">05:58:10</td>
                      <td className="num" style={{ color: "var(--accent-ink)" }}>
                        96%
                      </td>
                      <td>Apr 22</td>
                    </tr>
                    <tr>
                      <td>Priya Sharma</td>
                      <td className="num">13 / 14</td>
                      <td className="num">05:21:47</td>
                      <td className="num" style={{ color: "var(--accent-ink)" }}>
                        87%
                      </td>
                      <td>Apr 22</td>
                    </tr>
                    <tr>
                      <td>Hana Rahman</td>
                      <td className="num">11 / 14</td>
                      <td className="num">03:44:30</td>
                      <td className="num" style={{ color: "var(--warn-ink)" }}>
                        64%
                      </td>
                      <td>Apr 21</td>
                    </tr>
                    <tr>
                      <td>Lev Wagner</td>
                      <td className="num">6 / 14</td>
                      <td className="num">01:12:02</td>
                      <td className="num" style={{ color: "var(--danger)" }}>
                        29%
                      </td>
                      <td>Apr 14</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
