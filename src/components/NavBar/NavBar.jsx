import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "./navBar.scss";

export const NavBar = () => {
  const [activeMenu, setActiveMenu] = useState(null);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [activeMenuMobile, setActiveMenuMobile] = useState(false);
  const navRef = useRef(null);
  const { t, i18n } = useTranslation();
  const flag = i18n.language === "zh" ? "/src/assets/img/china_flag.svg" : "/src/assets/img/en_flag.svg";
  const [isScrolled, setIsScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    }
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  },[])
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setActiveMenu(null);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const toggleMenu = (menuName) => {
    console.log(menuName);
    setActiveMenu(activeMenu === menuName ? null : menuName);
  };
  const toggleMenuMobile = (menuName) => {
    console.log(menuName);
    setActiveMenuMobile(activeMenuMobile === menuName ? null : menuName);
  };
  return (
    <div className={`navbar ${isScrolled ? "scrolled" : ""}`}>
      <div className="container">
        <Link to="/">
          <img src="/src/assets/img/logo.png" alt="logo" className="logo" />
        </Link>
        <ul className="nav" ref={navRef}>
          <li>
            <Link className="nav__item">{t("navbar.home")}</Link>
          </li>
          <li onClick={() => toggleMenu("about")}>
            <div className="nav__item">
              <Link className="nav__item--title">{t("navbar.about")}</Link>
              {activeMenu === "about" && (
                <div className="dropdown">
                  <Link className="dropdown__item">ABOUT FPA</Link>
                  <Link className="dropdown__item">
                    LICENCES & CERTIFICATES
                  </Link>
                </div>
              )}
            </div>
          </li>
          <li onClick={() => toggleMenu("production")}>
            <div className="nav__item">
              <Link className="nav__item--title">{t("navbar.production")}</Link>
              {activeMenu === "production" && (
                <div className="dropdown">
                  <Link className="dropdown__item">VEGAN SOFT CAPSULE</Link>
                  <Link className="dropdown__item">SOFTGEL CAPSULE</Link>
                  <Link className="dropdown__item">HAND CAPSULE</Link>
                </div>
              )}
            </div>
          </li>
          <li onClick={() => toggleMenu("testing")}>
            <div className="nav__item">
              <Link className="nav__item--title">{t("navbar.testing")}</Link>
              {activeMenu === "testing" && (
                <div className="dropdown">
                  <Link className="dropdown__item">VEGAN SOFT CAPSULE</Link>
                  <Link className="dropdown__item">SOFTGEL CAPSULE</Link>
                  <Link className="dropdown__item">HAND CAPSULE</Link>
                </div>
              )}
            </div>
          </li>
          <Link className="nav__item" to='/quality'>{t("navbar.quality")}</Link>
          <li onClick={() => toggleMenu("service")}>
            <div className="nav__item">
              <Link className="nav__item--title">{t("navbar.service")}</Link>
              {activeMenu === "service" && (
                <div className="dropdown">
                  <Link className="dropdown__item">VEGAN SOFT CAPSULE</Link>
                  <Link className="dropdown__item">SOFTGEL CAPSULE</Link>
                  <Link className="dropdown__item">HAND CAPSULE</Link>
                </div>
              )}
            </div>
          </li>
          <Link className="nav__item">{t("navbar.contacts")}</Link>
        </ul>
        <div className="flag">
          <img
            src={flag}
            className="flag"
            onClick={() => {
              i18n.changeLanguage(i18n.language === "zh" ? "en" : "zh");
            }}
          />
        </div>
      </div>
      <div className="mobile-menu">
        <div className="mobile-menu__nav">
          <Link to="/">
            <img src="/src/assets/img/logo.png" alt="logo" className="logo" />
          </Link>
          <div className="mobile-menu__nav--right">
            <button onClick={() => setShowMobileMenu(!showMobileMenu)}></button>
            <Link to="">
              <img src="/src/assets/img/china_flag.svg" className="flag" />
            </Link>
          </div>
        </div>

        <ul
          className={`mobile-menu__list ${
            showMobileMenu === true ? "active" : ""
          }`}
        >
          <li className="mobile-menu__list--item">
            <Link>HOME</Link>
          </li>
          <li
            className="mobile-menu__list--item"
            onClick={() => toggleMenuMobile("about")}
          >
            <Link>ABOUT</Link>
            {activeMenuMobile === "about" && (
              <div className="dropdown">
                <Link className="dropdown__item">ABOUT FPA</Link>
                <Link className="dropdown__item">LICENCES & CERTIFICATES</Link>
              </div>
            )}
          </li>
          <li
            className="mobile-menu__list--item"
            onClick={() => toggleMenuMobile("production")}
          >
            <Link>PRODUCTION</Link>
            {activeMenuMobile === "production" && (
              <div className="dropdown">
                <Link className="dropdown__item">VEGAN SOFT CAPSULE</Link>
                <Link className="dropdown__item">SOFTGEL CAPSULE</Link>
                <Link className="dropdown__item">HAND CAPSULE</Link>
              </div>
            )}
          </li>
          <li
            className="mobile-menu__list--item"
            onClick={() => toggleMenuMobile("testing")}
          >
            <Link>TESTING&STABILITY</Link>
            {activeMenuMobile === "testing" && (
              <div className="dropdown">
                <Link className="dropdown__item">VEGAN SOFT CAPSULE</Link>
                <Link className="dropdown__item">SOFTGEL CAPSULE</Link>
                <Link className="dropdown__item">HAND CAPSULE</Link>
              </div>
            )}
          </li>
          <li className="mobile-menu__list--item">
            <Link>QUALITY</Link>
          </li>
          <li
            className="mobile-menu__list--item"
            onClick={() => toggleMenuMobile("service")}
          >
            <Link>SERVICE</Link>
            {activeMenuMobile === "service" && (
              <div className="dropdown">
                <Link className="dropdown__item">VEGAN SOFT CAPSULE</Link>
                <Link className="dropdown__item">SOFTGEL CAPSULE</Link>
                <Link className="dropdown__item">HAND CAPSULE</Link>
              </div>
            )}
          </li>
          <li className="mobile-menu__list--item">
            <Link>CONTACTS</Link>
          </li>
        </ul>
      </div>
    </div>
  );
};
