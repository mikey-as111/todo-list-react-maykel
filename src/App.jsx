import { useState, useEffect } from "react";

function Header({ remaining, total }) {
  return (
    <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6 rounded-2xl shadow-lg mb-6">
      <h1 className="text-3xl font-bold">
        📋 Todo List Mahasiswa
      </h1>

      <div className="mt-3 flex flex-wrap gap-4 text-sm">
        <p>Total Todo: {total}</p>
        <p>Belum Selesai: {remaining}</p>
      </div>
    </div>
  );
}

function TodoItem({
  todo,
  deleteTodo,
  toggleComplete,
  editTodo,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const saveEdit = () => {
    if (!editText.trim()) return;

    editTodo(todo.id, editText);
    setIsEditing(false);
  };

  return (
    <div className="bg-white p-4 rounded-xl shadow-md border border-gray-200 hover:shadow-lg transition">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div className="flex items-center gap-3 flex-1">
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => toggleComplete(todo.id)}
            className="w-5 h-5 cursor-pointer"
          />

          {isEditing ? (
            <input
              type="text"
              value={editText}
              onChange={(e) =>
                setEditText(e.target.value)
              }
              className="border border-gray-300 rounded-lg p-2 flex-1"
            />
          ) : (
            <span
              className={`text-lg ${
                todo.completed
                  ? "line-through text-gray-400"
                  : "text-gray-800"
              }`}
            >
              {todo.text}
            </span>
          )}
        </div>

        <div className="flex gap-2">
          {isEditing ? (
            <button
              onClick={saveEdit}
              className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition"
            >
              Simpan
            </button>
          ) : (
            <button
              onClick={() => setIsEditing(true)}
              className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg transition"
            >
              Edit
            </button>
          )}

          <button
            onClick={() => deleteTodo(todo.id)}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
          >
            Hapus
          </button>
        </div>
      </div>
    </div>
  );
}

function TodoList({
  todos,
  deleteTodo,
  toggleComplete,
  editTodo,
}) {
  return (
    <div className="space-y-3">
      {todos.length === 0 ? (
        <div className="bg-white p-6 rounded-xl shadow-md text-center text-gray-500">
          🎉 Belum ada todo. Tambahkan tugas pertamamu!
        </div>
      ) : (
        todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            deleteTodo={deleteTodo}
            toggleComplete={toggleComplete}
            editTodo={editTodo}
          />
        ))
      )}
    </div>
  );
}

export default function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  const addTodo = () => {
    if (!input.trim()) return;

    const newTodo = {
      id: Date.now(),
      text: input,
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setInput("");
  };

  const deleteTodo = (id) => {
    setTodos(
      todos.filter((todo) => todo.id !== id)
    );
  };

  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              completed: !todo.completed,
            }
          : todo
      )
    );
  };

  const editTodo = (id, newText) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, text: newText }
          : todo
      )
    );
  };

  const remaining = todos.filter(
    (todo) => !todo.completed
  ).length;

  useEffect(() => {
    document.title = `Todo (${remaining})`;
  }, [remaining]);

  return (
    <div className="min-h-screen bg-slate-100 p-5">
      <div className="max-w-3xl mx-auto">
        <Header
          remaining={remaining}
          total={todos.length}
        />

        <div className="bg-white p-4 rounded-xl shadow-md mb-6">
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              placeholder="Masukkan todo..."
              value={input}
              onChange={(e) =>
                setInput(e.target.value)
              }
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  addTodo();
                }
              }}
              className="flex-1 border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <button
              onClick={addTodo}
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg transition"
            >
              Tambah
            </button>
          </div>
        </div>

        <TodoList
          todos={todos}
          deleteTodo={deleteTodo}
          toggleComplete={toggleComplete}
          editTodo={editTodo}
        />
      </div>
    </div>
  );
}