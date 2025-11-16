import { API } from "@/lib/api";
import { redirect } from "@tanstack/react-router";

export default async function userDetailsLoader({ params }: any) {
  const user = await API.getUser(params.id);
  if (!user) throw redirect({ to: "/users" });
  return user;
}
