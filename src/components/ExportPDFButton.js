"use client";
import { useRef } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import Image from "next/image";
import SopSlideShow from "./SopSlideShow";
import StepNumber from "./StepNumber";

export default function ExportPDFButton() {
  const pdfRef = useRef(null);
  const sampleData = {
    id: 1,
    title: "คู่มือการทำงาน (SOP) ที่ควรมี : Accommodation/Hotel",
    updatedAt: "2022/12/09 11:06",
    description: `หัวข้อSOP ที่ควรมีในงาน Accommodation/Hotel,เพื่อ:
・ลดการรู้งานคนเดียว/การเข้าใจคลาดเคลื่อนของแต่ละสาขา
・สร้างมาตรฐานการบริการ
・ลดภาระฝึกพนักงานใหม่
・ลดค่าใช้จ่ายด้านการสื่อสาร`,
    image: "/sop/imgSample.jpg",
    step: [
      {
        id: 1,
        step: 1,
        title: "【เทรนพนักงานใหม่】กฎระเบียบบริษัท",
        file: `/sop/imgSample.jpg`,
        description: `กฎของบริษัท
・Management Philosophy
・ประวัติความเป็นมาของบริษัท
・กฎของสถานที่
・ข้อควรระวังเมื่อใช้ SNS
・แนะนำสมาชิก

【Attendance】
・ยื่นขอพักร้อน
・แก้ไขเมื่อลืมลงเวลาเข้างาน/ลงผิด

Link
[Sample] ข้อควรระวังในการใช้ SNS
วิธีกรอกข้อมูลในระบบเพื่อขอลาหยุด`,
      },
      {
        id: 2,
        step: 2,
        title: "【เทรนพนักงานใหม่】กฎระเบียบบริษัท",
        file: `/sop/imgSample.jpg`,
        description: `กฎของบริษัท
・Management Philosophy
・ประวัติความเป็นมาของบริษัท
・กฎของสถานที่
・ข้อควรระวังเมื่อใช้ SNS
・แนะนำสมาชิก

【Attendance】
・ยื่นขอพักร้อน
・แก้ไขเมื่อลืมลงเวลาเข้างาน/ลงผิด

Link
[Sample] ข้อควรระวังในการใช้ SNS
วิธีกรอกข้อมูลในระบบเพื่อขอลาหยุด`,
      },
    ],
  };
  // ตรวจจับ URL ด้วย Regular Expression
  const urlRegex = /(https?:\/\/[^\s]+)/g;

  const handleExportPDF = async () => {
    if (!pdfRef.current) return;

    try {
      // แปลง HTML เป็น Canvas
      const canvas = await html2canvas(pdfRef.current, {
        scale: 2, // เพิ่มความคมชัดของภาพ
        useCORS: true, // รองรับการดึงรูปจาก cross-origin
      });

      // สร้าง PDF
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save("document.pdf");

      console.log("✅ PDF Exported Successfully!");
    } catch (error) {
      console.error("❌ Error exporting PDF:", error);
    }
  };

  return (
    <div>
      <div ref={pdfRef} className="p-4 border rounded-md" hidden>
        <div className="bg-white p-5 sm:px-25 min-h-[430px]">
          <div className="flex flex-col gap-4 mb-4">
            <div className="flex justify-between flex-col-reverse gap-3">
              <div className="font-bold text-[18px]">
                คู่มือการทำงาน (SOP) ที่ควรมี : Accommodation/Hotel
              </div>
              <div className="flex gap-3">
                <SopSlideShow slides={sampleData.step} layout="left-right" />
                <div>
                  <StepNumber />
                </div>
              </div>
            </div>
            <div className="text-[12px]  text-gray-500">
              Last Updated: <span>{sampleData.updatedAt}</span>
            </div>
          </div>
          <div className="flex gap-5 flex-col justify-center items-center ">
            <div>
              <Image
                src={sampleData.image}
                alt="sop-img"
                width={366}
                height={366}
                priority
              />
            </div>
            <div>
              {sampleData.description.split("\n").map((line, index) => (
                <div className="text-[14px] " key={index}>
                  {line.trim() === "" ? (
                    <>&nbsp;</>
                  ) : (
                    line.split(urlRegex).map((part, idx) =>
                      urlRegex.test(part) ? (
                        <a
                          key={idx}
                          href={part}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 underline"
                        >
                          {part}
                        </a>
                      ) : (
                        part
                      )
                    )
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
        {sampleData.step?.map((item) => (
          <div className="flex gap-5" key={item.id}>
            <div className="hidden flex-col items-center gap-2 ">
              <div className="bg-red-400 text-white rounded-full w-[75px] h-[75px] flex flex-col justify-center items-center">
                <div className="text-[14px]">STEP</div>
                <div className="text-[24px] font-bold">{item.step}</div>
              </div>
              <div className="bg-red-300 w-2 min-h-[400px]"></div>
            </div>
            <div className="bg-white w-full min-h-[400px] p-2 ">
              <div className="flex gap-2 mb-4 items-center">
                <div className="bg-red-400 text-white rounded-full w-[55px] h-[55px]  flex flex-col justify-center items-center">
                  <div className="text-[14px]">STEP</div>
                  <div className="text-[16px]  font-bold">{item.step}</div>
                </div>
                <div className="font-bold text-[16px] ">{item.title}</div>
              </div>
              <div className="flex gap-5 flex-col justify-center items-center sm:items-start ">
                <div>
                  <Image
                    src={item.file}
                    alt={item.file}
                    width={366}
                    height={366}
                    priority
                  />
                </div>
                <div>
                  {item.description.split("\n").map((line, index) => (
                    <div className="text-[14px] " key={index}>
                      {line.trim() === "" ? (
                        <>&nbsp;</>
                      ) : (
                        line.split(urlRegex).map((part, idx) =>
                          urlRegex.test(part) ? (
                            <a
                              key={idx}
                              href={part}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-blue-600 underline"
                            >
                              {part}
                            </a>
                          ) : (
                            part
                          )
                        )
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={handleExportPDF}
        className="bg-red-800 hover:bg-red-400 text-white px-4 py-2 rounded-lg shadow-md transition text-[14px] cursor-pointer"
      >
        ดาวน์โหลด PDF
      </button>
    </div>
  );
}
