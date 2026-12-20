"use client";

import { type ReactNode, useEffect, useState } from "react";
import { getClientUserDetails } from "@/api/actions";
import type { ClientDetails } from "@/app/interface";
import { ClientDetailsCard } from "./ClientDetailsCard";
import { UserDetailsSearch } from "./UserDetailsSearch";

export const ClientUserDetails = () => {
  const [selectedClientId, setSelectedClientId] = useState<string | null>(null);
  const [details, setDetails] = useState<ClientDetails | null>(null);
  const [message, setMessage] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    if (selectedClientId === null) return;

    let ignore = false;

    const handleFullDetails = async () => {
      setLoading(true);
      setMessage("");

      // true => URL: /api/clients/<selectedClientId>?details=full
      const res = await getClientUserDetails(selectedClientId, true);
      if (ignore) return;

      setDetails(res.success ? res.data : null);
      setMessage(res.success ? "" : res.message);
      setLoading(false);
    };

    handleFullDetails();

    return () => {
      ignore = true;
    };
  }, [selectedClientId]);

  // Right wale 6 box: har box me ek field
  const boxes: { label: string; value: ReactNode }[] = details
    ? [
        { label: "Account type", value: details.accountType },
        { label: "Balance", value: details.balance },
        {
          label: "Status",
          value: details.userStatus ? (
            <span className="text-green-500">Active</span>
          ) : (
            <span className="text-red-500">Inactive</span>
          ),
        },
        {
          label: "Bet lock",
          value: details.betLock ? (
            <span className="text-red-500">Yes</span>
          ) : (
            <span className="text-green-500">No</span>
          ),
        },
        {
          label: "Created",
          value: details.createdAt
            ? new Date(details.createdAt).toLocaleDateString()
            : "-",
        },
        {
          label: "Hierarchy path",
          value: details.hierarchyPath?.length ? (
            <ol className="space-y-1 text-sm font-medium">
              {details.hierarchyPath.map((user) => (
                <li key={user.id}>{user.user_id}</li>
              ))}
            </ol>
          ) : (
            "-"
          ),
        },
      ]
    : [];

  return (
    <div>
      <UserDetailsSearch onSelectClient={setSelectedClientId} />

      {selectedClientId !== null && (
        // Mobile: sab upar-neeche. Badi screen (lg): left me card, right me boxes
        <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-start">
          <ClientDetailsCard
            details={details}
            loading={loading}
            message={message}
          />

          {/* 3 column x 2 row grid. Data aane ke baad hi dikhega */}
          {!loading && boxes.length > 0 && (
            <div className="grid min-w-0 flex-1 grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {boxes.map((box) => (
                <div key={box.label} className="min-h-40 rounded-md border p-4">
                  <p className="text-sm text-zinc-500">{box.label}</p>
                  <div className="mt-2 break-all text-2xl font-semibold">
                    {box.value}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
