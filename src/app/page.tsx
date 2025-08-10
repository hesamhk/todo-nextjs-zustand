"use client";
import { useTodoStore } from "@/stores/todos.store";
import { Button } from "./_components/button/button";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { generateID } from "@/utils/id";
import { TaksList } from "./_components/tasks/taskList";
import { useNotificationStore } from "@/stores/notification.store";
import { Todo } from "@/types/todo.types";

type Inputs = {
  task: string;
  editTask: string;
};

export default function Home() {
  const {
    todos,
    toggleTodos,
    deletTodos,
    fetchTodos,
    addTodos,
    editTodos,
    filter,
    setFilter,
    setTodos,
  } = useTodoStore();
  const [edit, setEdit] = useState<boolean>(false);
  const [indexTodo, setIndexTodo] = useState<number>();
  const [value, setValue] = useState<string>();
  const [idTask, setIdTask] = useState<string>();
  const showNotification = useNotificationStore(
    (state) => state.showNotification
  );
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<Inputs>();

  const filteredTask = todos.filter((todo) => {
    if (filter === "todo") return !todo.done;
    if (filter === "completed") return todo.done;
    return true;
  });

  useEffect(() => {
    if (errors.task?.message) {
      showNotification({
        message: errors.task.message,
        type: "error",
      });
    }
  }, [errors.task?.message]);

  useEffect(() => {
    fetchTodos();
  }, []);

  const clickHandler = (id: string, index: number) => {
    setEdit(true);
    setIndexTodo(index);
    setValue(todos[index].task);
    setIdTask(id);
  };

  const onSubmit = (data: Inputs) => {
    if (edit) {
      editTodos(idTask!, data.editTask);
      setEdit(false);
      setIdTask(undefined);
      setValue("");
    } else {
      const id = generateID();
      addTodos(id, data.task);
    }
    reset();
  };


  const handleReorder = async (newFilteredOrder: Todo[]) => {
    const currentTodos = [...todos];

 
    const filteredIds = newFilteredOrder.map((t) => t.id);

    let filteredIndex = 0;

    const mergedTodos = currentTodos.map((todo) => {
      if (filteredIds.includes(todo.id)) {
        return newFilteredOrder[filteredIndex++];
      }
      return todo;
    });

    const finalTodos = mergedTodos.map((todo, index) => ({
      ...todo,
      order: index,
    }));

    await setTodos(finalTodos);
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="container flex flex-col gap-5 bg-slate-300 dark:bg-dark-base-100 mx-auto my-20 py-5 items-center rounded-2xl">
          <h1 className="text-6xl">To Do List</h1>
          <div className="flex flex-row items-center px-20 w-full mt-7">
            <div className="w-[50%]">
              <Button className="text-3xl" shape="full" type="submit">
                Add To Do
              </Button>
            </div>
            <div className="flex flex-row justify-end items-center gap-10 w-full">
              <Button
                shape="wide"
                variant="emerald"
                onClick={() => setFilter("all")}
              >
                All
              </Button>
              <Button onClick={() => setFilter("todo")}>To Do</Button>
              <Button onClick={() => setFilter("completed")}>Completed</Button>
            </div>
          </div>
          {!edit && (
            <>
              <input
                type="text"
                placeholder="Enter To Do ..."
                className="bg-gray py-4 px-8 my-4 w-2xl text-gray-content rounded-2xl placeholder:text-gray-content"
                {...register("task", {
                  required: !edit ? "task is required" : false,
                  pattern: {
                    value: /^(?!\s*$).{3,100}$/,
                    message:
                      "Only valid characters (letters, numbers, punctuation)",
                  },
                  minLength: 3,
                })}
              />

              {errors.task && errors.task.type === "required" && (
                <p className="bg-error text-error-content p-4 rounded-lg w-2xl text-center">
                  {errors.task?.message}
                </p>
              )}
              {errors.task && errors.task.type === "minLength" && (
                <p className="bg-error text-error-content p-4 rounded-lg w-2xl text-center">
                  Todo must be more than 3 letters.
                </p>
              )}
              {errors.task && errors.task.type === "pattern" && (
                <p className="bg-error text-error-content p-4 rounded-lg w-2xl text-center">
                  {errors.task?.message}
                </p>
              )}
            </>
          )}
          {edit && (
            <>
              <input
                type="text"
                placeholder="Edit To Do ..."
                value={value}
                className="bg-gray py-4 px-8 my-4 w-2xl text-gray-content rounded-2xl placeholder:text-gray-content"
                {...register("editTask", {
                  required: edit ? "Edit task is required" : false,
                  pattern: {
                    value: /^(?!\s*$).{3,100}$/,
                    message:
                      "Only valid characters (letters, numbers, punctuation)",
                  },
                  minLength: 3,
                  onChange: (e) => setValue(e.target.value),
                })}
              />
              {errors.editTask && errors.editTask.type === "required" && (
                <p className="bg-error text-error-content p-4 rounded-lg w-2xl text-center">
                  {errors.editTask?.message}
                </p>
              )}
              {errors.editTask && errors.editTask.type === "minLength" && (
                <p className="bg-error text-error-content p-4 rounded-lg w-2xl text-center">
                  Todo must be more than 3 letters.
                </p>
              )}
              {errors.editTask && errors.editTask.type === "pattern" && (
                <p className="bg-error text-error-content p-4 rounded-lg w-2xl text-center">
                  {errors.editTask?.message}
                </p>
              )}
            </>
          )}
          <TaksList
            tasks={todos}
            onEdit={clickHandler}
            onDelete={deletTodos}
            onToggle={toggleTodos}
            filteredTask={filteredTask}
            onReorder={handleReorder}
          />
        </div>
      </form>
    </>
  );
}
