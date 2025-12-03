import type { Route } from "./+types/home";
import { Welcome } from "../welcome/welcome";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Sunny Beach Hotel" },
    { name: "description", content: "Welcome to Sunny Beach Hotel!" },
  ];
}

export default function Home() {
  return <Welcome />;
}
