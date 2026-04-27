import Header from "@/components/landing/Header";
import React, { ReactNode } from "react";

export default function LandingLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      <main>{children} </main>
    </>
  );
}
