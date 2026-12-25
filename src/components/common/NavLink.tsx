import Link from "next/link";
import type { BackLinkProps } from "@/interfaces/common";

export const NavLink = ({ href, label }: BackLinkProps) => (
  <Link href={href} className="text-sm text-white underline">
    {label}
  </Link>
);
