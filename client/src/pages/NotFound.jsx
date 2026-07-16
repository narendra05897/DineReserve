import { UtensilsCrossed } from "lucide-react";
import { Link } from "react-router-dom";
import Button from "../components/common/Button";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <UtensilsCrossed size={40} className="mb-4 text-ink-300" />
      <h1 className="font-display text-3xl font-semibold text-ink-900">Table not found</h1>
      <p className="mt-2 max-w-sm text-sm text-ink-500">
        This page must have stepped out. Let's get you back to something delicious.
      </p>
      <Button as={Link} to="/" variant="accent" className="mt-6">
        Back to home
      </Button>
    </div>
  );
}
