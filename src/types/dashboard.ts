import React from "react";

export type StatCard = {
  title: string;
  value: string;
  change: string;
  icon: React.ReactNode;
  action: string;
};

export type ScenarioRow = {
  name: string;
  patients: number;
  sent: number;
  responses: number;
  effectiveness: number;
};

export type LineSeries = {
  name: string;
  color: string;
  values: number[];
};

export type PieData = {
  successPercent: number;
  failPercent: number;
  total: number;
};
