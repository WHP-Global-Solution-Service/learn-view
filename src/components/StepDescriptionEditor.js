"use client";

import { useState } from "react";
import dynamic from "next/dynamic";

const ReactQuill = dynamic(() => import("react-quill-new"), { ssr: false });
import "react-quill-new/dist/quill.snow.css";

export default function StepDescriptionEditor({ titile, value, onChange }) {
  const modules = {
    toolbar: [
      [{ size: ["small", false, "large", "huge"] }],
      ["bold", "italic", "underline"],
      [{ color: [] }, { background: [] }],
      [{ align: [] }],
      [{ list: "ordered" }],
      ["clean"],
    ],
  };

  const formats = [
    "size",
    "bold",
    "italic",
    "underline",
    "color",
    "background",
    "align",
    "list",
  ];

  return (
    <div className="my-4">
      <label className="font-medium">{titile || "Step Description"}</label>

      <ReactQuill
        theme="snow"
        value={value}
        onChange={onChange}
        modules={modules}
        formats={formats}
        className="bg-white rounded-md"
      />
    </div>
  );
}
