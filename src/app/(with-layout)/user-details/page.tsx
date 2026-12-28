import { ClientUserDetails } from "@/components/page/user-details/ClientUserDetails";

export default function Page() {
  return (
    <div className="flex flex-col gap-4 text-zinc-900 dark:text-zinc-100">
      <h1>User Details Page</h1>
      <ClientUserDetails />
    </div>
  );
}
