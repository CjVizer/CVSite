import { BrowserRouter, Routes, Route } from "react-router-dom";
import s from "./app.module.css";
import Header from "./components/header/Header";
import MainPage from "./components/pages/main/main";
import AboutPage from "./components/pages/about/about";
import ExperiencePage from "./components/pages/experience/experience";
import SkillsPage from "./components/pages/skills/skills";
import ProjectsPage from "./components/pages/projects/projects";
import ContactsPage from "./components/pages/contacts/contacts";
import Footer from "./components/footer/Footer";

function App() {
  return (
    <>
      <BrowserRouter>
        <Header />
        <main className={s.mainContent}>
          <Routes>
            <Route path="/" element={<MainPage></MainPage>} />
            <Route path="/about" element={<AboutPage></AboutPage>} />
            <Route path="/experience" element={<ExperiencePage></ExperiencePage>} />
            <Route path="/skills" element={<SkillsPage></SkillsPage>} />
            <Route path="/projects" element={<ProjectsPage></ProjectsPage>} />
            <Route path="/contacts" element={<ContactsPage></ContactsPage>} />
          </Routes>
        </main>
        <Footer />
      </BrowserRouter>
    </>
  );
}

export default App;
