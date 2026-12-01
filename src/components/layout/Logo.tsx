import { Link } from "@tanstack/react-router";

export function Logo() {
  return (
    <Link to="/" className="font-display text-2xl font-bold tracking-tighter">
      chcode<span className="text-lime">.</span>
    </Link>
  );
}
