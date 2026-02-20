"use client";
import { useRouter } from "next/navigation";

export default function CreateSopButton() {
  const router = useRouter();

  return (
    <button
      className="bg-red-800 hover:bg-red-400 text-white px-4 py-2 rounded-lg shadow-md transition text-[14px] cursor-pointer"
      onClick={() => router.push("/sop/create")}
    >
      Create Manual
    </button>
  );
}
