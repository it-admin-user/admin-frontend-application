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
      <Suspense fallback="loading..">
        <ProfitLossPanel />
      </Suspense>
      <main className="flex-1 p-6">{children}</main>
    </>
  );
}
