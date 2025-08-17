import React from "react";
import styles from "../styles/components/Header.module.scss";
import logo from "../assets/images/logo.png";
import snstalktalk from "../assets/images/icon-sns-talktalk.png";

import { NAV_ITEMS } from "../assets/datas/data.js";
import useActiveSection from "../hooks/useActiveSection";

function Header() {
  const { isScrolled, activeSection } = useActiveSection(NAV_ITEMS);

  const handleScrollToSection = (id) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className={`${styles.header} ${isScrolled ? styles.active : ""}`}>
      <div className={styles["header-inner"]}>
        <h1 className="blind">웨이브 언어 클리닉</h1>
        <div className={styles["header-logo-container"]}>
          <button
            type="button"
            className={styles["header-logo-button"]}
            onClick={handleScrollToTop}
          >
            <img src={logo} alt="로고" className={styles["header-logo"]} />
          </button>
        </div>
        <nav className={styles["header-nav"]}>
          <ul className={styles["header-nav-list"]}>
            {NAV_ITEMS.map(({ id, label }) => (
              <li key={id} className={styles["header-nav-item"]}>
                <button
                  type="button"
                  className={`${styles["header-nav-button"]} ${
                    activeSection === id ? styles.active : ""
                  }`}
                  onClick={() => handleScrollToSection(id)}
                >
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
        <a
          target="_blank"
          rel="noopener noreferrer"
          href="http://talk.naver.com/w7tzt53?frm=mnmb&frm=nmb_detail"
          className={styles["header-nav-link"]}
        >
          <img
            src={snstalktalk}
            alt="문의하기 바로가기"
            className={styles["header-nav-icon"]}
          />
        </a>
      </div>
    </header>
  );
}

export default Header;
