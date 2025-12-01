import React, { useState } from "react";

type Mode = "welcome" | "login" | "signup";

type AuthLandingProps = {
  onEnter: () => void;
};

const AuthLanding: React.FC<AuthLandingProps> = ({ onEnter }) => {
  const [mode, setMode] = useState<Mode>("welcome");
  const [form, setForm] = useState({ email: "", password: "", confirm: "" });

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    onEnter();
  };

  const renderTabs = (active: "login" | "signup") => (
    <div className="auth-tabs">
      <button
        type="button"
        className={`auth-tab ${active === "login" ? "active" : ""}`}
        onClick={() => setMode("login")}
      >
        Đăng nhập
      </button>
      <button
        type="button"
        className={`auth-tab ${active === "signup" ? "active" : ""}`}
        onClick={() => setMode("signup")}
      >
        Đăng ký
      </button>
    </div>
  );

  const renderForm = (isSignup: boolean) => (
    <form className="auth-form" onSubmit={handleSubmit}>
      {renderTabs(isSignup ? "signup" : "login")}
      <input
        className="auth-input"
        placeholder={isSignup ? "Gmail/ Số điện thoại" : "Tên đăng nhập"}
        value={form.email}
        onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
        required
      />
      <input
        className="auth-input"
        placeholder="Mật khẩu"
        type="password"
        value={form.password}
        onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
        required
      />
      {isSignup ? (
        <input
          className="auth-input"
          placeholder="Xác nhận mật khẩu"
          type="password"
          value={form.confirm}
          onChange={(e) => setForm((prev) => ({ ...prev, confirm: e.target.value }))}
          required
        />
      ) : (
        <div className="auth-inline">
          <button type="button" className="auth-link">
            Quên mật khẩu?
          </button>
        </div>
      )}
      <button type="submit" className="gradient-btn">
        Tiếp tục
      </button>
      {!isSignup && (
        <>
          <div className="divider">
            <span />
            <em>HOẶC</em>
            <span />
          </div>
          <div className="social-row">
            <button type="button" className="social-btn fb" aria-label="Facebook">
              f
            </button>
            <button type="button" className="social-btn gm" aria-label="Gmail">
              G
            </button>
            <button type="button" className="social-btn zalo" aria-label="Zalo">
              Z
            </button>
          </div>
        </>
      )}
    </form>
  );

  return (
    <div className="auth-shell">
      <div className="petal-layer" />
      {mode === "welcome" ? (
        <div className="auth-card hero-card">
          <div className="brand-top">
            <div className="brand-mark">R</div>
            <div className="brand-name">REGRID</div>
          </div>
          <div className="hero-content">
            <div className="hero-title">WELCOME TO REGRIDS</div>
            <div className="hero-sub">
              Hệ thống giúp phòng khám gửi tin nhắn chăm sóc
              <br />
              bệnh nhân tự động qua Zalo OA
            </div>
            <div className="hero-actions">
              <button className="gradient-btn" onClick={() => setMode("login")} type="button">
                Bắt đầu
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="auth-card">{renderForm(mode === "signup")}</div>
      )}
    </div>
  );
};

export default AuthLanding;
