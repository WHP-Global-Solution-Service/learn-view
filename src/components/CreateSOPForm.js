"use client";
import { useState } from "react";
import StepForm from "./StepForm";
import FileUpload from "./FileUpload";
import StepDescriptionEditor from "./StepDescriptionEditor";

export default function CreateSOPForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [mainImage, setMainImage] = useState(null);
  const [steps, setSteps] = useState([
    { name: "", description: "", file: null },
  ]);

  const addStep = () => {
    setSteps([...steps, { name: "", description: "", file: null }]);
  };

  const removeStep = (index) => {
    setSteps(steps.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    const formData = new FormData();

    formData.append("title", title);
    formData.append("description", description);

    if (mainImage instanceof File) {
      formData.append("mainImage", mainImage);
    } else if (typeof mainImage === "string") {
      formData.append("mainImageUrl", mainImage);
    }

    steps.forEach((step, index) => {
      formData.append(`steps[${index}][name]`, step.name);
      formData.append(`steps[${index}][description]`, step.description);

      if (step.file instanceof File) {
        formData.append(`steps[${index}][file]`, step.file);
      } else if (typeof step.file === "string") {
        formData.append(`steps[${index}][fileUrl]`, step.file);
      }
    });

    try {
      const res = await fetch("/api/sop/create", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      console.log("Created SOP:", data);

      if (res.ok) {
        alert("SOP created successfully!");

        // ⭐ Reset form
        setTitle("");
        setDescription("");
        setMainImage(null);
        setSteps([{ name: "", description: "", file: null }]);
      } else {
        alert("Error: " + data.error); // ⭐ เปลี่ยนจาก data.message → data.error
      }
    } catch (error) {
      console.error("Submit Error:", error);
      alert("Cannot connect to server");
    }
  };

  return (
    <div className="max-w-3xl mt-20 mb-5 mx-auto p-6 bg-white shadow-lg space-y-6 border border-gray-200">
      <h2 className="text-3xl font-bold mb-4 text-gray-800">Create</h2>

      {/* Title */}
      <div className="space-y-1">
        <label className="font-medium text-gray-700">Title</label>
        <input
          type="text"
          className="w-full border border-gray-300 p-3 rounded-lg"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
        />
      </div>

      {/* Description */}
      <div className="space-y-1">
        <StepDescriptionEditor
          value={description}
          onChange={setDescription}
          titile={"Description"}
        />
      </div>

      {/* Main image */}
      <div>
        <FileUpload
          label="Main Image (รูปภาพหลัก)"
          description="รองรับเฉพาะไฟล์รูปภาพ 1 รูปเท่านั้น"
          limit={1}
          mode="image-only"
          onFileUpload={(file) => setMainImage(file)}
        />
      </div>

      {/* Steps */}
      <div className="space-y-4">
        {steps.map((step, index) => (
          <div key={index}>
            <StepForm
              index={index}
              step={step}
              onStepChange={(updatedStep) => {
                const newSteps = [...steps];
                newSteps[index] = updatedStep;
                setSteps(newSteps);
              }}
              onDelete={removeStep}
            />
          </div>
        ))}
      </div>

      {/* Buttons */}
      <div className="flex items-center justify-between">
        <button
          onClick={addStep}
          className="px-5 py-2.5 bg-green-600 text-white rounded-lg"
        >
          + Add Step
        </button>

        <button
          onClick={handleSubmit}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg"
        >
          Submit
        </button>
      </div>
    </div>
  );
}
