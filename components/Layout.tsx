import React, { ReactNode } from "react";
import Meta from "./Meta";
import Header from "./Header";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-dark-bg">
      <Meta />
      <Header />
      <main>{children}</main>
    </div>
  );
}
