import styles from "../styles/components/Footer.module.scss";
import { FOOTER_DATA } from "../assets/datas/data.js";

function Footer() {
  const { logo, companyInfo, copyright } = FOOTER_DATA;
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles["footer-inner"]}>
        <div className={styles["footer-company-info-container"]}>
          <img
            src={logo.src}
            alt={logo.alt}
            className={styles["footer-company-info-logo"]}
          />
          <ul className={styles["footer-company-info-list"]}>
            {companyInfo.map(({ label, text, isBold }, idx) => (
              <li key={idx} className={styles["footer-company-info-item"]}>
                {isBold ? <strong>{text}</strong> : <><span>{label}</span>: {text}</>}
              </li>
            ))}
          </ul>
          <p className={styles["footer-copyright"]}>
            &copy; Copyright 2025 - {currentYear} {copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
