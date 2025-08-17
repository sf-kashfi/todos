import React from "react";
import { Button, Space } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { setFilter } from "../store/todos-slice";

const FilterButtons = () => {
  const dispatch = useDispatch();
  const filter = useSelector((state) => state.todos.filter);

  const handleFilterChange = (filter) => {
    dispatch(setFilter(filter));
  };

  return (
    <Space>
      <Button
        onClick={() => handleFilterChange("all")}
        type={filter === "all" ? "primary" : "default"}
      >
        all
      </Button>
      <Button
        onClick={() => handleFilterChange("done")}
        type={filter === "done" ? "primary" : "default"}
      >
        done
      </Button>
      <Button
        onClick={() => handleFilterChange("ongoing")}
        type={filter === "ongoing" ? "primary" : "default"}
      >
        ongoing
      </Button>
    </Space>
  );
};

export default FilterButtons;
