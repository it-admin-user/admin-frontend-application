import Link from "next/link";
import { Suspense } from "react";
import { getClientList } from "@/api/server";
import { UserRole } from "@/app/enum";
import { NavLink } from "@/components/common/NavLink";
import { UserLockToggle } from "@/components/UserLockToggle";
import { getClientTotals } from "@/utils/client";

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

  const { initialBalance, pendingBalance, availableBalance, currentPnl } =
    getClientTotals({ clients: data });

  return (
    <div className="overflow-x-auto rounded-lg border">
      <table className="w-full whitespace-nowrap text-left text-sm">
        <thead className="bg-muted text-muted-foreground [&_th]:px-3 [&_th]:py-2.5 [&_th]:font-medium">
          <tr>
            <th>#</th>
            <th>Username</th>
            <th>Account type</th>
            <th className="text-right">Balance</th>
            <th className="text-right">Pending Bal.</th>
            <th className="text-right">Available Bal.</th>
            <th className="text-right">Current P&L</th>
            <th className="text-right">Exposure</th>
            <th className="text-center">User Lock</th>
            <th className="text-center">B Lock </th>
            <th className="text-right">My %</th>
            <th className="text-center">Action</th>
          </tr>
          {/* Totals sit right under the headings, before the clients */}
          <tr className="border-t font-semibold text-foreground [&_td]:px-3 [&_td]:py-2.5">
            <td colSpan={3}>Total</td>
            <td className="text-right tabular-nums">{initialBalance}</td>
            <td className="text-right tabular-nums">{pendingBalance}</td>
            <td className="text-right tabular-nums">{availableBalance}</td>
            <td className="text-right tabular-nums">{currentPnl}</td>
            <td colSpan={5} />
          </tr>
        </thead>
        <tbody className="[&_td]:px-3 [&_td]:py-2">
          {data.map((client, index) => (
            <tr key={client.id} className="border-t hover:bg-muted/50">
              <td>{index + 1}</td>
              <td>
                {client?.roleType === UserRole?.CLIENT ? (
                  client.username
                ) : (
                  <NavLink
                    href={`/clients-list/${client?.username}`}
                    label={client.username}
                  />
                )}
              </td>
              <td>{client.accountType}</td>
              <td className="text-right tabular-nums">
                {client.initialBalance}
              </td>
              <td className="text-right tabular-nums">
                {client.pendingBalance}
              </td>
              <td className="text-right tabular-nums">
                {client.availableBalance ?? "-"}
              </td>
              <td className="text-right tabular-nums">
                {client.currentPnl ?? "-"}
              </td>
              <td className="text-right tabular-nums">0.00</td>
              <td>
                <UserLockToggle
                  id={client.id}
                  username={client.username}
                  userStatus={Boolean(client.userStatus)}
                />
              </td>
              <td className="text-center">B Lock </td>
              <td className="text-right tabular-nums">
                {client.partnershipPercentage}%
              </td>
              {/* <td>
                {new Date(client.createdAt).toLocaleDateString()}
              </td> */}
              <td className="text-center">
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
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-semibold">Clients List</h1>
        <Link
          href="/clients-list/create"
          className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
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
