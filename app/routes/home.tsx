import type { Route } from "./+types/home";
import HomePage  from "../homepage/homePage";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "NACOSS Internship Directory " },
    { name: "description", content: "Welcome to NACOSS internship directory!" },
  ];
}

export default function Home() {
  return <HomePage />;
}
