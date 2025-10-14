import s from "./skills.module.css";

type Skill = {
  name: string;
  level: number;
};

type SkillCategory = {
  category: string;
  skills: Skill[];
};

const SKILLS = [
  {
    category: "Frontend",
    skills: [
      { name: "HTML", level: 0 },
      { name: "CSS", level: 1 },
      { name: "JavaScript", level: 2 },
      { name: "React", level: 3 },
    ],
  },
  {
    category: "Backend",
    skills: [
      { name: "Node.js", level: 4 },
      { name: "Express", level: 0 },
      { name: "MongoDB", level: 1 },
      { name: "SQL", level: 2 },
    ],
  },
  {
    category: "DevOps",
    skills: [
      { name: "Docker", level: 3 },
      { name: "Kubernetes", level: 4 },
      { name: "AWS", level: 0 },
      { name: "CI/CD", level: 1 },
    ],
  },
  {
    category: "Tools",
    skills: [
      { name: "Git", level: 2 },
      { name: "Webpack", level: 3 },
      { name: "Babel", level: 4 },
      { name: "Jest", level: 0 },
    ],
  },
];

function Skill({ skill }: { skill: Skill }) {
  const levels = ["Beginner", "Intermediate", "Advanced", "Expert", "Master"];

  return (
    <div className={s.skill}>
      <div className={s.skillTitle}>{skill.name}</div>
      <div className={s.skillLevelStars}>
        <div className={s.starsColored}>{"★".repeat(skill.level + 1)}</div>
        <div className={s.starsGray}>{"★".repeat(4 - skill.level)}</div>
      </div>
      <span>{levels[skill.level] || "Unknown"}</span>
    </div>
  );
}

function Card({ category, skills }: SkillCategory) {
  return (
    <div className={s.card}>
      <div className={s.categoryTitle}>{category}</div>
      <ul className={s.skillList}>
        {skills.map((skill, index) => (
          <li key={index}>
            <Skill skill={skill} />
          </li>
        ))}
      </ul>
    </div>
  );
}

const SkillsPage = () => {
  return (
    <div className={s.skillsPage}>
      {SKILLS.map((category, index) => (
        <Card key={index} {...category} />
      ))}
    </div>
  );
};
export default SkillsPage;
