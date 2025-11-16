import { useEffect } from "react";
import { useLoaderData } from "@tanstack/react-router";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import type { GitHubUser } from "@/lib/api";
import { motion } from "framer-motion";
import { MapPin, Users, FolderGit2 } from "lucide-react";
import { Button } from "@/components/ui/button";

// ← استدعاء صورة GitHub المحلية
import gitHubLogo from "@/assets/gitHub.png";

export default function UserDetails() {
  const user = useLoaderData({ from: "/users/$id" }) as GitHubUser;

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  return (
    <div
      className="
        w-full 
        h-[calc(100vh-64px)]
        bg-gradient-to-br from-sky-50 via-blue-50 to-indigo-100
        overflow-hidden
        flex flex-col items-center
        pt-6
      "
    >
      {/* Avatar */}
      <Avatar className="h-36 w-36 ring-8 ring-blue-400/20 shadow-xl mb-3">
        <AvatarImage src={user.avatar_url} />
        <AvatarFallback className="text-4xl">
          {user.login?.[0].toUpperCase()}
        </AvatarFallback>
      </Avatar>

      <h1 className="text-3xl font-extrabold text-slate-800 mt-1">
        {user.login}
      </h1>

      {user.name && (
        <p className="text-slate-500 text-base mt-1">{user.name}</p>
      )}

      {user.location && (
        <div className="flex items-center gap-2 text-slate-600 text-sm mt-2">
          <MapPin className="w-4 h-4 text-indigo-500" />
          {user.location}
        </div>
      )}

      <div
        className="
          w-full max-w-5xl 
          grid grid-cols-3 gap-5
          mt-8
          px-8
        "
      >
        {[
          { icon: FolderGit2, label: "Repositories", value: user.public_repos },
          { icon: Users, label: "Followers", value: user.followers },
          { icon: Users, label: "Following", value: user.following },
        ].map((stat, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.04 }}
            transition={{ type: "spring", stiffness: 170, damping: 12 }}
            className="
              bg-white/80 backdrop-blur-xl
              rounded-2xl border border-slate-200/60 
              py-5 shadow-md
              flex flex-col items-center
            "
          >
            <stat.icon className="w-6 h-6 text-indigo-600 mb-2" />
            <p className="text-xs text-slate-500">{stat.label}</p>
            <p className="text-xl font-bold text-slate-800 mt-1">
              {stat.value}
            </p>
          </motion.div>
        ))}
      </div>

      {/* GitHub Button */}
      <motion.div
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.96 }}
        transition={{ type: "spring", stiffness: 200, damping: 14 }}
        className="mt-10"
      >
        <Button
          asChild
          className="
            relative overflow-hidden
            px-10 py-4
            rounded-full
            text-white text-base font-semibold
            bg-gradient-to-r from-blue-500 to-indigo-600
            hover:from-blue-600 hover:to-indigo-700
            shadow-md hover:shadow-xl
            transition-all duration-300
          "
        >
          <a href={user.html_url} target="_blank" rel="noreferrer">
            <span className="relative z-10 flex items-center gap-2">
              <img src={gitHubLogo} alt="GitHub" className="w-5 h-5" />
              Open GitHub Profile →
            </span>

            <motion.span
              className="
                absolute inset-0 
                bg-gradient-to-r from-indigo-500 to-blue-400 
                opacity-0
                hover:opacity-100
                transition-opacity duration-300
              "
            />
          </a>
        </Button>
      </motion.div>
    </div>
  );
}
