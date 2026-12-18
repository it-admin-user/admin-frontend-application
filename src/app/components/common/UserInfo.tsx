import { cookies } from "next/headers";
import { getRoleLabel } from "@/app/enum";
import UserMenu from "./UserMenu";

export const UserInfo = async () => {
  const cookieStore = await cookies();
  const userId = cookieStore.get("userId")?.value;
  const roleLabel = getRoleLabel(Number(cookieStore.get("roleType")?.value));

  if (!userId && !roleLabel) return null;

  return (
    <div className="flex items-center gap-6 ">
      {userId && <UserMenu userId={userId} />}
      {roleLabel && (
        <p>
          <span className="text-zinc-300 text-xs dark:text-zinc-400">
            Role:{" "}
          </span>
          <span className="font-medium">{roleLabel}</span>
        </p>
      )}
    </div>
  );
};
