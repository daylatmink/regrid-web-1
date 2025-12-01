import React from "react";
import type { PieData } from "../../types/dashboard";

const PieChart: React.FC<PieData> = ({ successPercent, failPercent, total }) => (
  <div className="panel pie-panel">
    <div className="panel-title">Tổng quan</div>
    <div className="pie-wrap">
      <div
        className="pie"
        style={{
          backgroundImage: `conic-gradient(#4b6ef5 0% ${failPercent}%, #6fb8ce ${failPercent}% 100%)`,
        }}
      >
        <div className="pie-center">
          <div className="pie-number">{total}</div>
          <div className="pie-label">Tin nhắn</div>
        </div>
      </div>
      <div className="pie-legend">
        <div className="legend-item">
          <span className="dot" style={{ backgroundColor: "#6fb8ce" }} />
          Thành công <span className="legend-value">{successPercent}%</span>
        </div>
        <div className="legend-item">
          <span className="dot" style={{ backgroundColor: "#4b6ef5" }} />
          Thất bại <span className="legend-value">{failPercent}%</span>
        </div>
      </div>
    </div>
  </div>
);

export default PieChart;
