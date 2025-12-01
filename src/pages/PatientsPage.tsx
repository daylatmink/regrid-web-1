import React from "react";
import { DownOutlined, SearchOutlined, UploadOutlined } from "@ant-design/icons";
import { patients } from "../data/patients";

const PatientsPage: React.FC = () => (
  <div className="page-section">
    <div className="patients-toolbar">
      <div className="search-box">
        <SearchOutlined />
        <input placeholder="Tìm kiếm" />
      </div>
      <button className="filter-button">
        Lọc theo <DownOutlined />
      </button>
    </div>

    <button className="upload-bar" type="button">
      <div className="upload-left">
        <UploadOutlined />
        <span>Thêm mới</span>
      </div>
      <div className="upload-note">
        (Các định dạng được hỗ trợ: .xlsx, .csv, Tối đa 500MB)
      </div>
    </button>

    <div className="patient-table">
      <div className="patient-head">
        <div>Họ tên</div>
        <div>Số điện thoại</div>
        <div>Địa chỉ</div>
        <div>Dịch vụ</div>
      </div>
      {patients.map((row, idx) => (
        <div className="patient-row" key={`${row.phone}-${idx}`}>
          <div>{row.name}</div>
          <div>{row.phone}</div>
          <div>{row.address}</div>
          <div>{row.service}</div>
        </div>
      ))}
    </div>
  </div>
);

export default PatientsPage;
