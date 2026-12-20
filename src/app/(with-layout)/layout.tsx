import type { ReactNode } from "react";
import Header from "../../components/common/Header";

export default function WithLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <>
      <Header />
      <main className="flex-1 p-6">{children}</main>
    </>
  );
}
