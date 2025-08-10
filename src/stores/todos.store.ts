import { Todo } from "@/types/todo.types";
import axios from "axios";
import { create } from "zustand";

type Filter = "all" | "todo" | "completed"

type TodosState = {
    todos: Todo[]
    filter: Filter
    setFilter: (filter: Filter) => void
    fetchTodos: () => void
    addTodos: (id: string, task: string) => void
    toggleTodos: (id: string) => void
    editTodos: (id: string, task: string) => void
    deletTodos: (id: string) => void
    setTodos: (newTodos: Todo[]) => void
}


export const useTodoStore = create<TodosState>((set, get) => ({
    todos: [],
    filter: "all",
    setFilter: (filter) => set({ filter }),
    fetchTodos: async () => {
        const response = await axios.get("http://localhost:3001/tasks?_sort=order");
        set({ todos: response.data })
    },


    addTodos: async (id, task, done = false) => {
        const currentTodos = get().todos;
        const response = await axios.post("http://localhost:3001/tasks", {
            id,
            task,
            done,
            order: currentTodos.length
        });
        set((state) => ({
            todos: [...state.todos, response.data]
        }));
    },

    toggleTodos: async (id) => {
        const currentTodos = get().todos;
        const todoToUpdate = currentTodos.find((t) => t.id === id);

        if (!todoToUpdate) return;

        const updatedTodo = { ...todoToUpdate, done: !todoToUpdate.done };

        await axios.put(`http://localhost:3001/tasks/${id}`, updatedTodo);

        set({
            todos: currentTodos.map((todo) =>
                todo.id === id ? updatedTodo : todo
            ),
        });
    },
    editTodos: async (id, task) => {
        const currentTodos = get().todos;
        const todoToUpdate = currentTodos.find((t) => t.id === id);

        if (!todoToUpdate) return;

        const updatedTodo = { ...todoToUpdate, task: task };

        await axios.put(`http://localhost:3001/tasks/${id}`, updatedTodo);

        set({
            todos: currentTodos.map((todo) =>
                todo.id === id ? updatedTodo : todo
            ),
        });
    },
    deletTodos: async (id) => {
        await axios.delete(`http://localhost:3001/tasks/${id}`)
        set((state) => ({
            todos: state.todos.filter(todo => todo.id !== id)
        }))
    },
    setTodos: async (newTodos) => {
        set({ todos: newTodos });

        await Promise.all(
            newTodos.map(todo =>
                axios.put(`http://localhost:3001/tasks/${todo.id}`, todo)
            )
        );
    }


}))