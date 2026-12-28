import { Suspense } from "react";
import { getClientUserDetails } from "@/api/actions";
import { getLockedPermissions } from "@/api/server";
import { NavLink } from "@/components/common/NavLink";
import { SportsPermissionForm } from "@/components/SportsPermissionForm";

const PermissionContent = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;
  console.log("slug", slug);
  const { message, data: client } = await getClientUserDetails(slug);

  if (!client) {
    return <p className="text-sm text-red-600">{message}</p>;
  }

  const locked = await getLockedPermissions(client.id);
  if (!locked.success) {
    return <p className="text-sm text-red-600">{locked.message}</p>;
  }

  return (
    <>
      <p className="mb-4 text-sm text-zinc-500">
        Sports allowed for <strong>{client.userName}</strong> (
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
