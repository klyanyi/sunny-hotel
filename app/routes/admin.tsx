import { AdminDashboard } from "~/admin";
import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Admin Dashboard" },
    { name: "description", content: "Admin Dashboard" },
  ];
}

export default function Home() {
  return <AdminDashboard />;
}
