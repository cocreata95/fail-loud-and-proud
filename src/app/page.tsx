import styles from './page.module.css';

export default function Home() {
  return (
    <main>
      {/* HERO SECTION */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.tagline}>FAIL LOUD. NO SHAME. NO FILTER.</div>
          <div className={styles.flipContainer} tabIndex={0}>
            <div className={styles.flipper}>
              <div className={styles.front}></div>
              <div className={styles.back}></div>
            </div>
          </div>
          <div className={styles.heroCtaWrapper}>
            <p className={styles.heroSublead}>
              JOIN THE WAITLIST FOR THE FIRST PLATFORM BUILT ON RAW FAILURE.<br/>
              NO PERFECTION. JUST HUMANS.
            </p>
            <form className={styles.heroForm}>
              <input type="email" placeholder="DROP YOUR EMAIL" className={styles.heroInput} required />
              <button type="submit" className="btn">Let's Fail & build together</button>
            </form>
            <div className={styles.heroDisclaimer}>GROW IN THE DARK. TALK TO STRANGERS. FAIL IN PUBLIC.</div>
          </div>
        </div>
      </section>

      {/* FEATURE 1: YOU vX.X */}
      <section className={`${styles.featureSection} container`}>
        <div className={styles.featureHeader}>
          <div className={styles.systemText}>— SYSTEM: SELF //</div>
          <h2 style={{ color: 'var(--accent-red)' }} className="display-font">YOU vX.X</h2>
          <div className={styles.tagPill}>[ GROWTH TRACKER ]</div>
          <p className={styles.featureDescription}>
            No competition. No comparison.<br/>
            Just you vs. your last version.<br/>
            Every scar is a feature, not a bug.<br/>
            <br/>
            Log what broke you.<br/>
            Log what it built.<br/>
            Watch yourself ship better versions.
          </p>
        </div>
        <div className={styles.timeline}>
          <div className={styles.timelineItem}>
            <div className={styles.version}>v1.0 — REJECTION</div>
            <div className={styles.patchNotes}>Failed the exam for the dream job. Constant rejection letters. 4 years, zero promotions. This is where I started. This was the fuel.</div>
          </div>
          <div className={styles.timelineItem}>
            <div className={styles.version}>v1.1 — THE VOID</div>
            <div className={styles.patchNotes}>I just procrastinate, just dream of making startups and creating an album but time is just passing away.</div>
          </div>
          <div className={styles.timelineItem}>
            <div className={styles.version}>v1.2 — SHIPPED</div>
            <div className={styles.patchNotes}>Although the traction is low, shipped the MVP for my product, shared in Reddit, started exercising again.</div>
          </div>
        </div>
      </section>

      {/* FEATURE 2: SCAR MATCH CHAT */}
      <section className={`${styles.featureSection} container`}>
        <div className={styles.featureHeader}>
          <div className={styles.systemText}>— SYSTEM: CONNECT //</div>
          <h2 style={{ color: 'var(--accent-red)' }} className="display-font">SCAR MATCH</h2>
          <div className={styles.tagPill}>[ ANONYMOUS CHAT ]</div>
          <p className={styles.featureDescription}>
            Hit Match.<br/>
            Get connected instantly with a stranger<br/>
            who failed in the same area as you.<br/>
            No names. No profiles. No performance.<br/>
            Just two humans talking it out in the dark.
          </p>
        </div>
        <div className={styles.chatVisual}>
          <div className={styles.chatWindow}>
            <div className={styles.chatHeader}>
              <span className={styles.blinkingDot}></span> SECURE MATCH FOUND
            </div>
            <div className={styles.chatBody}>
              <div className={styles.msgLeft}>
                <span className={styles.anonId}>ANON-A</span> My startup died. I spent 3 years building something nobody wanted.
              </div>
              <div className={styles.msgRight}>
                <span className={styles.anonId}>ANON-B</span> Felt. The fake it 'til you make it broke me.
              </div>
              <div className={styles.msgLeft}>
                <span className={styles.anonId}>ANON-A</span> Did you ever tell anyone how bad it got?
              </div>
              <div className={styles.msgRight}>
                <span className={styles.anonId}>ANON-B</span> You're the first.
              </div>
            </div>
            <div className={styles.chatFooter}>
              <div className={styles.chatInputMock}>[ Connection encrypted ]</div>
              <button className={styles.matchBtn}>MATCH ME</button>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURE 3: WALL OF FAILS */}
      <section className={`${styles.featureSection} container`}>
        <div className={styles.featureHeader}>
          <div className={styles.systemText}>— SYSTEM: FEED //</div>
          <h2 style={{ color: 'var(--accent-red)' }} className="display-font">WALL OF FAILS</h2>
          <div className={styles.tagPill}>[ COMMUNITY ]</div>
          <p className={styles.featureDescription}>
            Post what you feel your failure is in one line.<br/>
            Add what it taught you.<br/>
            Watch strangers say 'same.'<br/>
            Zero downvotes. Zero judgment.<br/>
            This wall only goes up.
          </p>
        </div>
        <div className={styles.wallGrid}>
          <div className={styles.stickyNote}>
            <div className={styles.failText}>"Applied to 50 jobs. Zero responses. I don't even know what I'm good at anymore."</div>
            <button className={styles.feltThisBtn}>[ I FELT THIS ] (17)</button>
          </div>
          <div className={styles.stickyNote}>
            <div className={styles.failText}>"Stuck in job politics. Hate the work. Can't quit. Can't create. Just... existing."</div>
            <button className={styles.feltThisBtn}>[ I FELT THIS ] (9)</button>
          </div>
          <div className={styles.stickyNote}>
            <div className={styles.failText}>"Can't write one lyric. 2 years blocked. Music used to be my escape, now it's just silence."</div>
            <button className={styles.feltThisBtn}>[ I FELT THIS ] (23)</button>
          </div>
        </div>
      </section>

      {/* SIGN UP SECTION */}
      <section className={styles.signup}>
        <h2 className="display-font" style={{ fontSize: '3rem', marginBottom: '1rem' }}>READY TO STOP HIDING?</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '1.1rem' }}>Join the waitlist. Real people. Real growth. No highlight reels.</p>
        <form className={styles.signupForm}>
          <input type="email" placeholder="ENTER YOUR EMAIL" className={styles.emailInput} required />
          <button type="submit" className="btn">CLAIM YOUR SCARS</button>
        </form>
      </section>

      {/* FOOTER */}
      <footer className={styles.footer}>
        Built by people who failed. For people who failed. That means everyone.
      </footer>
    </main>
  );
}
