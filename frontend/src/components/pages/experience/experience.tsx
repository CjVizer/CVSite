import type { JSX } from "react";
import s from "./experience.module.css";

const workExperience = [
  {
    position: "Майстер з ремонту мобільних телефонів",
    companyName: "CD-Line",
    city: "Київ",
    startDate: "Вересень 2015",
    endDate: "Лютий 2017",
    responsibilities: [
      "Ремонт мобільних телефонів різних брендів та моделей.",
      "Діагностика несправностей та заміна деталей.",
    ],
    achievements: [
      "Підвищення кваліфікації через участь у тренінгах та семінарах.",
      "Отримання сертифікатів від виробників мобільних телефонів.",
    ],
  },
  {
    position: "Інженер з технічної підтримки",
    companyName: "Tech Solutions",
    city: "Київ",
    startDate: "Березень 2017",
    endDate: "Грудень 2019",
    responsibilities: [
      "Надання технічної підтримки клієнтам по телефону та електронній пошті.",
      "Вирішення технічних проблем та консультації щодо використання продуктів.",
    ],
    achievements: [
      "Покращення процесу обробки запитів клієнтів, що призвело до зменшення часу відповіді на 20%.",
      "Отримання позитивних відгуків від клієнтів за якісне обслуговування.",
    ],
  },
  {
    position: "Software Engineer",
    companyName: "Innovatech",
    city: "Київ",
    startDate: "Січень 2020",
    endDate: "Теперішній час",
    responsibilities: [
      "Розробка та підтримка веб-додатків з використанням сучасних технологій.",
      "Співпраця з командою дизайнерів та менеджерів проектів для створення інноваційних рішень.",
    ],
    achievements: [
      "Успішне впровадження кількох великих проектів, що призвело до збільшення клієнтської бази на 30%.",
      "Отримання нагороди 'Кращий працівник місяця' за видатні досягнення у розробці програмного забезпечення.",
    ],
  },
];

type CardProps = {
  position: string;
  companyName: string;
  city: string;
  startDate: string;
  endDate?: string;
  responsibilities?: string[];
  achievements?: string[];
};

type CardSectionProps = {
  title?: string;
  items?: string[];
};

function Card({
  position = "Position",
  companyName = "Company",
  city = "City",
  startDate = "01.2000",
  endDate = "Present",
  responsibilities = [],
  achievements = [],
}: CardProps): JSX.Element {
  const dateRange = `${startDate} - ${endDate}`;

  return (
    <div className={s.card}>
      <div className={s.workPositionLabel}>{position}</div>
      <div className={s.contentContainer}>
        <div className={s.companyDateContainer}>
          <div className={s.companyTitle}>{companyName}</div>
          <div className={s.dates}>{dateRange}</div>
        </div>
        <div className={s.city}>{city}</div>
        <CardSection title="Обов'язки" items={responsibilities} />
        <CardSection title="Досягнення" items={achievements} />
      </div>
    </div>
  );
}

function CardSection({ title = "Section Title", items = [] }: CardSectionProps): JSX.Element {
  if (items.length === 0) return <></>;

  return (
    <section>
      <div className={s.responsibilitiesTitle}>{`${title}:`}</div>
      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

const ExperiencePage = () => {
  return (
    <div className={s.experiencePage}>
      {workExperience.map((work, index) => (
        <Card
          key={index}
          position={work.position}
          companyName={work.companyName}
          city={work.city}
          startDate={work.startDate}
          endDate={work.endDate}
          responsibilities={work.responsibilities}
          achievements={work.achievements}
        />
      ))}
    </div>
  );
};

export default ExperiencePage;
