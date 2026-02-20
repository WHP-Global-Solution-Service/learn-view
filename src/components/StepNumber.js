import Image from "next/image";

export default function StepNumber() {
  const sampleData = {
    id: 1,
    title: "คู่มือการทำงาน (SOP) ที่ควรมี : Accommodation/Hotel",
    updatedAt: "2022/12/09 11:06",
    description: `หัวข้อSOP ที่ควรมีในงาน Accommodation/Hotel,เพื่อ:
・ลดการรู้งานคนเดียว/การเข้าใจคลาดเคลื่อนของแต่ละสาขา
・สร้างมาตรฐานการบริการ
・ลดภาระฝึกพนักงานใหม่
・ลดค่าใช้จ่ายด้านการสื่อสาร`,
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
  return (
    <div className="mt-5 mx-2 sm:mx-20 flex flex-col gap-3">
      {sampleData.step?.map((item) => (
        <div className="flex gap-5" key={item.id}>
          <div className="hidden sm:flex flex-col items-center gap-2 ">
            <div className="bg-red-400 text-white rounded-full w-[75px] h-[75px] flex flex-col justify-center items-center">
              <div className="text-[14px]">STEP</div>
              <div className="text-[24px] font-bold">{item.step}</div>
            </div>
            <div className="bg-red-300 w-2 min-h-[400px]"></div>
          </div>
          <div className="bg-white w-full min-h-[400px] p-2 sm:p-5">
            <div className="flex gap-2 sm:gap-4 mb-4 items-center">
              <div className="bg-red-400 text-white rounded-full w-[55px] h-[55px] sm:hidden flex flex-col justify-center items-center">
                <div className="text-[14px]">STEP</div>
                <div className="text-[16px] sm:text-[24px] font-bold">
                  {item.step}
                </div>
              </div>
              <div className="font-bold text-[16px] sm:text-[24px]">
                {item.title}
              </div>
            </div>
            <div className="flex gap-5 flex-col justify-center items-center sm:items-start sm:justify-start sm:flex-row">
              <div>
                <Image
                  src={item.file}
                  alt={item.file}
                  width={366}
                  height={366}
                  priority
                />
              </div>
              <div className=" w-[85%] sm:w-full">
                {item.description.split("\n").map((line, index) => (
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
        </div>
      ))}
    </div>
  );
}
