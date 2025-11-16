import { API } from "@/lib/api";

export default async function usersLoader() {
  return await API.getUsers();
}
