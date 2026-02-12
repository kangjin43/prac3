import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { MySpendingReport } from "./screens/MySpendingReport";

createRoot(document.getElementById("app") as HTMLElement).render(
  <StrictMode>
    <MySpendingReport />
  </StrictMode>,
);
