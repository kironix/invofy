import { Link } from "@/i18n/routing";

export default function GlobalNotFound() {
  return (
    <div>
      <h1>404 - Page Not Found</h1>
      <p>
        <Link href="/">Go to Home</Link>
      </p>
    </div>
  );
}
