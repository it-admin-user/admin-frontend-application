import { type ReactNode, Suspense } from "react";
import { Header } from "@/components/common/Header";
import { ProfitLossPanel } from "@/components/common/ProfitLossPanel";

export default function WithLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <>
      <Header />
      <Suspense fallback={<div className="h-27 bg-C_003D54" />}>
        <ProfitLossPanel />
      </Suspense>
      <main className="flex-1 px-4 py-6 sm:px-6">{children}</main>
    </>
  );
}
