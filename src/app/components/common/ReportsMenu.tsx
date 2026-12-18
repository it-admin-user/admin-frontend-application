"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

const REPORT_LINKS = [{ href: "/user-details", label: "User Details" }];

export default function ReportsMenu() {
  const [open, setOpen] = useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        openOnHover
        delay={100}
        closeDelay={150}
        render={<Button variant="outline" />}
      >
        Reports
      </PopoverTrigger>
      <PopoverContent className="w-48 gap-1 p-1">
        {REPORT_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setOpen(false)}
            className="rounded-md px-2 py-1.5 text-sm hover:bg-accent hover:text-accent-foreground"
          >
            {link.label}
          </Link>
        ))}
      </PopoverContent>
    </Popover>
  );
}
