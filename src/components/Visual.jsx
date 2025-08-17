import styles from "../styles/components/Visual.module.scss";
import Wave from "./Wave.jsx";

function Visual() {
  return (
    <section className={styles['visual-container']}>
      <strong className={styles['visual-title']}>“Speak with WAVE”</strong>
      <p className={styles['visual-description']}>
        물결처럼 잔잔하게, 때로는 힘차게<br aria-hidden="true" />
        말은 소리로, 소리는 파동으로<br aria-hidden="true" />
        그 진동이 마음에 닿는 순간을 믿습니다.
      </p>
      <Wave />
    </section>
  )
}

export default Visual;
