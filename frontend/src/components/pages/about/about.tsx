import s from "./about.module.css";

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
          <div className={s.card}>
            <div className={s.cardTitle}>ВСПНПУ ім. Драгоманова в м. Києві</div>
            <div className={s.cardDescription}>Електромеханік холодильного та торгівельного устаткування, 2008</div>
          </div>
          <div className={s.card}>
            <div className={s.cardTitle}>Hillel IT School</div>
            <div className={s.cardDescription}>Python introduction, 2021</div>
          </div>
          <div className={s.card}>
            <div className={s.cardTitle}>Hillel IT School</div>
            <div className={s.cardDescription}>Python advanced, 2021</div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default AboutPage;
