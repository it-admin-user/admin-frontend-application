import Link from "next/link";
import { Suspense } from "react";
import ReportsMenu from "./ReportsMenu";
import { UserInfo } from "./UserInfo";

export default function Header() {
  return (
    <header className="flex items-center justify-between border-b border-zinc-300 bg-white px-6 py-4 dark:border-zinc-700 dark:bg-zinc-900">
      <Link href="/" className="text-lg font-semibold">
        Online Game
      </Link>
      <ReportsMenu />
      <Suspense fallback={null}>
        <UserInfo />
      </Suspense>
    </header>
  );
}
