import { cookies } from "next/headers";
import Link from "next/link";
import { Suspense } from "react";
import { clearCookies } from "@/api/actions";
import { Button } from "@/components/ui/button";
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
  return <NavLink label="Clients list" href={`/clients-list/${userId}`} />;
};

export const Header = () => {
  return (
    <header className="flex min-h-14 flex-wrap items-center gap-x-8 gap-y-2 border-b border-zinc-300 bg-white px-4 py-2 sm:px-6 dark:border-zinc-700 dark:bg-zinc-900">
      <Link href="/" className="text-lg font-semibold">
        Online Game
      </Link>
      <nav className="order-last flex w-full items-center justify-end gap-6 sm:order-none sm:ml-auto sm:w-auto">
        <NavLink label="User Details" href="/user-details" />
        <NavLink label="Sport Analysis" href="/sport-analysis" />
        <Suspense fallback={<Shimmer />}>
          <DynamicNavlink />
        </Suspense>
        <form action={clearCookies}>
          <Button type="submit" variant="outline" size="sm">
            Clear cookies
          </Button>
        </form>
      </nav>
      <div className="ml-auto sm:ml-0">
        <Suspense fallback={<Shimmer />}>
          <UserInfo />
        </Suspense>
      </div>
    </header>
  );
};
