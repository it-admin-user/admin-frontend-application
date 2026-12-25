import type { ProfitLossSummary } from "@/interfaces";

export type Field = {
  key: keyof ProfitLossSummary;
  label: string;
  type: "text" | "amount" | "pnl" | "balance";
};
