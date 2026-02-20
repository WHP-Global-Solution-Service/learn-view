"use client";
import CreateSopButton from "@/components/CreateSopButton";
import ManualList from "@/components/ManualList";
import Search from "@/components/Search";
import { useState } from "react";
// import { useRouter } from "next/navigation";
// import CreateTopicButton from "@/components/CreateTopicButton";

export default function Topic() {
  const [query, setQuery] = useState("");
  const sampleManual = [
    {
      id: 1,
      name: "คู่มือ 1",
      lastUpdate: "2024-03-11 14:49",
      views: 5,
      status: "completed",
      description:
        "Teachme Biz - Visual Workflow Management Platform คือระบบจัดการคู่มือออนไลน์ที่จะเปลี่ยนการจัดการของทั้งคู่มือการทำงาน, Work Instruction, Workflow, หรือ SOP ที่แสนยุ่งยากให้ง่ายด้วยสมาร์ทโฟนเครื่องเดียว เข้าใจง่ายด้วยภาพและวิดีโอแบบ step-by-step ",
    },
    {
      id: 2,
      name: "คู่มือ 2",
      lastUpdate: "2024-03-10 15:05",
      views: 0,
      status: "not completed",
    },
    {
      id: 3,
      name: "คู่มือ 3",
      lastUpdate: "2024-03-10 11:02",
      views: 0,
      status: "not completed",
    },
    {
      id: 4,
      name: "คู่มือ 4",
      lastUpdate: "2024-03-10 11:02",
      views: 0,
      status: "not completed",
    },
  ];

  const filteredData = sampleManual.filter((item) =>
    item.name.toLowerCase().includes(query.toLowerCase())
  );
  return (
    <div className="overflow-x-auto mx-5 h-full mt-20 mb-5">
      <Search
        query={query}
        handleSearch={(e) => setQuery(e.target.value)}
        filteredData={filteredData}
      />
      <div className="text-end mb-2">
        <CreateSopButton />
      </div>
      <>
        <ManualList filteredData={filteredData} />
      </>
    </div>
  );
}
