import s from "./header.module.css";
import btn_s from "../button/button.module.css";
import { NavLink, useLocation } from "react-router";
import { useState } from "react";

const Header = () => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const links = [
    { to: "/", title: "Головна" },
    { to: "/about", title: "Про мене" },
    { to: "/experience", title: "Досвід роботи" },
    { to: "/skills", title: "Навички" },
    { to: "/projects", title: "Проекти" },
    { to: "/contacts", title: "Контакти" },
  ];

  const currentLink = links.find((link) => link.to === location.pathname);
  const currentPageTitle = currentLink ? currentLink.title : "Головна";

  function getNavLinkClass({ isActive }: { isActive: boolean }) {
    return `${btn_s.navButton} ` + (isActive ? `${btn_s.active} ` : "");
  }

  function toogleMenu() {
    setIsMenuOpen(!isMenuOpen);
  }

  return (
    <header className={s.main}>
      <nav className={`${s.navigation} ${isMenuOpen ? s.navigationActive : ""}`}>
        <div className={s.navigationBg}></div>
        <ul className={s.menu}>
          {links.map((link) => (
            <li key={link.to}>
              <NavLink to={link.to} className={getNavLinkClass} onClick={() => setIsMenuOpen(false)}>
                {link.title}
              </NavLink>
            </li>
          ))}
        </ul>
        <div className={s.burgerMenu}>
          <span className={s.menuTitle}>{currentPageTitle}</span>
          <div className={s.burger} onClick={toogleMenu}>
            <span></span>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
