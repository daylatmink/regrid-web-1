import React from "react";
import { ReloadOutlined, SendOutlined, TeamOutlined } from "@ant-design/icons";
import type { LineSeries, PieData, ScenarioRow, StatCard } from "../types/dashboard";

export const statCards: StatCard[] = [
  {
    title: "Bệnh nhân đang theo dõi",
    value: "300",
    change: "+9%",
    icon: <TeamOutlined />,
    action: "Tạo mới",
  },
  {
    title: "Tỷ lệ phản hồi",
    value: "80%",
    change: "+9%",
    icon: <SendOutlined />,
    action: "Chi tiết",
  },
  {
    title: "Tỷ lệ tái khám",
    value: "80%",
    change: "+9%",
    icon: <ReloadOutlined />,
    action: "Chi tiết",
  },
];

export const scenarios: ScenarioRow[] = [
  { name: "Nhắc tái khám", patients: 50, sent: 250, responses: 200, effectiveness: 80 },
  { name: "Nhắc tái khám", patients: 50, sent: 250, responses: 200, effectiveness: 80 },
];

export const lineLabels = ["9/10", "18/10", "25/10", "1/11", "8/11", "15/11", "22/11"];

export const lineSeries: LineSeries[] = [
  { name: "Tin nhắn đã gửi", color: "#7477f5", values: [18, 28, 37, 52, 44, 60, 72] },
  { name: "Gửi thành công", color: "#ed927c", values: [24, 34, 40, 68, 70, 92, 80] },
  { name: "Gửi thất bại", color: "#f7c87a", values: [10, 18, 24, 32, 22, 38, 40] },
  { name: "Phản hồi", color: "#67c8ac", values: [8, 18, 28, 34, 42, 58, 64] },
];

export const pieData: PieData = {
  successPercent: 33.83,
  failPercent: 66.17,
  total: 121,
};
