"use client";
import { useState } from "react";
import CreateTopicForm from "./CreateTopicForm";

export default function CreateTopicButton() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* ปุ่มเปิด Modal */}
      <button
        className="bg-red-800 hover:bg-red-400 text-white px-4 py-2 rounded-lg shadow-md transition text-[14px] cursor-pointer"
        onClick={() => setIsOpen(true)}
      >
        Create Department
      </button>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/30 backdrop-blur-xs z-1 ">
          <div className="bg-white p-6 rounded-lg shadow-lg w-[350px]">
            <div className="flex justify-between items-center mb-4">
              <div className="text-[14px] sm:text-base font-semibold">
                Create New Department
              </div>
              <button
                className="text-gray-500 hover:text-gray-700 text-[16px] cursor-pointer"
                onClick={() => setIsOpen(false)}
              >
                ✖
              </button>
            </div>

            <CreateTopicForm closeModal={() => setIsOpen(false)} />
          </div>
        </div>
      )}
    </>
  );
}
