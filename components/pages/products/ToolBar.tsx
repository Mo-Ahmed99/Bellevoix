import { Button } from "@/components/common/shadcn/Button";
import { Input } from "@/components/common/shadcn/Input";

export default function ToolBar() {
  return (
    <div className="w-full flex flex-row items-center justify-between flex-wrap gap-4">
      <div className="flex flex-row items-center gap-2">
        <Input
          className="text-[12px] sm:text-[14px] w-[215px] sm:w-[250px]"
          icon={<span className="icon-[material-symbols-light--search] w-[25px] h-[25px] sm:w-[30px] sm:h-[30px]"></span>}
          iconPlacement="start"
          type="text"
          placeholder="What are you looking for?"
        />
        <Button type="submit" variant="outline">
          Search
        </Button>
      </div>

      <span className="text-black/50 text-sm sm:text-base">21 products</span>
    </div>
  );
}
