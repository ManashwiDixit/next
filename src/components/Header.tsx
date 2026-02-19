"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {

  const pathname = usePathname();

  const activeStyle = (path: string) => ({
    marginRight: "20px",
    textDecoration: "none",
    color: pathname.startsWith(path) && path !== "/"
      ? "red"
      : pathname === path
      ? "red"
      : "black",
    fontWeight: pathname.startsWith(path) && path !== "/"
      ? "bold"
      : pathname === path
      ? "bold"
      : "normal",
  });

  return (
    <header
      style={{
        padding: "15px",
        borderBottom: "2px solid black",
        marginBottom: "20px",
      }}
    >
      <Link href="/" style={activeStyle("/")}>Home</Link>
      <Link href="/users" style={activeStyle("/users")}>Users</Link>
      <Link href="/todos" style={activeStyle("/todos")}>Todos</Link>
    </header>
  );
}
