import Link from "next/link";

export const dynamic = "force-dynamic";
export const revalidate = 0;


type User = {
  id: number
  name: string
  email: string
  phone: string
  website: string
};

async function getUsers(): Promise<User[]> {
  const res = await fetch("https://jsonplaceholder.typicode.com/users", {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch users");
  }

  return res.json();
}

export default async function UsersPage() {
  const users = await getUsers();

  return (
    <div style={{ padding: "20px" }}>
      <h1>Users List</h1>

      {users.map((user) => (
        <Link key={user.id} href={`/users/${user.id}`}>
          <div
            style={{
              border: "1px solid black",
              margin: "10px 0",
              padding: "10px",
              cursor: "pointer",
            }}
          >
            <h2>{user.name}</h2>
            <p>Email: {user.email}</p>
            <p>Phone: {user.phone}</p>
            <p>Website: {user.website}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
