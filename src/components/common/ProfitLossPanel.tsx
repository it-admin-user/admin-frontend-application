import { twMerge } from "cn";
import { cookies } from "next/headers";
import { getProfitLossSummery } from "@/api/server";
import { getRoleLabel } from "@/app/enum";
import { FIELDS } from "@/constants/common";
import type { Field } from "@/enums";

const getColor = (value: number | string, type: Field["type"]) => {
  if (type === "text") return "text-white";
  const amount = Number(value);
  if (amount < 0) return "text-red-400";
  if (type === "balance") return "text-green-300";
  if (amount > 0 && type === "pnl") return "text-green-300";
  return "text-white";
};

// SUPER_MASTER -> Super Master
export const ProfitLossPanel = async () => {
  const cookieStore = await cookies();
  const userId = cookieStore.get("userId")?.value;
  const roleLabel = getRoleLabel(Number(cookieStore.get("roleType")?.value));

  if (!userId && !roleLabel) return null;
  const { data } = await getProfitLossSummery();

  return (
    <section className="bg-C_003D54 px-4 py-3 sm:px-6">
      <dl className="grid grid-flow-col grid-rows-2 auto-cols-[minmax(max-content,1fr)] gap-x-6 gap-y-3 overflow-x-auto whitespace-nowrap">
        <div>
          <dt className="text-xs text-white">User ID</dt>
          <dd className="text-sm font-semibold text-white">{userId}</dd>
        </div>
        <div>
          <dt className="text-xs text-white">Role</dt>
          <dd className="text-sm font-semibold text-white">{roleLabel}</dd>
        </div>
        {FIELDS.map(({ key, label, type }) => (
          <div key={key}>
            <dt className="text-xs text-white">{label}</dt>
            <dd
              className={twMerge(
                "text-sm font-semibold tabular-nums",
                getColor(data?.[key] ?? "", type),
              )}
            >
              {data?.[key]}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
};
