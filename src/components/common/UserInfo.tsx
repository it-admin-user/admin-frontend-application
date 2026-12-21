import { cookies } from "next/headers";
import { getRoleLabel } from "@/app/enum";

export const UserInfo = async () => {
  const cookieStore = await cookies();
  const userId = cookieStore.get("userId")?.value;
  const roleLabel = getRoleLabel(Number(cookieStore.get("roleType")?.value));

  if (!userId && !roleLabel) return null;

  return (
    <div className="flex flex-col items-end gap-0.5 text-xs">
      {userId && (
        <p>
          <span className="text-zinc-500 dark:text-zinc-400">User Name: </span>
          <span className="font-medium">{userId}</span>
        </p>
      )}
      {roleLabel && (
        <p>
          <span className="text-zinc-500 dark:text-zinc-400">Role: </span>
          <span className="font-medium">{roleLabel}</span>
        </p>
      )}
    </div>
  );
};
