"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function ManualList({ filteredData }) {
  const router = useRouter();
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // กดแล้วไปหน้าที่โชว์รายการ Manual
  const handleRowClick = (id) => {
    router.push(`/sop/${id}`);
  };

  // คำนวณหน้าปัจจุบัน
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const currentData = filteredData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // ฟังก์ชันเปลี่ยนหน้า
  const goToPreviousPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const goToNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  // ฟังก์ชันย่อข้อความ
  const truncateText = (text, length) => {
    if (text?.length > length) {
      return text.substring(0, length) + "...";
    }
    return text;
  };

  return (
    <>
      <table className="min-w-full bg-white border border-gray-300">
        <thead>
          <tr>
            <th className="px-4 py-2 text-left text-[14px] sm:text-xs">Name</th>
            <th className="hidden sm:table-cell px-4 py-2 text-left text-[14px] sm:text-xs">
              Views
            </th>
            <th className="hidden sm:table-cell px-4 py-2 text-left text-[14px] sm:text-xs">
              Last update
            </th>
            <th className="table-cell px-4 py-2 text-left text-[14px] sm:text-xs">
              Status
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
              <td className="flex gap-3 items-center w-full">
                <div>
                  <Image
                    src="/sop/imgSample.jpg"
                    alt="logo"
                    width={84}
                    height={84}
                    priority
                  />
                </div>
                <div className="flex-1">
                  <div className="hover:text-red-500">{item.name}</div>
                  <div className="truncate-text text-[12px] text-gray-500">
                    {item.description}
                  </div>
                  <div className="sm:hidden flex justify-between items-end">
                    <div className="text-[12px] text-gray-500 text-nowrap">
                      views: {item.views}
                    </div>
                    <div className="text-[12px] text-gray-500 text-nowrap px-3">
                      {item.lastUpdate}
                    </div>
                  </div>
                </div>
              </td>
              <td className="px-8 py-2 text-[14px] hidden sm:table-cell text-start">
                {item.views}
              </td>
              <td className="px-4 py-2 text-[14px] hidden sm:table-cell">
                {item.lastUpdate}
              </td>
              <td className="px-4 py-2 text-[14px] table-cell">
                {item.status}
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
  );
}
