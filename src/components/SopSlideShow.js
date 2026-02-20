/* eslint-disable @next/next/no-img-element */
"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import { useState } from "react";

export default function SopSlideShow({ slides, layout }) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [currentLayout, setCurrentLayout] = useState(layout || "top-bottom");

  const urlRegex = /(https?:\/\/[^\s]+)/g;
  return (
    <>
      {/* ปุ่มเปิด Fullscreen */}
      <button
        className="h-fit bg-red-800 hover:bg-red-400 text-white px-4 py-2 rounded-lg shadow-md transition text-[14px] cursor-pointer"
        onClick={() => setIsOpen(true)}
      >
        Slide show
      </button>

      {/* Swiper แบบ Fullscreen */}
      {isOpen && (
        <div className="fixed inset-0 bg-gray-800 z-50 flex justify-center items-center">
          <div className="relative w-screen h-screen">
            <Swiper
              navigation={true}
              modules={[Navigation]}
              className="w-full h-full"
              onSlideChange={(swiper) => setCurrentPage(swiper.activeIndex + 1)}
            >
              {slides?.map((slide, index) => (
                <SwiperSlide
                  key={index}
                  className="flex justify-center items-center px-4 pb-14"
                >
                  {/* กำหนด layout ตามที่ต้องการ */}
                  {currentLayout === "top-bottom" && (
                    <div className="flex flex-col items-center px-5 gap-5 ">
                      <div className="font-bold text-[18px] sm:text-[28px] my-4 text-white">
                        คู่มือการทำงาน (SOP) ที่ควรมี : Accommodation/Hotel
                      </div>
                      {slide.type === "image" ? (
                        <img
                          src={slide.src}
                          alt="SOP"
                          className="w-[50vw] max-h-[50vh]  object-contain rounded-lg"
                        />
                      ) : (
                        <video
                          src={slide.src}
                          controls
                          className="w-full max-h-[50vh] rounded-lg"
                        />
                      )}
                      <div className="bg-gray-700 w-full h-1"></div>

                      {slide.description?.split("\n").map((line, index) => (
                        <div
                          className="w-1/2 text-white z-10 text-[14px] sm:text-xs"
                          key={index}
                        >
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
                  )}

                  {currentLayout === "left-right" && (
                    <div className="flex flex-row items-center gap-4 px-5 h-full">
                      <div className="flex flex-col h-full text-white justify-center items-center gap-5 w-1/2">
                        <div className="font-bold text-[18px] sm:text-[28px] mt-4">
                          คู่มือการทำงาน (SOP) ที่ควรมี : Accommodation/Hotel
                        </div>
                        {slide.type === "image" ? (
                          <img
                            src={slide.src}
                            alt="SOP"
                            className=" w-[80%] h-full object-cover rounded-lg"
                          />
                        ) : (
                          <video
                            src={slide.src}
                            controls
                            className="w-[80%] max-h-[80vh] rounded-lg"
                          />
                        )}
                      </div>
                      <div className="bg-gray-700 w-1 h-full"></div>
                      {slide.description?.split("\n").map((line, index) => (
                        <div
                          className="w-1/2 text-white z-10 text-[14px] sm:text-xs "
                          key={index}
                        >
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
                  )}

                  {currentLayout === "image-only" && (
                    <div className="p-5 h-full">
                      <div className="font-bold text-[18px] sm:text-[28px] my-4 text-white">
                        คู่มือการทำงาน (SOP) ที่ควรมี : Accommodation/Hotel
                      </div>
                      {slide.type === "image" ? (
                        <img
                          src={slide.src}
                          alt="SOP"
                          className="w-full min-h-[80vh] max-h-[80vh] object-cover rounded-lg"
                        />
                      ) : (
                        <video
                          src={slide.src}
                          controls
                          className="w-full max-h-[80vh] rounded-lg"
                        />
                      )}
                    </div>
                  )}
                </SwiperSlide>
              ))}
            </Swiper>

            {/* แสดงเลขหน้า และ ตัวเลือกเปลี่ยน layout */}
            <div className="absolute bottom-0 flex items-center justify-end gap-4 bg-black/50 text-white px-4 py-2 text-[14px] sm:text-xs z-20 w-full">
              <span>
                {currentPage} / {slides.length}
              </span>
              <select
                value={currentLayout}
                onChange={(e) => setCurrentLayout(e.target.value)}
                className="bg-gray-700 text-white px-2 py-1 rounded-md"
              >
                <option value="top-bottom">Top-Bottom</option>
                <option value="left-right">Left-Right</option>
                <option value="image-only">Image-Only</option>
              </select>
            </div>

            {/* ปุ่มปิด Fullscreen */}
            <button
              onClick={() => setIsOpen(false)}
              className="rounded-md absolute top-4 right-4 bg-red-800 hover:bg-red-400 text-white px-4 py-2 shadow-md transition text-[14px] cursor-pointer z-20"
            >
              ปิด
            </button>
          </div>
        </div>
      )}
    </>
  );
}
