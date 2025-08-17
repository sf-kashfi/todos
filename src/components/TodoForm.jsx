import { Button, Form, Input } from "antd";
import { useMutation, useQueryClient } from "@tanstack/react-query";

const TodoForm = () => {
  const queryClient = useQueryClient();

  const addTodo = async (todoText) => {
    const res = await fetch("https://dummyjson.com/todos/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        todo: todoText,
        completed: false,
        userId: 12,
      }),
    });
    if (!res.ok) {
      throw new Error("Failed to add todo");
    }
    return res.json();
  };

  const mutation = useMutation({
    mutationFn: addTodo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
    onError: () => {
      message.error("Failed to add todo!");
    },
  });

  const onFinish = (values) => {
    mutation.mutate(values.todo);
  };
  const onFinishFailed = (errorInfo) => {
    console.log("Failed:", errorInfo);
  };

  return (
    <>
      <Form
        name="todos_form_controls"
        layout="inline"
        onFinish={onFinish}
        onFinishFailed={onFinishFailed}
      >
        <Form.Item
          label="Add Taks"
          name="todo"
          rules={[{ required: true, message: "Enter a Task!" }]}
        >
          <Input placeholder="Add a Task here ..." />
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit">
            Add
          </Button>
        </Form.Item>
      </Form>
    </>
  );
};

export default TodoForm;
