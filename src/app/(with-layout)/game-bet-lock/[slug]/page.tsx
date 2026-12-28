import { Suspense } from "react";
import { getClientList, getLockedPermissions } from "@/api/server";
import { NavLink } from "@/components/common/NavLink";
import { SportsPermissionForm } from "@/components/SportsPermissionForm";

const PermissionContent = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;
  const id = Number(slug);
  const [{ success, message, data }, locked] = await Promise.all([
    getClientList({ slug }),
    getLockedPermissions(id),
  ]);

  if (!success) {
    return <p className="text-sm text-red-600">{message}</p>;
  }

  const client = data.find((c) => c.id === id);
  if (!client) {
    return <p className="text-sm text-red-600">Client not found.</p>;
  }

  if (!locked.success) {
    return <p className="text-sm text-red-600">{locked.message}</p>;
  }

  return (
    <>
      <p className="mb-4 text-sm text-zinc-500">
        Sports allowed for <strong>{client.username}</strong> (
        {client.accountType})
      </p>
      <SportsPermissionForm id={client.id} initialSelected={locked.data} />
    </>
  );
};

export default function GameBetLockPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="w-full px-4 py-4 sm:px-8">
      <NavLink href="/clients-list" label="Back to clients list" />
      <h1 className="mt-2 mb-4 text-xl font-semibold">Sports Permission</h1>
      <Suspense fallback={<p className="text-sm text-zinc-500">Loading...</p>}>
        <PermissionContent params={params} />
      </Suspense>
    </div>
  );
}
