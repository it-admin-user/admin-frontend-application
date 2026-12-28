import Link from "next/link";
import { Suspense } from "react";
import { getClientList } from "@/api/server";
import { UserRole } from "@/app/enum";
import { NavLink } from "@/components/common/NavLink";
import { UserLockToggle } from "@/components/UserLockToggle";

export async function ClientsTable({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { success, message, data } = await getClientList({ slug });
  console.log(data);
  if (!success) {
    return <p className="text-sm text-red-600">{message}</p>;
  }

  if (data.length === 0) {
    return <p className="text-sm text-zinc-500">No clients yet.</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-zinc-300 dark:border-zinc-700">
            <th className="px-3 py-2">#</th>
            <th className="px-3 py-2">Username</th>
            <th className="px-3 py-2">Account type</th>
            <th className="px-3 py-2">Balance</th>
            <th className="px-3 py-2">Pending Bal.</th>
            <th className="px-3 py-2">Avelaible Bal.</th>
            <th className="px-3 py-2">Current P&L</th>
            <th className="px-3 py-2">Exposure</th>
            <th className="px-3 py-2">User Lock</th>
            <th className="px-3 py-2">B Lock </th>
            <th className="px-3 py-2">My %</th>
            <th className="px-3 py-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {data.map((client, index) => (
            <tr
              key={client.id}
              className="border-b border-zinc-200 dark:border-zinc-800"
            >
              <td className="px-3 py-2">{index + 1}</td>
              <td className="px-3 py-2">
                {client?.roleType === UserRole?.CLIENT ? (
                  client.username
                ) : (
                  <NavLink
                    href={`/clients-list/${client?.username}`}
                    label={client.username}
                  />
                )}
              </td>
              <td className="px-3 py-2">{client.accountType}</td>
              <td className="px-3 py-2">{client.initialBalance}</td>
              <td className="px-3 py-2">{client.pendingBalance}</td>
              <td className="px-3 py-2">0.00</td>
              <td className="px-3 py-2">0.00</td>
              <td className="px-3 py-2">0.00</td>
              <td className="px-3 py-2">
                <UserLockToggle
                  id={client.id}
                  username={client.username}
                  userStatus={Boolean(client.userStatus)}
                />
              </td>
              <th className="px-3 py-2">B Lock </th>
              <th className="px-3 py-2">{client?.partnershipPercentage}%</th>
              {/* <td className="px-3 py-2">
                {new Date(client.createdAt).toLocaleDateString()}
              </td> */}
              <td className="px-3 py-2">
                <Link
                  href={`/game-bet-lock/${client?.username}`}
                  className="text-blue-500 hover:underline"
                >
                  GC
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ClientsListPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="p-4">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-xl font-semibold">Clients List</h1>
        <Link
          href="/clients-list/create"
          className="rounded px-4 py-2 text-sm font-medium text-white "
        >
          Add client account
        </Link>
      </div>
      <Suspense fallback={<p className="text-sm text-zinc-500">Loading...</p>}>
        <ClientsTable params={params} />
      </Suspense>
    </div>
  );
}
