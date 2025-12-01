import React, { useMemo, useState } from "react";
import {
  ArrowLeftOutlined,
  DownOutlined,
  EllipsisOutlined,
  PlusOutlined,
  SearchOutlined,
  TeamOutlined,
} from "@ant-design/icons";
import { careScenarios, type CareScenario } from "../data/careScenarios";

type BuilderStep = {
  id: string;
  time: string;
  title: string;
  message: string;
};

const newStep = (index: number): BuilderStep => ({
  id: `step-${Date.now()}-${index}`,
  time: "",
  title: "",
  message: "",
});

const CareScenariosPage: React.FC = () => {
  const [list, setList] = useState<CareScenario[]>(careScenarios);
  const [view, setView] = useState<"list" | "prompt" | "builder">("list");
  const [promptText, setPromptText] = useState("");
  const [basicInfo, setBasicInfo] = useState({ name: "", owner: "", description: "" });
  const [steps, setSteps] = useState<BuilderStep[]>(() => [newStep(1), newStep(2)]);

  const toggleScenario = (id: string) => {
    setList((prev) => prev.map((item) => (item.id === id ? { ...item, active: !item.active } : item)));
  };

  const resetFlow = () => {
    setPromptText("");
    setBasicInfo({ name: "", owner: "", description: "" });
    setSteps([newStep(1), newStep(2)]);
    setView("list");
  };

  const duplicateStep = (id: string) => {
    setSteps((prev) => {
      const idx = prev.findIndex((step) => step.id === id);
      if (idx === -1) return prev;
      const clone = { ...prev[idx], id: newStep(prev.length + 1).id };
      const next = [...prev];
      next.splice(idx + 1, 0, clone);
      return next;
    });
  };

  const removeStep = (id: string) => {
    setSteps((prev) => (prev.length > 1 ? prev.filter((step) => step.id !== id) : prev));
  };

  const addStep = () => {
    setSteps((prev) => [...prev, newStep(prev.length + 1)]);
  };

  const handleSave = () => {
    console.log({ promptText, basicInfo, steps });
    setView("list");
  };

  const listView = useMemo(
    () => (
      <>
        <div className="patients-toolbar">
          <div className="search-box">
            <SearchOutlined />
            <input placeholder="Tìm kiếm" />
          </div>
          <button className="filter-button">
            Lọc theo <DownOutlined />
          </button>
        </div>

        <div className="care-grid">
          <div className="care-card create-card" role="button" tabIndex={0} onClick={() => setView("prompt")}>
            <div className="create-icon">
              <PlusOutlined />
            </div>
            <div className="create-text">Tạo mới</div>
          </div>

          {list.map((item) => (
            <div className="care-card" key={item.id}>
              <div className="care-card-head">
                <div className="care-title">{item.title}</div>
                <EllipsisOutlined />
              </div>
              <div className="care-image" style={{ backgroundImage: `url(${item.image})` }} />
              <div className="care-meta">
                <span className="care-desc">{item.description}</span>
                <span className="care-count">
                  <TeamOutlined /> {item.count}
                </span>
              </div>
              <div className="care-toggle">
                <button
                  className={`pill ${item.active ? "on" : ""}`}
                  aria-pressed={item.active}
                  onClick={() => toggleScenario(item.id)}
                >
                  <div className="knob" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </>
    ),
    [list]
  );

  return (
    <div className="page-section">
      {view === "list" && listView}

      {view === "prompt" && (
        <div className="creation-prompt">
          <button className="back-link" onClick={resetFlow}>
            <ArrowLeftOutlined /> Quay lại danh sách
          </button>
          <textarea
            className="prompt-area"
            placeholder="Nhập miêu tả kịch bản mong muốn..."
            value={promptText}
            onChange={(e) => setPromptText(e.target.value)}
          />
          <div className="prompt-actions">
            <button className="primary-btn" onClick={() => setView("builder")}>
              Tạo kịch bản
            </button>
          </div>
        </div>
      )}

      {view === "builder" && (
        <div className="builder-stack">
          <button className="back-link" onClick={() => setView("prompt")}>
            <ArrowLeftOutlined /> Quay lại miêu tả
          </button>

          <div className="panel builder-card">
            <div className="panel-title">Thông tin chung</div>
            <div className="field-grid two-col">
              <label className="field-block">
                <span className="field-label">Tên kịch bản</span>
                <input
                  className="text-input"
                  placeholder="Ví dụ: Theo dõi sau điều trị tim mạch"
                  value={basicInfo.name}
                  onChange={(e) => setBasicInfo((prev) => ({ ...prev, name: e.target.value }))}
                />
              </label>
              <label className="field-block">
                <span className="field-label">Người phụ trách</span>
                <input
                  className="text-input"
                  placeholder="Nhập tên bác sĩ hoặc nhân viên"
                  value={basicInfo.owner}
                  onChange={(e) => setBasicInfo((prev) => ({ ...prev, owner: e.target.value }))}
                />
              </label>
            </div>
            <label className="field-block">
              <span className="field-label">Mô tả</span>
              <textarea
                className="text-area"
                placeholder="Mô tả ngắn gọn về mục tiêu của kịch bản..."
                value={basicInfo.description}
                onChange={(e) => setBasicInfo((prev) => ({ ...prev, description: e.target.value }))}
              />
            </label>
          </div>

          {steps.map((step, index) => (
            <div className="panel step-card" key={step.id}>
              <div className="panel-title">Bước {index + 1}</div>
              <div className="field-grid two-col">
                <label className="field-block">
                  <span className="field-label">Thời điểm gửi</span>
                  <input
                    className="text-input"
                    placeholder="Ví dụ: Sau 3 ngày"
                    value={step.time}
                    onChange={(e) =>
                      setSteps((prev) =>
                        prev.map((item) => (item.id === step.id ? { ...item, time: e.target.value } : item))
                      )
                    }
                  />
                </label>
                <label className="field-block">
                  <span className="field-label">Tiêu đề tin nhắn</span>
                  <input
                    className="text-input"
                    placeholder="Ví dụ: Hỏi thăm tình trạng sau điều trị"
                    value={step.title}
                    onChange={(e) =>
                      setSteps((prev) =>
                        prev.map((item) => (item.id === step.id ? { ...item, title: e.target.value } : item))
                      )
                    }
                  />
                </label>
              </div>
              <label className="field-block">
                <span className="field-label">Nội dung tin nhắn</span>
                <textarea
                  className="text-area"
                  placeholder="Nhập nội dung tin nhắn gửi đến bệnh nhân..."
                  value={step.message}
                  onChange={(e) =>
                    setSteps((prev) =>
                      prev.map((item) => (item.id === step.id ? { ...item, message: e.target.value } : item))
                    )
                  }
                />
              </label>
              <div className="step-actions">
                <button className="ghost-btn" onClick={() => duplicateStep(step.id)}>
                  Nhân bản bước
                </button>
                <button className="ghost-btn danger" onClick={() => removeStep(step.id)}>
                  Xóa bước
                </button>
              </div>
            </div>
          ))}

          <button className="ghost-btn add-step" onClick={addStep}>
            Thêm bước mới
          </button>

          <div className="builder-actions">
            <button className="primary-btn" onClick={handleSave}>
              Lưu kịch bản
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CareScenariosPage;
