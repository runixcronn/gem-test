import * as React from "react";
import { createFileRoute } from "@tanstack/react-router";
import IndustrialNoirLanding from "../components/IndustrialNoirLanding";

export const Route = createFileRoute("/landing")({
  component: RouteComponent,
});

function RouteComponent() {
  return <IndustrialNoirLanding />;
}
