import { redirect } from "next/navigation";

export default function HomePage() {
  // The public landing page design is intentionally deferred.
  redirect("/welcome");
}
