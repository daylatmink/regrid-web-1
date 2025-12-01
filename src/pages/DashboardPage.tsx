import React from "react";
import StatCard from "../components/cards/StatCard";
import LineChart from "../components/charts/LineChart";
import PieChart from "../components/charts/PieChart";
import ScenarioTable from "../components/tables/ScenarioTable";
import {
  statCards,
  lineLabels,
  lineSeries,
  scenarios,
  pieData,
} from "../data/dashboard";

const DashboardPage: React.FC = () => (
  <>
    <section className="stat-grid">
      {statCards.map((card) => (
        <StatCard key={card.title} {...card} />
      ))}
    </section>

    <section className="charts-grid">
      <LineChart labels={lineLabels} series={lineSeries} />
      <PieChart {...pieData} />
    </section>

    <ScenarioTable data={scenarios} />
  </>
);

export default DashboardPage;
