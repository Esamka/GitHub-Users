import { redirect } from "@tanstack/react-router";

export default function AuthGuard() {
  const logged = localStorage.getItem("auth") === "true";
  if (!logged) throw redirect({ to: "/login" });
}
