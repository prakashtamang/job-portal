import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router";

export default function NotFoundPage() {
  const navigate = useNavigate();
  return (
    <div className="page-container py-28 text-center">
      <p className="text-7xl font-black text-[#F83002]">404</p>
      <h1 className="mt-4 text-2xl font-extrabold">Page not found</h1>
      <p className="mt-2 text-sm text-slate-500">
        Sorry, we couldn't find the page you're looking for.
      </p>
      <Button onClick={() => navigate("/")} className="mt-3">
        Button
      </Button>
    </div>
  );
}
