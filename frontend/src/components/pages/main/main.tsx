import s from "./main.module.css";
import DynamicText from "../../dynamicText/dynamicText";

const MainPage = () => {
  return (
    <div className={s.mainPage}>
      <div className={s.myPhoto}>
        <img src="../static/images/myPhoto.png" alt="My photo" />
      </div>
      <div className={s.greetingText}>
        Привіт!
        <br />
        <br />
        Мене звати Віталій і я ...
        <br />
        <br />
        <DynamicText
          textsList={[
            "Frontend developer?",
            "Backend developer?",
            "Python developer?",
            "Fullstack developer?",
            "Embedded developer?",
            "WHO AM I?",
          ]}
        />
      </div>
    </div>
  );
};
export default MainPage;
