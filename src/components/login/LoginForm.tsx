"use client";

import { useRouter } from "next/navigation";
import { type FormEvent, useState, useTransition } from "react";
import { login } from "@/api/actions";

export default function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [userId, setUserId] = useState("sub_super_master_1");
  const [pws, setPws] = useState("secret123");
  const [isPending, startTransition] = useTransition();
  // Inputs stay read-only until focused so the browser can't autofill them on load.
  const [editable, setEditable] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // Read-only inputs skip the "required" check, so validate here too.
    if (!userId || !pws) {
      setError("Please enter your user ID and password");
      return;
    }

    setError("");
    startTransition(async () => {
      const result = await login({ userId, password: pws });

      if (!result.success) {
        setError(result.message);
        return;
      }

      router.replace("/");
    });
  }

  return (
    <>
      <form
        onSubmit={handleSubmit}
        autoComplete="off"
        className="flex flex-col gap-3"
      >
        <input
          type="text"
          name="userId"
          placeholder="User ID"
          aria-label="User ID"
          autoComplete="off"
          readOnly={!editable}
          onFocus={() => setEditable(true)}
          required
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          className="rounded border border-zinc-300 bg-transparent px-3 py-2 text-sm outline-none focus:border-zinc-500 dark:border-zinc-700"
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          aria-label="Password"
          autoComplete="new-password"
          readOnly={!editable}
          onFocus={() => setEditable(true)}
          required
          value={pws}
          onChange={(e) => setPws(e.target.value)}
          className="rounded border border-zinc-300 bg-transparent px-3 py-2 text-sm outline-none focus:border-zinc-500 dark:border-zinc-700"
        />

        <button
          type="submit"
          disabled={isPending}
          className="mt-1 rounded bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 disabled:opacity-60 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
        >
          {isPending ? "Logging in..." : "Login"}
        </button>
      </form>

      {error && (
        <p role="alert" className="mt-3 text-sm text-red-600">
          {error}
        </p>
      )}
    </>
  );
}
