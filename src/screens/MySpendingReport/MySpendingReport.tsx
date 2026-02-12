import { BottomNavigationSection } from "./sections/BottomNavigationSection/BottomNavigationSection";
import { TripReportHeaderSection } from "./sections/TripReportHeaderSection";
import { TripSummaryContentSection } from "./sections/TripSummaryContentSection/TripSummaryContentSection";

export const MySpendingReport = (): JSX.Element => {
  return (
    <div className="flex flex-col items-center relative bg-[#f6f8f7]">
      <div className="flex flex-col w-full max-w-[430px] items-start relative bg-[#f6f8f7] shadow-[0px_25px_50px_-12px_#00000040]">
        <TripReportHeaderSection />
        <TripSummaryContentSection />
        <BottomNavigationSection />
      </div>
    </div>
  );
};
