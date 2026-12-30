import type { ClientListItem } from "@/interfaces";

type AmountKey =
  | "initialBalance"
  | "pendingBalance"
  | "availableBalance"
  | "currentPnl";

// Adds up one column. Clients without a value (shown as "-") are skipped.
const getColumnTotal = ({
  clients,
  key,
}: {
  clients: ClientListItem[];
  key: AmountKey;
}): string => {
  const amounts: number[] = clients
    .map((client) => client[key])
    .filter((value) => value !== null && value !== undefined)
    .map(Number);

  if (amounts.length === 0) {
    return "-";
  }

  // Added in paise, so decimals do not drift (0.1 + 0.2)
  const totalInPaise: number = amounts.reduce(
    (total, amount) => total + Math.round(amount * 100),
    0,
  );

  return (totalInPaise / 100).toFixed(2);
};

export const getClientTotals = ({
  clients,
}: {
  clients: ClientListItem[];
}): Record<AmountKey, string> => ({
  initialBalance: getColumnTotal({ clients, key: "initialBalance" }),
  pendingBalance: getColumnTotal({ clients, key: "pendingBalance" }),
  availableBalance: getColumnTotal({ clients, key: "availableBalance" }),
  currentPnl: getColumnTotal({ clients, key: "currentPnl" }),
});
