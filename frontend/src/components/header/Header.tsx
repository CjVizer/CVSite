import s from "./header.module.css";
import btn_s from "../button/button.module.css";
import { NavLink } from "react-router";
import { useState } from "react";

const Header = () => {
  const links = [
    { to: "/", title: "Головна" },
    { to: "/about", title: "Про мене" },
    { to: "/experience", title: "Досвід роботи" },
    { to: "/skills", title: "Навички" },
    { to: "/projects", title: "Проекти" },
    { to: "/contacts", title: "Контакти" },
  ];

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [menuTitle, setMenuTitle] = useState("Головна");

  function getNavLinkClass({ isActive }: { isActive: boolean }) {
    return `${btn_s.navButton} ` + (isActive ? `${btn_s.active} ` : "");
  }

  function toogleMenu() {
    setIsMenuOpen(!isMenuOpen);
  }

  function navigationButtonClickHandler(link: { to: string; title: string }) {
    setIsMenuOpen(false);
    setMenuTitle(link.title);
  }

  return (
    <header className={s.main}>
      <nav className={`${s.navigation} ${isMenuOpen ? s.navigationActive : ""}`}>
        <div className={s.navigationBg}></div>
        <ul className={s.menu}>
          {links.map((link) => (
            <li key={link.to}>
              <NavLink to={link.to} className={getNavLinkClass} onClick={() => navigationButtonClickHandler(link)}>
                {link.title}
              </NavLink>
            </li>
          ))}
        </ul>
        <div className={s.burgerMenu}>
          <span className={s.menuTitle}>{menuTitle}</span>
          <div className={s.burger} onClick={toogleMenu}>
            <span></span>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
