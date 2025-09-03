// import { useState, type JSX } from "react";
import { useState } from "react";
import InputField from "./components/InputField"
import type { Todo } from "./model";
import TodoList from "./components/TodoList";
import { DragDropContext, type DropResult } from "@hello-pangea/dnd";

const App: React.FC = () => {
  // }
  // function App():JSX.Element {

  const [todo, setTodo] = useState<string>("");
  const [todos, setTodos] = useState<Todo[]>([]);
  const [completedTodos, setCompletedTodos] = useState<Todo[]>([]);

  const handleAddTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (todo) {
      setTodos((prev: Todo[]) => [...prev, { id: Date.now(), task: todo, isDone: false }]);
      setTodo("");
    }
  }

  const onDragEnd = (result: DropResult) => {
    const { source, destination } = result;
    if (!destination) return;

    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }

    let movedTodo: Todo;
    const active = [...todos];
    const completed = [...completedTodos];

    // Remove from source
    if (source.droppableId === "Active__Todos") {
      movedTodo = active[source.index];
      active.splice(source.index, 1);
    } else {
      movedTodo = completed[source.index];
      completed.splice(source.index, 1);
    }

    // Add to destination
    if (destination.droppableId === "Active__Todos") {
      active.splice(destination.index, 0, movedTodo);
    } else {
      completed.splice(destination.index, 0, movedTodo);
    }

    setTodos(active);
    setCompletedTodos(completed);
  };

  return (
    <>
      <DragDropContext onDragEnd={onDragEnd}>
        <div className="flex flex-col w-full min-h-screen justify-start items-center text-zinc-300 bg-[#111] font-mono">
          <div className="w-full text-center border-b border-b-zinc-500 shadow-[4px_4px_0px_rgba(255,255,255,0.8)]">
            <h1 className="text-3xl font-semibold mt-3 mb-2">Taskify</h1>
          </div>
          <div className="todos w-full flex items-center flex-col">
            <InputField todo={todo} setTodo={setTodo} handleAddTodo={handleAddTodo} />
            <TodoList todos={todos} setTodos={setTodos} completedTodos={completedTodos} setCompletedTodos={setCompletedTodos} />
          </div>
        </div>
      </DragDropContext>
    </>
  )
}

export default App
