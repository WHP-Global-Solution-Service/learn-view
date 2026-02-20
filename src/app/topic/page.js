"use client";
import Search from "@/components/Search";
import { useState } from "react";
import { useRouter } from "next/navigation";
import CreateTopicButton from "@/components/CreateTopicButton";
import ManualList from "@/components/ManualList";

export default function Topic() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const sampleData = [
    {
      id: 1,
      name: "แผนก A",
      lastUpdate: "2024-03-11 14:49",
      numOfManuals: 5,
    },
    {
      id: 2,
      name: "แผนก B",
      lastUpdate: "2024-03-10 15:05",
      numOfManuals: 0,
    },
    {
      id: 3,
      name: "แผนก C",
      lastUpdate: "2024-03-10 11:02",
      numOfManuals: 0,
    },
    {
      id: 4,
      name: "แผนก D",
      lastUpdate: "2024-03-10 11:02",
      numOfManuals: 0,
    },
  ];

  const sampleManual = [
    {
      id: 1,
      name: "คู่มือ 1",
      lastUpdate: "2024-03-11 14:49",
      views: 5,
      description:
        "Teachme Biz - Visual Workflow Management Platform คือระบบจัดการคู่มือออนไลน์ที่จะเปลี่ยนการจัดการของทั้งคู่มือการทำงาน, Work Instruction, Workflow, หรือ SOP ที่แสนยุ่งยากให้ง่ายด้วยสมาร์ทโฟนเครื่องเดียว เข้าใจง่ายด้วยภาพและวิดีโอแบบ step-by-step ",
    },
    {
      id: 2,
      name: "คู่มือ 2",
      lastUpdate: "2024-03-10 15:05",
      views: 0,
    },
    {
      id: 3,
      name: "คู่มือ 3",
      lastUpdate: "2024-03-10 11:02",
      views: 0,
    },
    {
      id: 4,
      name: "คู่มือ 4",
      lastUpdate: "2024-03-10 11:02",
      views: 0,
    },
  ];

  // กดแล้วไปหน้าที่โชว์รายการ Manual
  const handleRowClick = (id) => {
    router.push(`/topic/${id}`);
  };

  // ฟังก์ชันกรองข้อมูล
  const filteredData = sampleManual.filter((item) =>
    item.name.toLowerCase().includes(query.toLowerCase()),
  );

  // คำนวณหน้าปัจจุบัน
  const totalPages = Math.ceil(sampleData.length / itemsPerPage);
  const currentData = sampleData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  // ฟังก์ชันเปลี่ยนหน้า
  const goToPreviousPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const goToNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  console.log("DB URL:", process.env.DATABASE_URL);

  return (
    <div className="overflow-x-auto mx-5 h-full mt-20 mb-5">
      {/* <Search
        query={query}
        handleSearch={(e) => setQuery(e.target.value)}
        filteredData={filteredData}
      /> */}
      {query === "" && (
        <div className="text-end mb-2">
          <CreateTopicButton />
        </div>
      )}

      {/* top folder list */}
      {query === "" && currentData.length > 0 && (
        <>
          <table className="min-w-full bg-white border border-gray-300">
            <thead>
              <tr>
                <th className="px-4 py-2 text-left text-[14px] sm:text-xs">
                  Name
                </th>
                <th className="hidden sm:table-cell px-4 py-2 text-left text-[14px] sm:text-xs">
                  Views
                </th>
                <th className="hidden sm:table-cell px-4 py-2 text-left text-[14px] sm:text-xs">
                  Last update
                </th>
              </tr>
            </thead>
            <tbody>
              {currentData.map((item, index) => (
                <tr
                  key={index}
                  className="border-t border-gray-300 cursor-pointer"
                  onClick={() => handleRowClick(item.id)}
                >
                  <td className="px-4 py-3 flex gap-3 items-center">
                    <div>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        height="45"
                        width="45"
                        viewBox="0 0 512 512"
                      >
                        <path
                          fill="#efa3a3"
                          d="M64 480H448c35.3 0 64-28.7 64-64V160c0-35.3-28.7-64-64-64H288c-10.1 0-19.6-4.7-25.6-12.8L243.2 57.6C231.1 41.5 212.1 32 192 32H64C28.7 32 0 60.7 0 96V416c0 35.3 28.7 64 64 64z"
                        />
                      </svg>
                    </div>
                    <div>
                      <div className="hover:text-red-500">{item.name}</div>
                      <span className="hidden sm:block text-[12px] text-gray-500">
                        Currently released : {item.numOfManuals} manuals
                      </span>
                    </div>
                  </td>
                  <td className="px-8 py-2 text-[14px] hidden sm:table-cell text-start">
                    -
                  </td>
                  <td className="px-4 py-2 text-[14px] hidden sm:table-cell">
                    {item.lastUpdate}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Pagination Controls */}
          <div className="flex justify-between items-center mt-4 text-[14px]">
            <button
              onClick={goToPreviousPage}
              disabled={currentPage === 1}
              className="px-4 py-2 bg-gray-300 text-gray-700 rounded disabled:opacity-50 cursor-pointer"
            >
              Previous
            </button>
            <span className="text-gray-700">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={goToNextPage}
              disabled={currentPage === totalPages}
              className="px-4 py-2 bg-gray-300 text-gray-700 rounded disabled:opacity-50 cursor-pointer"
            >
              Next
            </button>
          </div>
        </>
      )}

      {/* when search show sop list */}
      {query && <ManualList filteredData={filteredData} />}
    </div>
  );
}
