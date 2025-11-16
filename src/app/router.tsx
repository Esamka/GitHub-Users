import React from "react";
import {
  createRouter,
  RouterProvider,
  createRootRoute,
  createRoute,
} from "@tanstack/react-router";
import Layout from "@/components/layout";
import ErrorBoundary from "@/errors/error-boundary";
import NotFoundPage from "@/errors/not-found";
import usersLoader from "@/loaders/users.loader";
import userDetailsLoader from "@/loaders/user-details.loader";
import { auth } from "@/lib/auth";
import { redirect } from "@tanstack/react-router";
import { Skeleton } from "@/components/ui/skeleton";

// 💤 Lazy pages
const Home = React.lazy(() => import("@/pages/home"));
const Login = React.lazy(() => import("@/pages/login"));
const Users = React.lazy(() => import("@/pages/users"));
const UserDetails = React.lazy(() => import("@/pages/user-details"));

// 🔒 Auth Guard
const AuthGuard = () => {
  if (!auth.isAuthenticated()) throw redirect({ to: "/login" });
  return;
};

// 🌿 Root route
const rootRoute = createRootRoute({
  component: Layout,
  errorComponent: ErrorBoundary,
  notFoundComponent: NotFoundPage,
});

// 🧭 Routes
const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: Home,
});

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  component: Login,
});

const usersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "users", // ✅ بدون "/"
  beforeLoad: AuthGuard,
  loader: usersLoader,
  component: Users,
});

const userDetailsRoute = createRoute({
  getParentRoute: () => rootRoute, // ✅ خليه sibling مش child
  path: "users/$id",
  loader: userDetailsLoader,
  component: UserDetails,
});

// 🌲 Route Tree
const routeTree = rootRoute.addChildren([
  homeRoute,
  loginRoute,
  usersRoute,
  userDetailsRoute, // ✅ نفس المستوى
]);

// 🚀 Router instance
export const router = createRouter({
  routeTree,
  defaultPreload: "intent",
});

// 🧩 Route type registration
declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

// ⚡ App Router
export function AppRouter() {
  return (
    <React.Suspense
      fallback={
        <div className="p-10 max-w-lg mx-auto space-y-3">
          <Skeleton className="h-6 w-40" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-2/3" />
        </div>
      }
    >
      <RouterProvider router={router} />
    </React.Suspense>
  );
}
