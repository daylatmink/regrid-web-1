import React from "react";
import { ArrowUpOutlined } from "@ant-design/icons";
import type { StatCard as StatCardType } from "../../types/dashboard";

const StatCard: React.FC<StatCardType> = ({ title, value, change, icon, action }) => (
  <div className="stat-card">
    <div className="stat-top">
      <span className="stat-label">{title}</span>
      <ArrowUpOutlined className="trend-icon" />
    </div>
    <div className="stat-main">
      <div className="stat-value">{value}</div>
      <div className="stat-change">{change}</div>
    </div>
    <div className="stat-footer">
      <button className="pill-button">{action}</button>
      <div className="stat-icon">{icon}</div>
    </div>
  </div>
);

export default StatCard;
