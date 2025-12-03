import { Secure } from "~/secure";
import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Secure Booking" },
    { name: "description", content: "Secure your booking" },
  ];
}

export default function Home() {
  return <Secure />;
}
