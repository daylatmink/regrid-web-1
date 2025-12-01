import React from "react";

type StatusVariant = "success" | "error";

type StatusPopupProps = {
  variant: StatusVariant;
  title?: string;
};

const labels: Record<StatusVariant, string> = {
  success: "\u0110\u00c1 L\u01afu",
  error: "\u0110\u00e3 x\u1ea3y ra l\u1ed7i",
};

const StatusPopup: React.FC<StatusPopupProps> = ({ variant, title }) => (
  <div className={`status-popup ${variant}`}>
    <div className="status-icon" aria-hidden />
    <div className="status-text">{title ?? labels[variant]}</div>
  </div>
);

export default StatusPopup;
