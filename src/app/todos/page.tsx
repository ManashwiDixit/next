import Link from "next/link";

export const dynamic = "force-dynamic";

type Todo = {
  userId: number
  id: number
  title: string
  completed: boolean
};

async function getTodos(): Promise<Todo[]> {
  const res = await fetch("https://jsonplaceholder.typicode.com/todos", {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch todos");
  }

  return res.json();
}

export default async function TodosPage() {
  const todos = await getTodos();

  return (
    <div style={{ padding: "20px" }}>
      <h1>Todos List</h1>

      {todos.slice(0, 20).map((todo) => (
        <Link key={todo.id} href={`/todos/${todo.id}`}>
          <div
            style={{
              border: "1px solid black",
              margin: "8px 0",
              padding: "10px",
              cursor: "pointer",
              backgroundColor: todo.completed ? "#d4edda" : "#f8d7da",
            }}
          >
            <p><b>{todo.title}</b></p>
            <p>{todo.completed ? "Completed ✅" : "Pending ❌"}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
