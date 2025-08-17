import styles from "../styles/components/Brand.module.scss";
import { BRAND_DATA } from "../assets/datas/data.js";

function Brand() {
  const { title, subtitle, descriptions, images } = BRAND_DATA;

  return (
    <section className="section" id="brand">
      <h2 className="section-title">{title}</h2>
      <strong className="section-subtitle">{subtitle}</strong>

      {descriptions.map((descGroup, idx) => (
        <p key={idx} className="section-description">
          {descGroup.map((line, lineIndex) => (
            <span key={lineIndex}>
              {line}
              {lineIndex < descGroup.length - 1 && <br aria-hidden="true" />}
            </span>
          ))}
        </p>
      ))}

      <ul className={styles["brand-image-list"]}>
        {images.map((img, index) => (
          <li key={index} className={styles["brand-image-item"]}>
            <img src={img.src} alt={img.alt} className={styles["brand-image"]} />
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Brand;
