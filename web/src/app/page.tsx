import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <p className={styles.label}>GROUND FLOOR CONCEPT</p>
        <h1>Single-Level Residence With Central Hall</h1>
        <p className={styles.subtitle}>
          Hall size 24&apos; × 12&apos; with paired 12&apos; × 11&apos; rooms
          flanking both sides and an internal staircase rising from the
          southeast corner. Clear ceiling height set at 11&apos;6&quot;.
        </p>
      </header>

      <section className={styles.layoutSection}>
        <div className={styles.planCard}>
          <div className={styles.planHeader}>
            <h2>Scaled Floor Plate</h2>
            <p>Each square equals one square foot.</p>
          </div>
          <div className={styles.floorPlan}>
            <div className={`${styles.room} ${styles.leftFront}`}>
              <span className={styles.roomName}>Room A</span>
              <span className={styles.roomSize}>12&apos; × 11&apos;</span>
            </div>
            <div className={`${styles.room} ${styles.leftRear}`}>
              <span className={styles.roomName}>Room B</span>
              <span className={styles.roomSize}>12&apos; × 11&apos;</span>
            </div>
            <div className={`${styles.room} ${styles.rightFront}`}>
              <span className={styles.roomName}>Room C</span>
              <span className={styles.roomSize}>12&apos; × 11&apos;</span>
            </div>
            <div className={`${styles.room} ${styles.rightRear}`}>
              <span className={styles.roomName}>Room D</span>
              <span className={styles.roomSize}>12&apos; × 11&apos;</span>
            </div>
            <div className={`${styles.hall} ${styles.centerHall}`}>
              <div className={styles.hallLabel}>
                <span>Hall</span>
                <strong>24&apos; × 12&apos;</strong>
              </div>
              <div className={styles.stairCore}>
                <span className={styles.stairLabel}>Stair Up</span>
              </div>
            </div>
            <div className={styles.dimensionHorizontal}>
              <span>36&apos;</span>
            </div>
            <div className={styles.dimensionVertical}>
              <span>24&apos;</span>
            </div>
          </div>
        </div>

        <aside className={styles.legend}>
          <h2>Program Brief</h2>
          <ul>
            <li>
              <strong>Central Hall:</strong> Longitudinal hub sized for dining
              and living functions with stair access.
            </li>
            <li>
              <strong>Side Rooms:</strong> Four equal rooms (12&apos; × 11&apos;)
              for bedrooms or study use, two on each flank.
            </li>
            <li>
              <strong>Vertical Circulation:</strong> Quarter-turn staircase set
              in the southeast corner of the hall.
            </li>
            <li>
              <strong>Floor-to-Ceiling:</strong> Clear internal height
              maintained at 11&apos;6&quot;.
            </li>
            <li>
              <strong>Service Spine:</strong> 2&apos; buffer bands between rooms
              allow wall thickness and utility chase routing.
            </li>
          </ul>
        </aside>
      </section>

      <section className={styles.notes}>
        <h2>Design Notes</h2>
        <ul>
          <li>
            Align doorways centrally on the hall façade for balanced circulation
            and daylight borrow.
          </li>
          <li>
            Utilize the rear 2&apos; service band for plumbing lines serving
            washrooms tucked behind the bedrooms.
          </li>
          <li>
            Configure the stair core with 10&quot; treads and 7&quot; risers to
            comfortably reach the 11&apos;6&quot; floor height.
          </li>
          <li>
            Clerestory glazing above room doors can maintain privacy while
            sharing hall light.
          </li>
        </ul>
      </section>
    </div>
  );
}
