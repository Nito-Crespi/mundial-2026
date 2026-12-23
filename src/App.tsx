import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ConfigProvider } from "antd";
import esES from "antd/locale/es_ES";
import { Navigation } from "./components/Navigation";
import { MatchesPage } from "./pages/MatchesPage";
import { GroupsPage } from "./pages/GroupsPage";
import { StadiumsPage } from "./pages/StadiumsPage";
import SiteFooter from "./components/SiteFooter";

function App() {
  return (
    <ConfigProvider
      locale={esES}
      theme={{
        token: {
          colorPrimary: "#006847",
          borderRadius: 8,
          fontFamily:
            '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        },
      }}
    >
      <BrowserRouter>
        <main className="fixture">
          <div className="header-banner">
            <h1>⚽ Mundial 2026 · Fixture</h1>
            <p>
              Estados Unidos · Canadá · México — del 11 de junio al 19 de julio
              de 2026
            </p>
          </div>

          <Navigation />

          <Routes>
            <Route path="/" element={<MatchesPage />} />
            <Route path="/grupos" element={<GroupsPage />} />
            <Route path="/estadios" element={<StadiumsPage />} />
          </Routes>
        </main>
        <SiteFooter />
      </BrowserRouter>
    </ConfigProvider>
  );
}

export default App;
