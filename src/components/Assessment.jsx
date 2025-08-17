import styles from "../styles/components/Assessment.module.scss";
import { ASSESSMENT_DATA } from "../assets/datas/data.js";

function Assessment() {
  const { title, subtitle, descriptions, items } = ASSESSMENT_DATA;

  return (
    <section className="section" id="assessment">
      <h2 className="section-title">{title}</h2>
      <strong className="section-subtitle">{subtitle}</strong>

      {descriptions.map((text, idx) => (
        <p key={idx} className="section-description">
          {text}
        </p>
      ))}

      <ul className={styles["assessment-list"]}>
        {items.map(({ title, description }, idx) => (
          <li key={idx} className={styles["assessment-item"]}>
            <strong className={styles["assessment-title"]}>{title}</strong>
            <p className={styles["assessment-description"]}>{description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Assessment;
