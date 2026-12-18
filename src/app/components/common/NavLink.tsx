import Link from "next/link";

interface BackLinkProps {
  href: string;
  label: string;
}

const NavLink = ({ href, label }: BackLinkProps) => (
  <Link
    href={href}
    className="text-sm text-zinc-500 hover:underline dark:text-zinc-400"
  >
    ← {label}
  </Link>
);

export default NavLink;
