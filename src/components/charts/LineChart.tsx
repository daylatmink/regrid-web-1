import React from "react";
import { DropdownLabel } from "./shared";
import type { LineSeries } from "../../types/dashboard";

type Props = {
  labels: string[];
  series: LineSeries[];
};

const LineChart: React.FC<Props> = ({ labels, series }) => {
  const width = 660;
  const height = 260;
  const padding = 30;
  const maxValue = Math.max(...series.flatMap((s) => s.values), 100);
  const stepX = (width - padding * 2) / (labels.length - 1);
  const chartHeight = height - padding * 2;

  const toPoints = (values: number[]) =>
    values
      .map((value, index) => {
        const x = padding + stepX * index;
        const y = padding + chartHeight - (value / maxValue) * chartHeight;
        return `${x},${y}`;
      })
      .join(" ");

  const guideLines = [0.2, 0.4, 0.6, 0.8, 1].map((ratio) => ({
    y: padding + chartHeight - chartHeight * ratio,
    value: Math.round(maxValue * ratio),
  }));

  return (
    <div className="panel">
      <div className="panel-head">
        <DropdownLabel />
        <div className="panel-title">Số liệu tin nhắn đã gửi</div>
      </div>
      <div className="chart-wrap">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          preserveAspectRatio="none"
          className="line-chart"
          role="img"
          aria-label="Biểu đồ đường"
        >
          <g className="chart-grid">
            {guideLines.map((line) => (
              <g key={line.value}>
                <line x1={padding} x2={width - padding} y1={line.y} y2={line.y} />
                <text x={8} y={line.y + 4}>
                  {line.value}
                </text>
              </g>
            ))}
          </g>
          {series.map((serie) => (
            <g key={serie.name} className="series">
              <polyline points={toPoints(serie.values)} stroke={serie.color} />
              {serie.values.map((value, index) => {
                const x = padding + stepX * index;
                const y = padding + chartHeight - (value / maxValue) * chartHeight;
                return <circle key={`${serie.name}-${index}`} cx={x} cy={y} r={4} fill="#fff" stroke={serie.color} />;
              })}
            </g>
          ))}
          <g className="chart-labels">
            {labels.map((label, index) => {
              const x = padding + stepX * index;
              return (
                <text key={label} x={x} y={height - padding + 18}>
                  {label}
                </text>
              );
            })}
          </g>
        </svg>
        <div className="chart-legend">
          {series.map((serie) => (
            <div className="legend-item" key={serie.name}>
              <span className="dot" style={{ backgroundColor: serie.color }} />
              {serie.name}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LineChart;
