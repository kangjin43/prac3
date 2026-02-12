import {
  BarChart3Icon,
  CalendarIcon,
  PieChartIcon,
  StarIcon,
  TrainIcon,
  TrendingDownIcon,
} from "lucide-react";
import { Badge } from "../../../../components/ui/badge";
import { Card, CardContent } from "../../../../components/ui/card";

const periodTabs = [
  { id: "trip", label: "Trip", active: true },
  { id: "month", label: "Month", active: false },
  { id: "all", label: "All", active: false },
];

const summaryCards = [
  {
    label: "TOTAL SPENT",
    value: "$1,240.50",
    icon: TrendingDownIcon,
    badge: "8% under budget",
    badgeColor: "text-[#13ec92]",
    badgeBg: "bg-[#13ec921a]",
  },
  {
    label: "DAILY AVG",
    value: "$82.70",
    icon: CalendarIcon,
    badge: "15 Days trip",
    badgeColor: "text-slate-400",
    badgeBg: "bg-transparent",
  },
];

const categoryData = [
  { name: "Food", amount: "$558", color: "bg-[#13ec92]" },
  { name: "Transport", amount: "$310", color: "bg-blue-500" },
  { name: "Fun", amount: "$186", color: "bg-orange-400" },
  { name: "Others", amount: "$186", color: "bg-purple-500" },
];

const dailyTrends = [
  { day: "Mon", height: "h-16", fillHeight: "h-[38.39px]", active: false },
  { day: "Tue", height: "h-24", fillHeight: "h-[81.59px]", active: false },
  { day: "Wed", height: "h-32", fillHeight: "h-full", active: true },
  { day: "Thu", height: "h-20", fillHeight: "h-14", active: false },
  { day: "Fri", height: "h-14", fillHeight: "h-7", active: false },
  { day: "Sat", height: "h-28", fillHeight: "h-[100.8px]", active: false },
  { day: "Sun", height: "h-12", fillHeight: "h-[19.19px]", active: false },
];

const recentExpenses = [
  {
    icon: StarIcon,
    iconBg: "bg-orange-100",
    iconColor: "text-orange-400",
    title: "Le Petit Café",
    location: "Paris, FR • Yesterday",
    amount: "$142.00",
    badge: "Split 3 ways",
    badgeBg: "bg-[#13ec921a]",
    badgeColor: "text-[#13ec92]",
  },
  {
    icon: TrainIcon,
    iconBg: "bg-blue-100",
    iconColor: "text-blue-500",
    title: "Eurostar Ticket",
    location: "London, UK • 2 days ago",
    amount: "$89.50",
    badge: "Personal",
    badgeBg: "bg-slate-100",
    badgeColor: "text-slate-400",
  },
];

export const TripSummaryContentSection = (): JSX.Element => {
  return (
    <section className="flex flex-col items-start gap-6 pt-4 pb-0 px-6 w-full">
      <div className="flex items-start justify-center p-1 w-full bg-[#e2e8f080] rounded-full">
        {periodTabs.map((tab) => (
          <button
            key={tab.id}
            className={`flex flex-col items-center justify-center px-0 py-2 flex-1 rounded-full ${
              tab.active ? "bg-white shadow-[0px_1px_2px_#0000000d]" : ""
            }`}
          >
            <span
              className={`[font-family:'Plus_Jakarta_Sans',Helvetica] font-normal text-sm text-center tracking-[0] leading-5 whitespace-nowrap ${
                tab.active ? "text-slate-800" : "text-slate-500"
              }`}
            >
              {tab.label}
            </span>
          </button>
        ))}
      </div>

      <div className="flex items-start justify-center gap-4 w-full">
        {summaryCards.map((card, index) => (
          <Card
            key={index}
            className="flex-1 border-slate-100 shadow-[0px_1px_2px_#0000000d] rounded-[32px]"
          >
            <CardContent className="flex flex-col items-start gap-1 p-5">
              <div className="[font-family:'Plus_Jakarta_Sans',Helvetica] font-normal text-slate-400 text-xs tracking-[0.60px] leading-4">
                {card.label}
              </div>
              <div className="[font-family:'Plus_Jakarta_Sans',Helvetica] font-normal text-slate-800 text-2xl tracking-[0] leading-8">
                {card.value}
              </div>
              <div className="flex items-center pt-[3.5px]">
                <card.icon className={`w-3.5 h-3.5 mr-1 ${card.badgeColor}`} />
                <span
                  className={`[font-family:'Plus_Jakarta_Sans',Helvetica] font-bold text-xs tracking-[0] leading-4 ${card.badgeColor}`}
                >
                  {card.badge}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="w-full border-slate-100 shadow-[0px_1px_2px_#0000000d] rounded-[32px]">
        <CardContent className="flex flex-col items-start gap-8 p-6">
          <div className="flex w-full items-center justify-between">
            <h3 className="[font-family:'Plus_Jakarta_Sans',Helvetica] font-bold text-slate-800 text-lg tracking-[0] leading-7">
              Category Split
            </h3>
            <PieChartIcon className="w-6 h-6 text-slate-300" />
          </div>

          <div className="flex w-full items-center justify-between">
            <div className="relative w-[142.28px] h-40 rounded-[75.57px]">
              <div className="absolute w-[calc(100%_-_50px)] h-[calc(100%_-_50px)] top-[25px] left-[25px] bg-[#f6f8f7] rounded-[50.57px]" />
              <div className="flex flex-col w-full h-full items-center justify-center absolute top-0 left-0">
                <div className="[font-family:'Plus_Jakarta_Sans',Helvetica] font-normal text-slate-800 text-2xl tracking-[0] leading-8">
                  45%
                </div>
                <div className="[font-family:'Plus_Jakarta_Sans',Helvetica] font-bold text-slate-400 text-[10px] tracking-[0] leading-[15px]">
                  FOOD
                </div>
              </div>
            </div>

            <div className="flex flex-col items-start pl-8 flex-1">
              <div className="flex flex-col items-start gap-4 w-full">
                {categoryData.map((category, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between w-full"
                  >
                    <div className="inline-flex items-center gap-2">
                      <div
                        className={`w-3 h-3 ${category.color} rounded-full`}
                      />
                      <span className="[font-family:'Plus_Jakarta_Sans',Helvetica] font-normal text-slate-600 text-sm tracking-[0] leading-5">
                        {category.name}
                      </span>
                    </div>
                    <span className="[font-family:'Plus_Jakarta_Sans',Helvetica] font-bold text-slate-800 text-sm tracking-[0] leading-5">
                      {category.amount}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="w-full border-slate-100 shadow-[0px_1px_2px_#0000000d] rounded-[32px]">
        <CardContent className="flex flex-col items-start gap-8 p-6">
          <div className="flex w-full items-center justify-between">
            <h3 className="[font-family:'Plus_Jakarta_Sans',Helvetica] font-bold text-slate-800 text-lg tracking-[0] leading-7">
              Daily Trends
            </h3>
            <BarChart3Icon className="w-6 h-6 text-slate-300" />
          </div>

          <div className="flex w-full h-32 items-end justify-between">
            {dailyTrends.map((trend, index) => (
              <div
                key={index}
                className={`flex flex-col items-center gap-2 flex-1 ${
                  trend.active ? "mt-[-23px]" : index === 5 ? "mt-[-7px]" : ""
                }`}
              >
                <div
                  className={`flex ${trend.height} items-end justify-center w-full bg-slate-100 rounded-full`}
                >
                  <div
                    className={`flex-1 ${trend.fillHeight} rounded-full ${
                      trend.active
                        ? "bg-[linear-gradient(180deg,rgba(19,236,146,1)_0%,rgba(13,185,115,1)_100%)]"
                        : "bg-[#13ec9266]"
                    }`}
                  />
                </div>
                <span
                  className={`[font-family:'Plus_Jakarta_Sans',Helvetica] font-bold text-[10px] tracking-[0] leading-[15px] ${
                    trend.active ? "text-slate-800" : "text-slate-400"
                  }`}
                >
                  {trend.day}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="flex flex-col items-start gap-4 w-full">
        <h3 className="[font-family:'Plus_Jakarta_Sans',Helvetica] font-bold text-slate-800 text-lg tracking-[0] leading-7">
          Recent Big Expenses
        </h3>

        {recentExpenses.map((expense, index) => (
          <Card
            key={index}
            className="w-full border-slate-100 shadow-[0px_1px_2px_#0000000d] rounded-[32px]"
          >
            <CardContent className="flex items-center gap-4 p-4">
              <div
                className={`flex w-12 h-12 items-center justify-center ${expense.iconBg} rounded-full`}
              >
                <expense.icon className={`w-6 h-6 ${expense.iconColor}`} />
              </div>

              <div className="flex flex-col items-start flex-1">
                <div className="[font-family:'Plus_Jakarta_Sans',Helvetica] font-bold text-slate-800 text-base tracking-[0] leading-6">
                  {expense.title}
                </div>
                <div className="[font-family:'Plus_Jakarta_Sans',Helvetica] font-normal text-slate-400 text-xs tracking-[0] leading-4">
                  {expense.location}
                </div>
              </div>

              <div className="flex flex-col items-end">
                <div className="[font-family:'Plus_Jakarta_Sans',Helvetica] font-normal text-slate-800 text-base text-right tracking-[0] leading-6">
                  {expense.amount}
                </div>
                <Badge
                  className={`${expense.badgeBg} ${expense.badgeColor} rounded-full px-2 py-0.5 [font-family:'Plus_Jakarta_Sans',Helvetica] font-bold text-[10px] tracking-[0] leading-[15px]`}
                >
                  {expense.badge}
                </Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="w-full bg-slate-900 rounded-[32px] overflow-hidden border-0">
        <CardContent className="flex flex-col items-start p-6 relative">
          <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-[#13ec9233] rounded-full blur-[32px]" />
          <div className="absolute -top-4 -left-4 w-24 h-24 bg-[#3b82f633] rounded-full blur-[32px]" />

          <div className="flex flex-col items-start gap-[7.3px] w-full relative z-10">
            <div className="[font-family:'Plus_Jakarta_Sans',Helvetica] font-bold text-[#13ec92] text-xs tracking-[2.00px] leading-4">
              PRO INSIGHT
            </div>
            <div className="[font-family:'Plus_Jakarta_Sans',Helvetica] font-bold text-white text-lg tracking-[0] leading-[22.5px]">
              You spent 25% less on Food than
              <br />
              average travelers in Paris!
            </div>
            <div className="[font-family:'Plus_Jakarta_Sans',Helvetica] font-normal text-slate-400 text-sm tracking-[0] leading-5">
              Keep it up! That&#39;s $120 saved for your next
              <br />
              museum trip.
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
};
