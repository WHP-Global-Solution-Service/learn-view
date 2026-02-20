import Image from "next/image";
import ExportPDFButton from "./ExportPDFButton";
import SopSlideShow from "./SopSlideShow";

export default function HeroSop() {
  const content = `
หัวข้อ SOP ที่ควรมีในงาน Accommodation/Hotel เพื่อ:


・ลดการรู้งานคนเดียว/การเข้าใจคลาดเคลื่อนของแต่ละสาขา
・สร้างมาตรฐานการบริการ
・ลดภาระฝึกพนักงานใหม่
・ลดค่าใช้จ่ายด้านการสื่อสาร
・ลดค่าใช้จ่ายด้านการสื่อสาร
・ลดค่าใช้จ่ายด้านการสื่อสาร
・ลดค่าใช้จ่ายด้านการสื่อสาร
・ลดค่าใช้จ่ายด้านการสื่อสาร
・ลดค่าใช้จ่ายด้านการสื่อสาร

ดูเพิ่มเติมได้ที่: https://example.com/sop
`;

  const slides = [
    {
      type: "image",
      src: "/sop/imgSample.jpg",
      description: "รายละเอียดหน้า 1",
    },
    {
      type: "video",
      src: "/sop/vdoSample.mp4",
      description: "วิดีโอตัวอย่าง 1",
    },
  ];
  // ตรวจจับ URL ด้วย Regular Expression
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  return (
    <div className="bg-white p-5 sm:px-25 min-h-[430px]">
      <div className="flex flex-col gap-4 mb-4">
        <div className="flex justify-between flex-col-reverse gap-3 sm:flex-row">
          <div className="font-bold text-[18px] sm:text-[24px] text-wrap">
            คู่มือการทำงาน (SOP) ที่ควรมี : Accommodation/Hotel
          </div>
          <div className="flex gap-3">
            <ExportPDFButton />
            <SopSlideShow slides={slides} layout="left-right" />
            <button className="h-fit bg-red-800 hover:bg-red-400 text-white px-4 py-2 rounded-lg shadow-md transition text-[14px] cursor-pointer">
              Confirm graduation
            </button>
          </div>
        </div>
        <div className="text-[12px] sm:text-xs text-gray-500">
          Last Updated: <span>2022/12/09 11:06</span>
        </div>
      </div>
      <div className="flex gap-5 flex-col justify-center items-center sm:items-start sm:justify-start sm:flex-row">
        <div>
          <Image
            src="/sop/imgSample.jpg"
            alt="sop-img"
            width={366}
            height={366}
            priority
          />
        </div>
        <div>
          {content.split("\n").map((line, index) => (
            <div className="text-[14px] sm:text-xs" key={index}>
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
  );
}
