import HeroSop from "@/components/HeroSop";
import StepNumber from "@/components/StepNumber";

export default function page() {
  return (
    <div className="overflow-x-auto h-full mt-16 mb-5">
      <div>
        <HeroSop />
      </div>
      <div>
        <StepNumber />
      </div>
    </div>
  );
}
