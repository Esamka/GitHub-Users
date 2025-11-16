export type GitHubUser = {
  id: number;
  login: string;
  avatar_url: string;
  html_url: string;
  name?: string;
  bio?: string;
  location?: string;
  public_repos?: number;
  followers?: number;
  following?: number;
};

export const API = {
  async getUsers(): Promise<GitHubUser[]> {
    const res = await fetch("https://api.github.com/users");
    if (!res.ok) throw new Error("Failed to fetch users");
    return res.json();
  },

  async getUser(username: string): Promise<GitHubUser | null> {
    const res = await fetch(`https://api.github.com/users/${username}`);
    if (res.status === 404) return null;
    if (!res.ok) throw new Error("Failed to fetch user");
    return res.json();
  },
};
