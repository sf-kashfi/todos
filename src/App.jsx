import "./App.css";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import FilterButtons from "./components/FilterButtons";
import { Space } from "antd";

function App() {
  return (
    <Space direction="vertical">
      <FilterButtons />
      <TodoForm />
      <TodoList />
    </Space>
  );
}

export default App;
