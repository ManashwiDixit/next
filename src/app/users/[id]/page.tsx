export const dynamic = "force-dynamic";

type User = {
  id: number
  name: string
  email: string
  phone: string
  website: string
  username: string
}

type Todo = {
  userId: number
  id: number
  title: string
  completed: boolean
}

// ----------- USER FETCH -----------
async function getUser(id: string): Promise<User> {
  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch user");
  }

  return res.json();
}

// ----------- TODOS FETCH -----------
async function getUserTodos(id: string): Promise<Todo[]> {
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/todos?userId=${id}`,
    { cache: "no-store" }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch todos");
  }

  return res.json();
}

// ----------- PAGE -----------
export default async function UserDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {

  const { id } = await params;

  const user = await getUser(id);
  const todos = await getUserTodos(id);

  return (
    <div style={{ padding: "20px" }}>
      <h1>User Details</h1>

      <h2>{user.name}</h2>
      <p><b>Username:</b> {user.username}</p>
      <p><b>Email:</b> {user.email}</p>
      <p><b>Phone:</b> {user.phone}</p>
      <p><b>Website:</b> {user.website}</p>

      <h2 style={{ marginTop: "30px" }}>User Todos</h2>

      {todos.map((todo) => (
        <div
          key={todo.id}
          style={{
            border: "1px solid gray",
            margin: "8px 0",
            padding: "8px",
            backgroundColor: todo.completed ? "#d4edda" : "#f8d7da",
          }}
        >
          <p><b>{todo.title}</b></p>
          <p>Status: {todo.completed ? "Completed ✅" : "Pending ❌"}</p>
        </div>
      ))}
    </div>
  );
}
