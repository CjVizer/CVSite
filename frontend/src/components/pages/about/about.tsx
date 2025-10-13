import s from "./about.module.css";

const AboutPage = () => {
  return (
    <div className={s.aboutPage}>
      <div className={s.greetingContainer}>
        <img src="../static/images/myPhoto.png" alt="My photo" />
        <div className="ap__greeting_text">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Neque magnam fugiat eius ipsa commodi! Quam quis
        </div>
      </div>
      <div className={s.educationContainer}>Education</div>
    </div>
  );
};
export default AboutPage;
