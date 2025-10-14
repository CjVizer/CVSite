import MainPage from "./components/pages/main/main";
import AboutPage from "./components/pages/about/about";
import ExperiencePage from "./components/pages/experience/experience";
import SkillsPage from "./components/pages/skills/skills";
import ProjectsPage from "./components/pages/projects/projects";
import ContactsPage from "./components/pages/contacts/contacts";

export const ROUTES = [
  { to: "/", title: "Головна", element: <MainPage /> },
  { to: "/about", title: "Про мене", element: <AboutPage /> },
  { to: "/experience", title: "Досвід роботи", element: <ExperiencePage /> },
  { to: "/skills", title: "Навички", element: <SkillsPage /> },
  { to: "/projects", title: "Проекти", element: <ProjectsPage /> },
  { to: "/contacts", title: "Контакти", element: <ContactsPage /> },
];
