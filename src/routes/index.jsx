import * as React from "react";
import { createFileRoute } from "@tanstack/react-router";
import HighTechBrutalistDashboard from "../components/HighTechBrutalistDashboard";

export const Route = createFileRoute("/")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HighTechBrutalistDashboard />;
}
