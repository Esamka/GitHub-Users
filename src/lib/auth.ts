export const auth = {
  isAuthenticated(): boolean {
    return localStorage.getItem("auth") === "true";
  },
  login() {
    localStorage.setItem("auth", "true");
  },
  logout() {
    localStorage.removeItem("auth");
  },
};
