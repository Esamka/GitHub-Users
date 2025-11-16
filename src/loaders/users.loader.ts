import { API } from "@/lib/api";

export default async function usersLoader() {
  // مرحلة Fake Data (لو حابب تفعلها): ارجع مصفوفة ثابتة بدل fetch
  // return [{ id: 1, login: "octocat", avatar_url: "..." }, ...]
  return await API.getUsers();
}
