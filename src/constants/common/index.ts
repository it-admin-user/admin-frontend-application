import type { Field } from "@/enums";

export const FIELDS: Field[] = [
  { key: "givenBalance", label: "Given Balance", type: "balance" },
  { key: "available", label: "Available", type: "balance" },
  { key: "upLine", label: "Up Line (dena):", type: "pnl" },
  { key: "downLine", label: "Down Line (dena):", type: "pnl" },
  { key: "exposure", label: "Exposure :", type: "amount" },
  { key: "currentPnl", label: "Current P&L :", type: "pnl" },
  { key: "myPnl", label: "My P&L :", type: "pnl" },
];
