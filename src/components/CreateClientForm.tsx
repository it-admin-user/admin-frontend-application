"use client";

import { type FormEvent, useState, useTransition } from "react";
import { createClient } from "@/api/actions";
import { UserRole } from "@/app/enum";
import type { RoleOption } from "@/interfaces";

const inputClass =
  "w-full rounded border border-zinc-300 bg-transparent px-3 py-2 text-sm outline-none focus:border-zinc-500 dark:border-zinc-700";

interface Props {
  roles: RoleOption[];
}

export const CreateClientForm = ({ roles }: Props) => {
  const [message, setMessage] = useState<{ ok: boolean; text: string }>();
  const [accountType, setAccountType] = useState<string>("");
  const [isPending, startTransition] = useTransition();

  const needPartnership =
    accountType !== "" && Number(accountType) !== UserRole.CLIENT;

  if (roles.length === 0) {
    return (
      <p className="text-sm text-zinc-500">
        Your account is not allowed to add client accounts.
      </p>
    );
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const deposit = String(formData.get("deposit") || "");

    setMessage(undefined);
    startTransition(async () => {
      const result = await createClient({
        accountType: Number(formData.get("accountType")),
        username: String(formData.get("username") || "").trim(),
        password: String(formData.get("password") || ""),
        masterPassword: String(formData.get("masterPassword") || ""),
        deposit: deposit ? Number(deposit) : undefined,
        partnershipPercentage: needPartnership
          ? Number(formData.get("partnershipPercentage"))
          : undefined,
      });

      setMessage({ ok: result.success, text: result.message });
      if (result.success) {
        form.reset();
        setAccountType("");
      }
    });
  }

  return (
    <form
      onSubmit={handleSubmit}
      autoComplete="off"
      className="grid max-w-3xl grid-cols-1 gap-4 rounded-lg border p-4 sm:grid-cols-2 sm:p-6"
    >
      <label className="flex flex-col gap-1 text-sm">
        Account type
        <select
          name="accountType"
          required
          value={accountType}
          onChange={(e) => setAccountType(e.target.value)}
          className={inputClass}
        >
          <option value="" disabled className="bg-background text-foreground">
            Select account type
          </option>
          {roles.map((role) => (
            <option
              key={role.value}
              value={role.value}
              className="bg-background text-foreground"
            >
              {role.label}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-1 text-sm">
        Username
        <input
          type="text"
          name="username"
          required
          minLength={3}
          maxLength={50}
          pattern="[a-zA-Z0-9_.]{3,50}"
          title="3-50 characters: letters, numbers, underscore or dot"
          autoComplete="off"
          className={inputClass}
        />
      </label>

      <label className="flex flex-col gap-1 text-sm">
        Password
        <input
          type="password"
          name="password"
          required
          autoComplete="new-password"
          className={inputClass}
        />
      </label>

      <label className="flex flex-col gap-1 text-sm">
        Deposit (optional)
        <input
          type="number"
          name="deposit"
          min={0}
          step="0.01"
          placeholder="0.00"
          className={inputClass}
        />
      </label>

      {needPartnership && (
        <label className="flex flex-col gap-1 text-sm">
          Partnership (%)
          <input
            type="number"
            name="partnershipPercentage"
            required
            min={1}
            max={100}
            step="0.01"
            placeholder="1 - 100"
            className={inputClass}
          />
        </label>
      )}

      <label className="flex flex-col gap-1 text-sm">
        Your password (master password)
        <input
          type="password"
          name="masterPassword"
          required
          autoComplete="new-password"
          className={inputClass}
        />
      </label>

      <button
        type="submit"
        disabled={isPending}
        className="rounded bg-zinc-900 px-8 py-2 text-sm font-medium text-white hover:bg-zinc-700 disabled:opacity-60 sm:col-span-2 sm:w-fit dark:bg-white dark:text-black dark:hover:bg-zinc-200"
      >
        {isPending ? "Adding..." : "Add account"}
      </button>

      {message && (
        <p
          className={`text-sm sm:col-span-2 ${message.ok ? "text-green-600" : "text-red-600"}`}
        >
          {message.text}
        </p>
      )}
    </form>
  );
};
