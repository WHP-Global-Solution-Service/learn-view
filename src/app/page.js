import Image from "next/image";

export default function Home() {
  return (
    <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center gap-16">
      <main className="flex flex-col gap-8 row-start-2 items-center">
        <Image
          src="/home/sop.jpg"
          alt="sop"
          width={150}
          height={150}
          priority
        />
        <div className="text-center font-bold text-base sm:text-lg">
          Operations Manual
        </div>

        <div className="flex gap-4 items-center flex-col sm:flex-row">
          <a
            className="rounded-full border border-solid border-black/[.08] bg-red-800 transition-colors flex items-center justify-center hover:bg-red-400  hover:border-transparent  text-white h-10 sm:h-12 px-4 sm:px-5 sm:min-w-44"
            href="/topic"
            target="_blank"
            rel="noopener noreferrer"
          >
            Get Started
          </a>
        </div>
      </main>
    </div>
  );
}
