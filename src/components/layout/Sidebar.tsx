import React from "react";
import {
  DashboardOutlined,
  MenuOutlined,
  QuestionCircleOutlined,
  SettingOutlined,
  TeamOutlined,
  UserSwitchOutlined,
} from "@ant-design/icons";
import type { SettingsSection } from "../../pages/SettingsPage";

export type PageKey = "dashboard" | "patients" | "care" | "settings" | "help";

type NavItemProps = {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick?: () => void;
};

type SidebarProps = {
  activeKey: PageKey;
  onNavigate: (key: PageKey) => void;
  settingsSection: SettingsSection;
  onSettingsNavigate: (section: SettingsSection) => void;
};

const items: { key: PageKey; label: string; icon: React.ReactNode }[] = [
  { key: "dashboard", label: "Dashboard", icon: <DashboardOutlined /> },
  { key: "patients", label: "Bệnh nhân", icon: <TeamOutlined /> },
  { key: "care", label: "Kịch bản chăm sóc", icon: <UserSwitchOutlined /> },
  { key: "settings", label: "Cài đặt", icon: <SettingOutlined /> },
  { key: "help", label: "Trợ giúp", icon: <QuestionCircleOutlined /> },
];

const NavItem: React.FC<NavItemProps> = ({ icon, label, active, onClick }) => (
  <div className={`nav-item ${active ? "active" : ""}`} onClick={onClick} role="button">
    <span className="nav-icon">{icon}</span>
    <span>{label}</span>
  </div>
);

const Sidebar: React.FC<SidebarProps> = ({ activeKey, onNavigate, settingsSection, onSettingsNavigate }) => (
  <aside className="sidebar">
    <div className="brand">
      <div className="brand-mark">R</div>
      <div>
        <div className="brand-title">Regrid</div>
        <div className="brand-sub">Care</div>
      </div>
    </div>
    <nav className="nav">
      <div className="nav-section">
        <button className="menu-toggle" aria-label="M\u1edf menu">
          <MenuOutlined />
        </button>
      </div>
      <div className="nav-section">
        {items.map((item) =>
          item.key === "settings" ? (
            <div key={item.key}>
              <NavItem
                icon={item.icon}
                label={item.label}
                active={activeKey === item.key}
                onClick={() => onNavigate(item.key)}
              />
              {activeKey === "settings" && (
                <div className="subnav">
                  <button
                    className={`subnav-item ${settingsSection === "account" ? "active" : ""}`}
                    onClick={() => onSettingsNavigate("account")}
                  >
                    Tài khoản & người dùng
                  </button>
                  <button
                    className={`subnav-item ${settingsSection === "zalo" ? "active" : ""}`}
                    onClick={() => onSettingsNavigate("zalo")}
                  >
                    Kết nối Zalo OA
                  </button>
                  <button
                    className={`subnav-item ${settingsSection === "security" ? "active" : ""}`}
                    onClick={() => onSettingsNavigate("security")}
                  >
                    Bảo mật và phân quyền
                  </button>
                </div>
              )}
            </div>
          ) : (
            <NavItem
              key={item.key}
              icon={item.icon}
              label={item.label}
              active={activeKey === item.key}
              onClick={() => onNavigate(item.key)}
            />
          )
        )}
      </div>
    </nav>
  </aside>
);

export default Sidebar;
