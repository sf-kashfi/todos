import { useSelector } from "react-redux";
import { List } from "antd";
import TodoItem from "./TodoItem";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const TodoList = () => {
  const queryClient = useQueryClient();

  const filter = useSelector((state) => state.todos.filter);

  const fetchTodos = async () => {
    const res = await fetch("https://dummyjson.com/todos");
    if (!res.ok) {
      throw new Error("Failed to fetch todos");
    }
    return res.json();
  };

  const deleteTodo = async (id) => {
    const res = await fetch(`https://dummyjson.com/todos/${id}`, {
      method: "DELETE",
    });
    if (!res.ok) throw new Error("Failed to delete todo");
    return res.json();
  };

  const editTodo = async ({ id, newText }) => {
    const res = await fetch(`https://dummyjson.com/todos/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ todo: newText }),
    });
    if (!res.ok) throw new Error("Failed to edit todo");
    return res.json();
  };

  const toggleStatus = async ({ id, currentStatus }) => {
    const res = await fetch(`https://dummyjson.com/todos/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: !currentStatus }),
    });
    if (!res.ok) throw new Error("Failed to toggle status");
    return res.json();
  };

  const { data, isLoading, isError } = useQuery({
    queryKey: ["todos"],
    queryFn: fetchTodos,
  });

  const deleteMutation = useMutation({
    mutationFn: deleteTodo,
    onSuccess: () => queryClient.invalidateQueries(["todos"]),
    onError: () => message.error("Failed to delete todo"),
  });

  const editMutation = useMutation({
    mutationFn: editTodo,
    onSuccess: () => queryClient.invalidateQueries(["todos"]),
    onError: () => message.error("Failed to edit todo"),
  });

  const toggleMutation = useMutation({
    mutationFn: toggleStatus,
    onSuccess: () => queryClient.invalidateQueries(["todos"]),
    onError: () => message.error("Failed to toggle status"),
  });

  const filteredTodos = data?.todos?.filter((todo) => {
    if (filter === "done") return todo.completed;
    if (filter === "ongoing") return !todo.completed;
    return true;
  });

  const doneTodos = data?.todos?.filter((todo) => todo.completed).length;

  return (
    <>
      <List
        dataSource={filteredTodos}
        renderItem={(item) => (
          <TodoItem
            key={item.id}
            text={item.todo}
            status={item.completed}
            onRemoveTodo={() => deleteMutation.mutate(item.id)}
            onEditTodo={(newText) =>
              editMutation.mutate({ id: item.id, newText })
            }
            onChangeStatus={() =>
              toggleMutation.mutate({
                id: item.id,
                currentStatus: item.completed,
              })
            }
          />
        )}
      />
      <p className="read-the-docs">The number of done tasks is {doneTodos}</p>
    </>
  );
};

export default TodoList;
