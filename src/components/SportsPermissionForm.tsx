"use client";

import { useState, useTransition } from "react";
import { updateSportsPermissions } from "@/api/actions";
import { PERMISSION_GROUPS } from "@/app/enum";

interface Props {
  id: number;
  initialSelected?: number[];
}

export const SportsPermissionForm = ({ id, initialSelected = [] }: Props) => {
  const [selected, setSelected] = useState<number[]>(initialSelected);
  const [message, setMessage] = useState<{ ok: boolean; text: string }>();
  const [isPending, startTransition] = useTransition();

  function toggle(sportId: number) {
    setSelected((prev) =>
      prev.includes(sportId)
        ? prev.filter((s) => s !== sportId)
        : [...prev, sportId],
    );
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage(undefined);
    startTransition(async () => {
      const result = await updateSportsPermissions(id, selected);
      setMessage({ ok: result.success, text: result.message });
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex max-w-5xl flex-col gap-4">
      <div className="grid gap-4 md:grid-cols-3">
        {PERMISSION_GROUPS.map((group) => (
          <fieldset
            key={group.title}
            className="flex flex-col gap-3 rounded border border-zinc-300 p-4 dark:border-zinc-700"
          >
            <legend className="px-1 text-sm font-semibold">
              {group.title}
            </legend>
            {group.sections.map((section, i) => (
              <div key={section.title ?? i} className="flex flex-col gap-3">
                {section.title && (
                  <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                    {section.title}
                  </p>
                )}
                {section.items.map((item) => (
                  <label
                    key={item.id}
                    className={`flex cursor-pointer items-center gap-3 text-sm ${section.title ? "pl-4" : ""}`}
                  >
                    <input
                      type="checkbox"
                      checked={selected.includes(item.id)}
                      onChange={() => toggle(item.id)}
                      disabled={isPending}
                      className="h-4 w-4 cursor-pointer accent-blue-600"
                    />
                    {item.label}
                  </label>
                ))}
              </div>
            ))}
          </fieldset>
        ))}
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="w-fit rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
      >
        {isPending ? "Saving..." : "Save"}
      </button>

      {message && (
        <p
          className={`text-sm ${message.ok ? "text-green-600" : "text-red-600"}`}
        >
          {message.text}
        </p>
      )}
    </form>
  );
};
