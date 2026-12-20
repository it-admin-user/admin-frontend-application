import type { ClientDetails } from "@/app/interface";

export const ClientDetailsCard = ({
  details,
  loading,
  message,
}: {
  details: ClientDetails | null;
  loading: boolean;
  message: string;
}) => {
  const rows: { label: string; value: string | number }[] = details
    ? [
        { label: "ID", value: details.id },
        { label: "Username", value: details.userName },
        { label: "Client name", value: details.clientName || "-" },
      ]
    : [];

  return (
    <div className="w-full max-w-sm rounded-md border p-4">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-semibold">Client Details</h3>
      </div>

      {loading && <p className="text-sm text-zinc-500">Loading...</p>}

      {!loading && message && <p className="text-sm text-red-600">{message}</p>}

      {!loading && details && (
        <dl className="space-y-2 text-sm">
          {rows.map((row) => (
            <div key={row.label} className="flex justify-between gap-4">
              <dt className="text-zinc-500">{row.label}</dt>
              <dd className="break-all text-right font-medium">{row.value}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
};
