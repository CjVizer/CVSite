import type { JSX } from "react";
import s from "./about.module.css";

type CardProps = {
  title: string;
  description: string;
};

function Card({ title, description }: CardProps): JSX.Element {
  return (
    <div className={s.card}>
      <div className={s.cardTitle}>{title}</div>
      <div className={s.cardDescription}>{description}</div>
    </div>
  );
}

const AboutPage = () => {
  return (
    <div className={s.aboutPage}>
      <div className={s.greetingContainer}>
        <img src="../static/images/myPhoto.png" alt="My photo" />
        <div className={s.greetingText}>
          <span className={s.mainText}>Привіт! Мене звати Віталій.</span>
          <br />
          <br />
          <span className={s.secondaryText}>
            Я людина, яку дуже цікавить все, що пов’язане з електронікою, інженерією та IT.
            <br />
            <br />Я прагну розвиватися та навчатися чомусь новому.
          </span>
        </div>
      </div>
      <div className={s.block}>
        <div className={s.blockHeader}>Освіта:</div>
        <div className={s.blockContent}>
          <Card
            title="ВСПНПУ ім. Драгоманова в м. Києві"
            description="Електромеханік холодильного та торгівельного устаткування, 2008"
          />
          <Card title="Hillel IT School" description="Python introduction, 2021" />
          <Card title="Hillel IT School" description="Python advanced, 2021" />
        </div>
      </div>
    </div>
  );
};
export default AboutPage;
