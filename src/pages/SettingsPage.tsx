import React, { useMemo, useState } from "react";
import { LeftOutlined, RightOutlined, TeamOutlined } from "@ant-design/icons";

export type SettingsSection = "account" | "zalo" | "security";
type CategoryKey = "doctor" | "manager" | "reception";

const securityCategories: { key: CategoryKey; label: string }[] = [
  { key: "doctor", label: "Bác sĩ" },
  { key: "manager", label: "Quản lý" },
  { key: "reception", label: "Lễ tân" },
];

const securityAccounts = {
  doctor: new Array(6).fill(0).map((_, i) => ({
    id: `doc-${i}`,
    name: "Tên",
    phone: "000000",
    email: "xxxxx",
    active: false,
  })),
  manager: new Array(4).fill(0).map((_, i) => ({
    id: `mgr-${i}`,
    name: "Tên",
    phone: "000000",
    email: "xxxxx",
    active: true,
  })),
  reception: new Array(3).fill(0).map((_, i) => ({
    id: `rec-${i}`,
    name: "Tên",
    phone: "000000",
    email: "xxxxx",
    active: true,
  })),
};

type SettingsProps = {
  section: SettingsSection;
  onSectionChange: (section: SettingsSection) => void;
};

const SettingsPage: React.FC<SettingsProps> = ({ section, onSectionChange }) => {
  const [role, setRole] = useState<"admin" | "staff">("admin");
  const [category, setCategory] = useState<CategoryKey>("doctor");

  const accounts = useMemo(() => securityAccounts[category], [category]);

  return (
    <div className="page-section settings-wrap">
      <div className="settings-tabs">
        <button
          className={`tab-pill ${section === "account" ? "active" : ""}`}
          onClick={() => onSectionChange("account")}
        >
          Tài khoản & Người dùng
        </button>
        <button
          className={`tab-pill ${section === "zalo" ? "active" : ""}`}
          onClick={() => onSectionChange("zalo")}
        >
          Kết nối Zalo OA
        </button>
        <button
          className={`tab-pill ${section === "security" ? "active" : ""}`}
          onClick={() => onSectionChange("security")}
        >
          Bảo mật và phân quyền
        </button>
      </div>

      {section === "account" && (
        <div className="settings-card">
          <div className="settings-field">
            <span className="settings-label">Tài khoản:</span>
            <span className="settings-value">XXXXXXXXXX</span>
          </div>
          <div className="settings-field">
            <span className="settings-label">Ngày:</span>
            <span className="settings-value">xx/xx/xxxx</span>
          </div>
          <div className="settings-field">
            <span className="settings-label">Email:</span>
            <span className="settings-value">XXXX@gmail.com</span>
          </div>

          <div className="settings-role-title">Vai trò</div>
          <div className="role-group">
            <button
              className={`role-pill ${role === "admin" ? "active" : ""}`}
              onClick={() => setRole("admin")}
            >
              Admin
            </button>
            <button
              className={`role-pill ${role === "staff" ? "active" : ""}`}
              onClick={() => setRole("staff")}
            >
              Nhân viên
            </button>
          </div>

          <div className="settings-actions">
            <button className="ghost-btn">Chỉnh sửa</button>
            <button className="ghost-btn danger">Xóa</button>
            <button className="ghost-btn">Đổi mật khẩu</button>
            <button className="ghost-btn">Đăng xuất</button>
          </div>
        </div>
      )}

      {section === "zalo" && (
        <div className="panel">
          <div className="panel-title">Kết nối Zalo OA</div>
          <div className="placeholder">
            Form kết nối Zalo OA sẽ được bổ sung.
          </div>
        </div>
      )}

      {section === "security" && (
        <div className="security-layout">
          <div className="security-left">
            <div className="security-title">Danh sách tài khoản</div>
            <div className="legend">
              <span className="dot red" />
              Dừng hoạt động
              <span className="dot green" />
              Đang hoạt động
            </div>
            <div className="security-categories">
              {securityCategories.map((item) => (
                <button
                  key={item.key}
                  className={`category-pill ${category === item.key ? "active" : ""}`}
                  onClick={() => setCategory(item.key)}
                >
                  <TeamOutlined /> {item.label}
                  <span className="arrow">
                    {category === item.key ? <LeftOutlined /> : <RightOutlined />}
                  </span>
                </button>
              ))}
            </div>
          </div>
          <div className="security-right">
            <div className="account-grid">
              {accounts.map((acc) => (
                <div className="account-card" key={acc.id}>
                  <div className="account-head">
                    <div className="account-name">{acc.name}</div>
                    <span className={`dot ${acc.active ? "green" : "red"}`} />
                  </div>
                  <div className="account-field">SĐT: {acc.phone}</div>
                  <div className="account-field">Email: {acc.email}</div>
                  <button className="ghost-btn">Chỉnh sửa</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SettingsPage;
