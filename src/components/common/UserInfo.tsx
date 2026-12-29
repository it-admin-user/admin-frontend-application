import { cookies } from "next/headers";
import { getRoleLabel } from "@/app/enum";

export const UserInfo = async () => {
  const cookieStore = await cookies();
  const userId = cookieStore.get("userId")?.value;
  const roleLabel = getRoleLabel(Number(cookieStore.get("roleType")?.value));

  if (!userId && !roleLabel) return null;

  return (
    <dl className="grid grid-cols-[auto_auto] gap-x-2 gap-y-0.5 text-xs">
      {userId && (
        <>
          <dt className="text-zinc-500 dark:text-zinc-400">User Name:</dt>
          <dd className="break-all font-medium">{userId}</dd>
        </>
      )}
      {roleLabel && (
        <>
          <dt className="text-zinc-500 dark:text-zinc-400">Role:</dt>
          <dd className="font-medium">{roleLabel}</dd>
        </>
      )}
    </dl>
  );
};
