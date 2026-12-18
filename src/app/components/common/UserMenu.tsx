"use client";

import { ChevronDownIcon } from "lucide-react";
import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const MENU_LINKS = [{ href: "/clients-list", label: "Clients list" }];

export default function UserMenu({ userId }: { userId: string }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="group flex items-center gap-1 rounded px-2 py-1 outline-none focus-visible:ring-2 focus-visible:ring-ring/50">
        <span className="text-xs text-zinc-500 dark:text-zinc-400">
          User Name:{" "}
        </span>
        <span className="font-medium">{userId}</span>
        <ChevronDownIcon
          aria-hidden
          className="size-4 text-zinc-500 transition-transform group-data-popup-open:rotate-180"
        />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-48">
        {MENU_LINKS.map((link) => (
          <DropdownMenuItem key={link.href} render={<Link href={link.href} />}>
            {link.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
