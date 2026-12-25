import { cookies } from "next/headers";
import Link from "next/link";
import { Suspense } from "react";
import { NavLink } from "./NavLink";
import { UserInfo } from "./UserInfo";

const Shimmer = () => {
  return (
    <div className="animate-pulse space-y-3">
      <div className="h-3 w-10 rounded bg-gray-200" />
    </div>
  );
};

const DynamicNavlink = async () => {
  const cookieStore = await cookies();
  const userId = cookieStore.get("userId")?.value;
  return <NavLink label=" Clients list" href={`/clients-list/${userId}`} />;
};

export const Header = () => {
  return (
    <header className="flex items-center justify-between border-b border-zinc-300 bg-white px-6 py-4 dark:border-zinc-700 dark:bg-zinc-900">
      <Link href="/" className="text-lg font-semibold">
        Online Game
      </Link>
      <nav className="flex items-center gap-4">
        <NavLink label=" User Details" href="/user-details" />
        <Suspense fallback={<Shimmer />}>
          <DynamicNavlink />
        </Suspense>
      </nav>
      <Suspense fallback={<Shimmer />}>
        <UserInfo />
      </Suspense>
    </header>
  );
};
