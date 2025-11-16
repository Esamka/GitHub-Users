import { useLoaderData } from "@tanstack/react-router";
import { SearchBar } from "@/components/search-bar";
import type { GitHubUser } from "@/lib/api";
import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { motion } from "framer-motion";

export default function Users() {
  const users = useLoaderData({ from: "/users" }) as GitHubUser[];
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return users;
    return users.filter((u) => u.login.toLowerCase().includes(q));
  }, [users, query]);

  return (
    <div
      className="
    min-h-[calc(100vh-64px)]
    w-full 
    bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 
    flex flex-col items-center justify-start 
    py-10 px-4 md:px-8 lg:px-16 
    text-gray-800
  "
    >
      {/* 🧭 العنوان والبحث */}
      <motion.div
        className="w-full max-w-5xl bg-white/70 backdrop-blur-md border border-blue-100 shadow-sm rounded-2xl px-6 md:px-10 py-8 mb-8 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
          <h1
    className="
      text-5xl md:text-6xl 
      font-bold italic 
      bg-gradient-to-r from-blue-500 via-indigo-500 to-blue-400
      bg-clip-text text-transparent
      tracking-tight
      drop-shadow-sm
      mb-8
    "
  >
    GitHub Users
  </h1>
        <div className="flex justify-center">
          <div className="w-full max-w-md">
            <SearchBar
              value={query}
              onChange={setQuery}
              placeholder="Search for a GitHub username..."
              className="rounded-xl shadow-sm border border-slate-200 focus:ring-2 focus:ring-blue-400"
            />
          </div>
        </div>
      </motion.div>

      {/* ⚙️ جدول المستخدمين */}
      <motion.div
        className="w-full max-w-5xl bg-white rounded-2xl border border-slate-100 shadow-md overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <Table>
          <TableHeader className="bg-slate-100 text-gray-700">
            <TableRow>
              <TableHead className="w-[100px] text-center font-medium">
                Avatar
              </TableHead>
              <TableHead className="font-medium">Username</TableHead>
              <TableHead className="font-medium text-right pr-6">
                Profile
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {filtered.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={3}
                  className="text-center py-10 text-gray-500"
                >
                  No users found 😔
                </TableCell>
              </TableRow>
            ) : (
              filtered.map((user, i) => (
                <motion.tr
                  key={user.id}
                  whileHover={{
                    backgroundColor: "rgba(225,240,255,0.7)",
                    y: -1,
                    boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
                  }}
                  transition={{ duration: 0.15, ease: "easeOut" }}
                  className={`cursor-pointer border-b ${
                    i % 2 === 0 ? "bg-white" : "bg-blue-50/20"
                  } hover:shadow-sm transition-all`}
                >
                  <TableCell className="py-4 text-center">
                    <img
                      src={user.avatar_url}
                      alt={user.login}
                      className="h-10 w-10 rounded-full border border-slate-200 shadow-sm mx-auto"
                    />
                  </TableCell>
                  <TableCell className="font-medium text-gray-800">
                    {user.login}
                  </TableCell>
                  <TableCell className="text-right pr-6">
                    <Link
                      to="/users/$id"
                      params={{ id: user.login }}
                      className="relative text-blue-600 hover:text-indigo-600 text-sm font-medium transition-all duration-300 after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[2px] after:bg-gradient-to-r from-blue-400 to-indigo-500 hover:after:w-full after:transition-all after:duration-300"
                    >
                      View Profile →
                    </Link>
                  </TableCell>
                </motion.tr>
              ))
            )}
          </TableBody>
        </Table>
      </motion.div>
    </div>
  );
}
