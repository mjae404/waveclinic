import React from "react";
import styles from "../styles/components/Location.module.scss";
import useKakaoMap from "../hooks/useKakaoMap";
import { LOCATION_DATA } from "../assets/datas/data.js";

function Location() {
  const { title, subtitle, map, address, descriptionParagraphs, snsLinks, contactInfo } = LOCATION_DATA;

  useKakaoMap({
    containerId: map.containerId,
    lat: map.lat,
    lng: map.lng,
    level: map.level,
    markerText: map.markerText
  });

  return (
    <section className="section" id="location">
      <h2 className="section-title">{title}</h2>
      <strong className="section-subtitle">{subtitle}</strong>

      <div className={styles["location-map-container"]}>
        <div id={map.containerId} className={styles["location-map"]}></div>
        <span className={styles["location-map-text"]}>
          {address} <strong>웨이브 언어 클리닉</strong>
        </span>
      </div>

      <div className={styles["location-info-container"]}>
        <div className={styles["location-text-container"]}>
          {descriptionParagraphs.map((text, idx) => (
            <p key={idx} className={styles["location-text"]}>
              {text}
            </p>
          ))}
        </div>

        <ul className={styles["location-sns-list"]}>
          {snsLinks.map(({ href, src, alt }, idx) => (
            <li key={idx} className={styles["location-sns-item"]}>
              <a href={href} target="_blank" rel="noopener noreferrer" className={styles["location-sns-link"]}>
                <img src={src} alt={alt} className={styles["location-sns-icon"]} />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <dl className={styles["location-info-list"]}>
        {contactInfo.map(({ title, details }, idx) => (
          <div key={idx} className={styles["location-info-item"]}>
            <dt className={styles["location-info-title"]}>{title}</dt>
            <dd className={styles["location-info-details"]}>{details}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default Location;
