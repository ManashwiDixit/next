export const dynamic = "force-dynamic";

type Todo = {
  userId: number
  id: number
  title: string
  completed: boolean
};

async function getTodo(id: string): Promise<Todo> {
  const res = await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Todo not found");
  }

  return res.json();
}

export default async function TodoDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {

  const { id } = await params;
  const todo = await getTodo(id);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Todo Details</h1>

      <h2>{todo.title}</h2>
      <p><b>Todo ID:</b> {todo.id}</p>
      <p><b>User ID:</b> {todo.userId}</p>
      <p><b>Status:</b> {todo.completed ? "Completed ✅" : "Pending ❌"}</p>
    </div>
  );
}
