import { useState } from "react";
import s from "./filters.module.css";
import Section from "./section";

const FILTERS_DATA = [
  { category: "Frontend", items: ["React", "Vue", "Angular"] },
  { category: "Backend", items: ["Node.js", "Django", "Flask"] },
  { category: "Database", items: ["MySQL", "PostgreSQL", "MongoDB"] },
  { category: "DevOps", items: ["Docker", "Kubernetes", "Jenkins"] },
  { category: "Mobile", items: ["React Native", "Flutter", "Swift"] },
  { category: "Cloud", items: ["AWS", "Azure", "GCP"] },
];

function Filters() {
  const [isOpened, setOpenedState] = useState(false);

  return (
    <div className={`${s.filters} ${isOpened ? s.expanded : ""}`}>
      <div className={s.contentContainer}>
        <div className={s.sections}>
          {FILTERS_DATA.map((item) => (
            <Section title={item.category} items={item.items} />
          ))}
        </div>
        <div className={s.buttons}>
          <button className={s.clearButton}>Скинути</button>
          <button className={s.showButton}>Показати</button>
        </div>
      </div>
      <div className={s.expandButton} onClick={() => setOpenedState(!isOpened)}>
        <div className={s.expandButtonMarkTop}>{">"}</div>
        <div className={s.expandButtonLabel}>Фільтри</div>
        <div className={s.expandButtonMarkBottom}>{">"}</div>
      </div>
    </div>
  );
}

export default Filters;
