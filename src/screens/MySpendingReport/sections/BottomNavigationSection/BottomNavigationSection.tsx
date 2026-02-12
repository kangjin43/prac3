import {
  BarChart3Icon,
  PlusIcon,
  ReceiptIcon,
  UserIcon,
  UsersIcon,
} from "lucide-react";
import { Button } from "../../../../components/ui/button";

const navigationItems = [
  {
    icon: ReceiptIcon,
    label: "Receipts",
    isActive: false,
    position: "left-8",
  },
  {
    icon: UsersIcon,
    label: "Groups",
    isActive: false,
    position: "left-[105px]",
  },
  {
    icon: BarChart3Icon,
    label: "Insights",
    isActive: true,
    position: "left-[258px]",
  },
  {
    icon: UserIcon,
    label: "Profile",
    isActive: false,
    position: "left-[326px]",
  },
];

export const BottomNavigationSection = (): JSX.Element => {
  return (
    <nav className="relative w-full h-[89px] bg-[#ffffffe6] rounded-[32px_32px_0px_0px] border-t border-slate-100 backdrop-blur-md backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(12px)_brightness(100%)]">
      {navigationItems.map((item, index) => {
        const Icon = item.icon;
        return (
          <Button
            key={index}
            variant="ghost"
            className={`inline-flex flex-col items-center gap-[3px] p-0 absolute top-[calc(50.00%_-_21px)] ${item.position} h-auto hover:bg-transparent`}
          >
            <Icon
              className={`w-6 h-6 ${
                item.isActive ? "text-[#13ec92]" : "text-slate-400"
              }`}
            />
            <span
              className={`[font-family:'Plus_Jakarta_Sans',Helvetica] font-bold text-[10px] text-center tracking-[0] leading-[15px] whitespace-nowrap ${
                item.isActive ? "text-[#13ec92]" : "text-slate-400"
              }`}
            >
              {item.label}
            </span>
          </Button>
        );
      })}

      <div className="inline-flex flex-col items-start absolute top-[calc(50.00%_-_60px)] left-[172px]">
        <Button
          size="icon"
          className="w-14 h-14 bg-[#13ec92] hover:bg-[#13ec92]/90 rounded-full shadow-[0px_4px_6px_-4px_#13ec9266,0px_10px_15px_-3px_#13ec9266]"
        >
          <PlusIcon className="w-[30px] h-9 text-slate-900" />
        </Button>
      </div>
    </nav>
  );
};
