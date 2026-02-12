import { ArrowLeftIcon, ShareIcon } from "lucide-react";
import { Button } from "../../../../components/ui/button";

export const TripReportHeaderSection = (): JSX.Element => {
  return (
    <header className="flex items-center justify-between px-6 pt-12 pb-4 w-full bg-[#f6f8f7cc] backdrop-blur-[6px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(6px)_brightness(100%)]">
      <Button
        variant="ghost"
        size="icon"
        className="w-10 h-10 bg-white rounded-full shadow-[0px_1px_2px_#0000000d] hover:bg-white"
      >
        <ArrowLeftIcon className="w-6 h-6 text-slate-600" />
      </Button>

      <h1 className="[font-family:'Plus_Jakarta_Sans',Helvetica] font-bold text-slate-800 text-xl tracking-[-0.50px] leading-7">
        Trip Report
      </h1>

      <Button
        variant="ghost"
        size="icon"
        className="w-10 h-10 bg-[#13ec9233] rounded-full hover:bg-[#13ec9233]"
      >
        <ShareIcon className="w-6 h-6 text-slate-800" />
      </Button>
    </header>
  );
};
