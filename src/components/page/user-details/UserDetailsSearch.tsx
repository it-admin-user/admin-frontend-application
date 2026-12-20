"use client";

import { Input } from "@base-ui/react";
import { useEffect, useRef, useState } from "react";
import { getClientUserDetails } from "@/api/actions";
import type { ClientDetails } from "@/app/interface";

export const UserDetailsSearch = ({
  onSelectClient,
}: {
  onSelectClient: (clientId: string) => void;
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<ClientDetails[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!wrapperRef.current?.contains(e.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const handleSearch = async () => {
    const clientId: string = searchQuery.trim();
    if (!clientId) return;

    const res = await getClientUserDetails(clientId);
    setLoading(false);

    if (!res.success || !res.data) {
      setMessage(res.message);
      setShowDropdown(false);
      return;
    }

    setResults([res.data]);
    setShowDropdown(true);
  };

  const handleSelect = (client: ClientDetails) => {
    setShowDropdown(false);

    onSelectClient(client?.userName);
  };

  return (
    <div className="space-y-4">
      <div ref={wrapperRef} className="relative w-full max-w-sm">
        <div className="flex gap-2">
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            onFocus={() => results.length > 0 && setShowDropdown(true)}
            placeholder="Enter client ID"
            className="flex-1 rounded-md border-2 border-white px-2 py-1"
            type="text"
          />
          <button
            type="button"
            onClick={handleSearch}
            disabled={loading}
            className="rounded-md border px-3 py-1 disabled:opacity-50"
          >
            {loading ? "Searching..." : "Search"}
          </button>
        </div>

        {showDropdown && results.length > 0 && (
          <ul className="absolute z-10 mt-1 w-full overflow-hidden rounded-md border bg-white shadow-lg dark:bg-zinc-900">
            {results.map((client) => (
              <li key={client.id}>
                <button
                  type="button"
                  onClick={() => handleSelect(client)}
                  className="flex w-full items-center justify-between px-3 py-2 text-left hover:bg-zinc-100 dark:hover:bg-zinc-800"
                >
                  <span className="font-medium">{client.userName}</span>
                  <span className="text-xs text-zinc-500">
                    #{client.id} · {client.accountType}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}

        {message && <p className="mt-1 text-sm text-red-500">{message}</p>}
      </div>
    </div>
  );
};
