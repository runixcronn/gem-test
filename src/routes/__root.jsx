import * as React from "react";
import { Outlet, createRootRoute, Link } from "@tanstack/react-router";

export const Route = createRootRoute({
  component: RootComponent,
});

function RootComponent() {
  return (
    <React.Fragment>
      <div className="fixed top-0 right-0 z-[100] m-4 flex gap-4 bg-[#0A0A0A] border border-[#1A1A1A] p-2 shadow-[2px_2px_0px_#BC0000] text-xs font-mono">
        <Link
          to="/"
          className="text-gray-400 hover:text-white [&.active]:text-[#BC0000] [&.active]:font-bold uppercase tracking-widest transition-colors"
        >
          Dashboard
        </Link>
        <span className="text-[#1A1A1A]">|</span>
        <Link
          to="/landing"
          className="text-gray-400 hover:text-white [&.active]:text-[#BC0000] [&.active]:font-bold uppercase tracking-widest transition-colors"
        >
          Landing
        </Link>
      </div>
      <Outlet />
    </React.Fragment>
  );
}
