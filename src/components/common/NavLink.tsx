import Link from "next/link";
import type { BackLinkProps } from "@/interfaces/common";

export const NavLink = ({ href, label }: BackLinkProps) => (
  <Link
    href={href}
    className="text-sm text-foreground underline underline-offset-4"
  >
    {label}
  </Link>
);
