import { cookies } from "next/headers";
import Link from "next/link";
import { Suspense } from "react";
import { CreateClientForm } from "@/app/components/CreateClientForm";
import { getCreatableRoles } from "@/app/enum";

const CreateClientFormWithRoles = async () => {
  const roleType = Number((await cookies()).get("roleType")?.value);
  return <CreateClientForm roles={getCreatableRoles(roleType)} />;
};

export default function CreateClientPage() {
  return (
    <div className="w-full px-4 py-4 sm:px-8">
      <Link
        href="/clients-list"
        className="text-sm text-zinc-500 hover:underline dark:text-zinc-400"
      >
        ← Back to clients list
      </Link>
      <h1 className="mt-2 mb-4 text-xl font-semibold">Add client account</h1>

      <Suspense fallback={<p className="text-sm text-zinc-500">Loading...</p>}>
        <CreateClientFormWithRoles />
      </Suspense>
    </div>
  );
}
