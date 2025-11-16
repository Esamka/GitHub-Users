import { Card } from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";

export function UserCard({
  id,
  login,
  avatar_url,
}: {
  id: number;
  login: string;
  avatar_url: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.18 }}
    >
      <Card className="p-4 space-y-3 hover:shadow-lg transition">
        <img
          src={avatar_url}
          alt={`${login} avatar`}
          className="h-16 w-16 rounded-full border shadow-sm"
          loading="lazy"
        />
        <div className="font-medium">{login}</div>
        <Link
          to="/users/$id"
          params={{ id: login }}
          className="text-primary hover:underline text-sm"
        >
          View Profile →
        </Link>
      </Card>
    </motion.div>
  );
}
