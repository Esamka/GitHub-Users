import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

export default function ErrorBoundary({ error }: any) {
  const onRetry = () => window.location.reload();
  return (
    <div className="max-w-lg mx-auto pt-10">
      <Alert variant="destructive">
        <AlertTitle>Oops! Something went wrong</AlertTitle>
        <AlertDescription className="mt-2">
          {error?.message || "Unexpected error"}
        </AlertDescription>
      </Alert>
      <div className="mt-4">
        <Button onClick={onRetry}>Retry</Button>
      </div>
    </div>
  );
}
