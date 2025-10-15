import { useState } from "react";
import s from "./section.module.css";

type SectionProps = {
  title: string;
  items: string[];
};

function Section({ title, items }: SectionProps) {
  const [isOpened, setOpenedState] = useState(false);

  return (
    <div className={`${s.section} ${isOpened ? s.active : ""}`}>
      <div className={s.header} onClick={() => setOpenedState(!isOpened)}>
        <div>{title}</div>
        <div className={s.headerMark}>{">"}</div>
      </div>
      <div className={s.content}>
        <ul>
          {items.map((item) => (
            <li>
              <input type="checkbox" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Section;
