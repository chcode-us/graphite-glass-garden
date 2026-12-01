import type { ReactNode } from "react";
import { Backdrop } from "./Backdrop";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { NewYear } from "@/components/new-year/NewYear";

type Props = { nav: { href: string; label: string }[]; children: ReactNode };

export function PageShell({ nav, children }: Props) {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <Backdrop />
      <Header links={nav} />
      <main>{children}</main>
      <NewYear />
      <Footer />
    </div>
  );
}
