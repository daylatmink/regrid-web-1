import React, { useMemo, useState } from "react";
import { BellOutlined, UserOutlined } from "@ant-design/icons";
import DashboardPage from "./pages/DashboardPage";
import PatientsPage from "./pages/PatientsPage";
import CareScenariosPage from "./pages/CareScenariosPage";
import SettingsPage, { type SettingsSection } from "./pages/SettingsPage";
import Sidebar, { type PageKey } from "./components/layout/Sidebar";
import AuthLanding from "./pages/AuthLanding";
import "./App.css";

const pageTitles: Record<PageKey, string> = {
  dashboard: "Dashboard",
  patients: "Bệnh nhân",
  care: "Kịch bản chăm sóc",
  settings: "Cài đặt",
  help: "Trợ Giúp",
};

const placeholder = (label: string) => (
  <div className="panel">
    <div className="panel-title">{label}</div>
    <div className="placeholder">Nội dung sẽ được bổ sung sau.</div>
  </div>
);

function App() {
  const [enteredApp, setEnteredApp] = useState(false);
  const [page, setPage] = useState<PageKey>("dashboard");
  const [settingsSection, setSettingsSection] = useState<SettingsSection>("account");

  if (!enteredApp) {
    return <AuthLanding onEnter={() => setEnteredApp(true)} />;
  }

  const content = useMemo(() => {
    switch (page) {
      case "dashboard":
        return <DashboardPage />;
      case "patients":
        return <PatientsPage />;
      case "care":
        return <CareScenariosPage />;
      case "settings":
        return <SettingsPage section={settingsSection} onSectionChange={setSettingsSection} />;
      case "help":
        return placeholder("Trợ Giúp");
      default:
        return <DashboardPage />;
    }
  }, [page, settingsSection]);

  return (
    <div className="app-shell">
      <Sidebar
        activeKey={page}
        onNavigate={setPage}
        settingsSection={settingsSection}
        onSettingsNavigate={(section) => {
          setPage("settings");
          setSettingsSection(section);
        }}
      />
      <div className="content">
        <header className="header">
          <div className="page-title">{pageTitles[page]}</div>
          <div className="header-actions">
            <BellOutlined />
            <UserOutlined />
          </div>
        </header>
        {content}
      </div>
    </div>
  );
}

export default App;
