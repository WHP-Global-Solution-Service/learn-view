"use client";
import { useState } from "react";

export default function CreateTopicForm({ closeModal }) {
  const [topicName, setTopicName] = useState("");
  const [error, setError] = useState("");

  const handleCreate = () => {
    if (!topicName.trim()) {
      setError("Department name is required.");
      return;
    }

    // TODO: ส่ง topicName ไป backend หรือบันทึกข้อมูลที่ต้องการ

    // ปิด Modal หลังจากสร้างเสร็จ
    closeModal();
  };

  return (
    <div>
      <input
        type="text"
        className="w-full p-2 border border-gray-300 rounded-lg mb-2 text-[14px]"
        placeholder="Enter Department name..."
        value={topicName}
        onChange={(e) => {
          setTopicName(e.target.value);
          setError("");
        }}
      />

      {error && (
        <div className="text-red-500 text-[14px] mb-2 text-start">{error}</div>
      )}

      <button
        className="w-full bg-red-800 hover:bg-red-400 text-white px-4 py-2 rounded-lg shadow-md transition text-[14px] cursor-pointer"
        onClick={handleCreate}
      >
        Create
      </button>
    </div>
  );
}
