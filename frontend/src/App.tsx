import { BrowserRouter, Routes, Route } from "react-router-dom";
import s from "./app.module.css";
import { ROUTES } from "./routes";
import Header from "./components/header/Header";
import NoPage from "./components/pages/noPage/noPage";
import Footer from "./components/footer/Footer";

function App() {
  return (
    <>
      <BrowserRouter>
        <Header />
        <main className={s.mainContent}>
          <Routes>
            {ROUTES.map(({ to, element }) => (
              <Route path={to} element={element} />
            ))}
            <Route path="*" element={<NoPage />} />
          </Routes>
        </main>
        <Footer />
      </BrowserRouter>
    </>
  );
}

export default App;
