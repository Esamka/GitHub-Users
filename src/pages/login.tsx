import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import { useNavigate } from "@tanstack/react-router";
import { auth } from "@/lib/auth";
import { LogIn } from "lucide-react";

export default function Login() {
  const navigate = useNavigate();

  const handleLogin = () => {
    auth.login();
    navigate({ to: "/users", replace: true });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="flex justify-center items-center min-h-[70vh] px-4"
    >
      <Card className="p-8 w-full max-w-md shadow-md border border-border/60 backdrop-blur-sm bg-card/90 space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-semibold text-primary tracking-tight">
            Welcome Back 👋
          </h1>
          <p className="text-muted-foreground text-sm">
            Log in to explore GitHub users and their profiles.
          </p>
        </div>

        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.3 }}
        >
          <Button
            onClick={handleLogin}
            className="w-full flex items-center justify-center gap-2 bg-primary text-white hover:bg-primary/90 active:scale-[0.98] transition-all duration-200"
          >
            <LogIn className="w-4 h-4" />
            <span>Login</span>
          </Button>
        </motion.div>
      </Card>
    </motion.div>
  );
}
