"use client";
import { useState, useEffect } from "react";
import FileUpload from "./FileUpload";
import StepDescriptionEditor from "./StepDescriptionEditor";

export default function StepForm({ index, step, onStepChange, onDelete }) {
  const [name, setName] = useState(step.name);
  const [description, setDescription] = useState(step.description);
  const [file, setFile] = useState(step.file);

  // สถานะย่อ/ขยาย
  const [collapsed, setCollapsed] = useState(true);

  // Sync state back to parent
  useEffect(() => {
    onStepChange({ name, description, file });
  }, [name, description, file]);

  return (
    <div className="rounded-xl p-5 my-4 bg-white shadow-md hover:shadow-lg transition-shadow duration-300 relative">
      {/* Header / Collapse Toggle */}
      <div
        className="flex justify-between items-center cursor-pointer"
        onClick={() => setCollapsed(!collapsed)}
      >
        <h3 className="text-lg font-bold">Step {index + 1}</h3>

        <div className="flex gap-2">
          {/* ปุ่มย่อ/ขยาย */}
          <button className="px-3 py-1 bg-gray-200 rounded-lg text-sm">
            {collapsed ? "Expand" : "Collapse"}
          </button>

          {/* Delete */}
          <button
            onClick={(e) => {
              e.stopPropagation(); // ป้องกัน collapse ทำงานตอนกด Delete
              onDelete(index);
            }}
            className="px-3 py-1 bg-red-500 text-white rounded-lg text-sm"
          >
            Delete
          </button>
        </div>
      </div>

      {/* Content area */}
      {!collapsed && (
        <div className="mt-4">
          <label className="font-medium">Step title</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none mb-4"
          />

          <StepDescriptionEditor
            value={description}
            onChange={setDescription}
          />

          <FileUpload
            label="Upload Step Media"
            mode="mixed"
            onFileUpload={(file) => setFile(file)}
          />
        </div>
      )}
    </div>
  );
}
