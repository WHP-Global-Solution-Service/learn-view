"use client";
import { useState } from "react";
import Image from "next/image";

export default function FileUpload({ label, onFileUpload, mode = "mixed" }) {
  const [files, setFiles] = useState([]);
  const [error, setError] = useState(null);

  const MAX_IMAGE = mode === "mixed" ? 2 : 1;
  const MAX_SIZE_MB = 15;

  const handleFileChange = (e) => {
    const uploadedFile = e.target.files[0];
    if (!uploadedFile) return;

    const isImage = uploadedFile.type.startsWith("image");
    const isVideo = uploadedFile.type.startsWith("video");

    if (mode === "image-only" && isVideo) {
      setError("อัปโหลดได้เฉพาะรูปภาพเท่านั้น");
      return;
    }

    if (uploadedFile.size > MAX_SIZE_MB * 1024 * 1024) {
      setError(`ไฟล์ต้องมีขนาดไม่เกิน ${MAX_SIZE_MB}MB`);
      return;
    }

    if (mode === "mixed") {
      if (files.some((f) => f.type === "video")) {
        setError("มีวิดีโอแล้ว สามารถอัปโหลดได้เพียง 1 ไฟล์เท่านั้น");
        return;
      }

      if (isVideo && files.length > 0) {
        setError("ไม่สามารถอัปโหลดวิดีโอเมื่อมีรูปภาพอยู่แล้ว");
        return;
      }

      if (isImage && files.length >= MAX_IMAGE) {
        setError(`อัปโหลดรูปภาพได้สูงสุด ${MAX_IMAGE} รูป`);
        return;
      }
    }

    setError(null);

    const newFile = {
      file: uploadedFile,
      url: URL.createObjectURL(uploadedFile),
      type: isVideo ? "video" : "image",
    };

    // --- แก้ตรงนี้ ---
    let updatedFiles = mode === "image-only" ? [newFile] : [...files, newFile];

    setFiles(updatedFiles);
    onFileUpload(updatedFiles.map((f) => f.file));
  };

  // ✅ ต้องอยู่นอก handleFileChange
  const removeFile = (index) => {
    const updated = files.filter((_, i) => i !== index);
    setFiles(updated);
    onFileUpload(updated.map((f) => f.file));
  };

  return (
    <div className="my-6 p-5 rounded-xl bg-white shadow-[0_2px_8px_rgba(0,0,0,0.06)] border border-gray-200">
      <label className="block text-base font-bold text-gray-800 mb-1">
        {label}
      </label>

      {mode === "image-only" ? (
        <p className="text-sm text-blue-600 bg-blue-50 p-2 rounded-lg border border-blue-100 mb-4">
          รองรับเฉพาะรูปภาพเท่านั้น · จำกัด 1 รูป · ขนาดสูงสุด {MAX_SIZE_MB}MB
        </p>
      ) : (
        <p className="text-sm text-purple-600 bg-purple-50 p-2 rounded-lg border border-purple-100 mb-4">
          อัปโหลดรูปได้สูงสุด {MAX_IMAGE} รูป หรือวิดีโอ 1 ไฟล์ · สูงสุด{" "}
          {MAX_SIZE_MB}MB
        </p>
      )}

      <label
        className="inline-flex items-center justify-center 
  px-4 py-2 border border-gray-300 rounded-lg text-sm 
  cursor-pointer bg-white hover:bg-gray-100 transition"
      >
        อัปโหลดไฟล์
        <input type="file" className="hidden" onChange={handleFileChange} />
      </label>

      {files.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          {files.map((item, idx) => (
            <div key={idx} className="flex flex-col items-center gap-2">
              {item.type === "video" ? (
                <video
                  src={item.url}
                  controls
                  className="w-full rounded-lg shadow-md"
                />
              ) : (
                <Image
                  src={item.url}
                  width={500}
                  height={300}
                  alt="preview"
                  className="w-full rounded-lg shadow-md object-cover"
                />
              )}

              <button
                onClick={() => removeFile(idx)}
                className="bg-red-500 text-white px-3 py-1.5 rounded-lg text-sm shadow"
              >
                ลบไฟล์นี้
              </button>
            </div>
          ))}
        </div>
      )}

      {error && <p className="text-red-500 mt-2">{error}</p>}
    </div>
  );
}
