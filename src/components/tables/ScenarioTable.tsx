import React from "react";
import { MessageOutlined, UserOutlined, UserSwitchOutlined } from "@ant-design/icons";
import type { ScenarioRow } from "../../types/dashboard";

type Props = {
  data: ScenarioRow[];
};

const ScenarioTable: React.FC<Props> = ({ data }) => (
  <div className="panel scenario-panel">
    <div className="panel-title">Kịch bản đang chạy</div>
    <div className="table">
      <div className="table-head">
        <div>Tên</div>
        <div>Bệnh nhân</div>
        <div>Đã gửi</div>
        <div>Phản hồi</div>
        <div>Hiệu quả</div>
      </div>
      {data.map((row, index) => (
        <div className="table-row" key={`${row.name}-${index}`}>
          <div>{row.name}</div>
          <div className="table-compact">
            {row.patients} <UserSwitchOutlined />
          </div>
          <div className="table-compact">
            {row.sent} <MessageOutlined />
          </div>
          <div className="table-compact">
            {row.responses} <UserOutlined />
          </div>
          <div>{row.effectiveness}%</div>
        </div>
      ))}
    </div>
  </div>
);

export default ScenarioTable;
