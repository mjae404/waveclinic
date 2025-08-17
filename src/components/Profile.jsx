import styles from "../styles/components/Profile.module.scss";
import { PROFILE_DATA } from "../assets/datas/data.js";

function Profile() {
  const { title, subtitle, image, professional, info } = PROFILE_DATA;

  return (
    <section className="section" id="profile">
      <h2 className="section-title">{title}</h2>
      <strong className="section-subtitle">{subtitle}</strong>

      <div className={styles["profile-container"]}>
        <div className={styles["profile-image-container"]}>
          <img
            src={image.src}
            alt={image.alt}
            className={styles["profile-image"]}
          />
        </div>
        <div className={styles["profile-description-container"]}>
          <div className={styles["profile-title-container"]}>
            <span className={styles["profile-title-sub-text"]}>
              {professional.subText}
            </span>
            <strong className={styles["profile-title"]}>
              {professional.name}
            </strong>
          </div>

          <dl className={styles["profile-info-list"]}>
            {info.map((section, idx) => (
              <div key={idx} className={styles["profile-info-item"]}>
                <dt className={styles["profile-info-title"]}>
                  {section.category}
                </dt>
                {section.items.map((text, i) => (
                  <dd key={i} className={styles["profile-info-text"]}>
                    {text}
                  </dd>
                ))}
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

export default Profile;
