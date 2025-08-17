import styles from "../styles/components/Special.module.scss";
import { SPECIAL_DATA } from "../assets/datas/data.js";

function Special() {
  const { title, subtitle, image, details } = SPECIAL_DATA;

  return (
    <section className="section" id="special">
      <h2 className="section-title">{title}</h2>
      <strong className="section-subtitle">{subtitle}</strong>

      <div className={styles["brand-detail-container"]}>
        <div className={styles["brand-detail-image-container"]}>
          <img
            src={image.src}
            alt={image.alt}
            className={styles["brand-detail-image"]}
          />
        </div>

        <dl className={styles["brand-detail-list"]}>
          {details.map(({ id, subtitle, title, description }) => (
            <div key={id} className={styles["brand-detail-item"]}>
              <dt className={styles["brand-detail-item-title"]}>
                <span className={styles["brand-detail-item-subtitle"]}>
                  {subtitle}
                </span>
                {title}
              </dt>
              <dd className={styles["brand-detail-item-description"]}>
                {description}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default Special;
