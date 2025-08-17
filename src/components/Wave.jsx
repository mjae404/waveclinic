import styles from "../styles/components/Wave.module.scss";

function Wave() {

  return (
    <div className={`${styles['wave-wrapper']} ${styles['wave-animation']}`}>
      <div className={`${styles['wave-wrapper-inner']} ${styles['bg-top']}`}>
        <div className={`${styles.wave} ${styles['wave-top']}`}></div>
      </div>
      <div className={`${styles['wave-wrapper-inner']} ${styles['bg-middle']}`}>
        <div className={`${styles.wave} ${styles['wave-middle']}`}></div>
      </div>
      <div className={`${styles['wave-wrapper-inner']} ${styles['bg-bottom']}`}>
        <div className={`${styles.wave} ${styles['wave-bottom']}`}></div>
      </div>
    </div>
  )
}

export default Wave;
