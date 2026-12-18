"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { updateClientStatus } from "@/app/api/actions";

interface Props {
  id: number;
  username: string;
  userStatus: boolean;
}

export const UserLockToggle = ({ id, username, userStatus }: Props) => {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string>();
  const isLocked = !userStatus;

  function handleClick() {
    const action = isLocked ? "Unlock" : "Lock";
    if (!window.confirm(`${action} user "${username}"?`)) return;

    setError(undefined);
    startTransition(async () => {
      const result = await updateClientStatus(id, isLocked);
      if (!result.success) {
        setError(result.message);
        return;
      }
      router.refresh();
    });
  }

  return (
    <div className="flex flex-col gap-1">
      <input
        type="checkbox"
        checked={isLocked}
        onChange={handleClick}
        disabled={isPending}
        aria-label={`Lock user ${username}`}
        className="h-4 w-4 cursor-pointer accent-blue-600 disabled:cursor-wait disabled:opacity-50"
      />
      {error && <span className="text-xs text-red-600">{error}</span>}
    </div>
  );
};
