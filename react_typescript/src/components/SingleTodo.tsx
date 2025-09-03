import React, { useEffect, useRef, useState } from 'react'
import type { Todo } from '../model'
import { MdOutlineDelete } from "react-icons/md";
import { MdOutlineEdit } from "react-icons/md";
import { MdDone } from "react-icons/md";
import { Draggable } from '@hello-pangea/dnd';

interface singleTodo {
    index: number,
    todo: Todo;
    todos: Todo[];
    setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
}

const SingleTodo: React.FC<singleTodo> = ({ index, todo, todos, setTodos }: singleTodo) => {

    const [edit, setEdit] = useState<boolean>(false);
    const [editTodo, setEditTodo] = useState<string>(todo.task);

    const handleTodoDone = (todoID: string | number) => {
        setTodos((prev) => {
            return prev.map((todo) => todo.id === todoID ? { ...todo, isDone: !todo.isDone } : todo)
        })
    }

    const handleTodoDelete = (todoID: string | number) => {
        setTodos((prev) => {
            return prev.filter((todo) => todo.id !== todoID);
        })
    }

    const handleEditTodo = (e: React.FormEvent, todo: Todo) => {
        e.preventDefault();

        setTodos((prev) => prev.map((t) => t.id === todo.id ? { ...t, task: editTodo } : t));

        setEdit(false);
    }

    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        inputRef.current?.focus();
    }, [edit]);

    return (
        <Draggable draggableId={todo.id.toString()} index={index}>
            {
                (provided) => (
                    <form className='max-w-4xl h-14 border border-zinc-500 py-4 px-6 rounded-xl flex justify-between items-center shadow-[4px_4px_0px_rgba(255,255,255,0.8)]' onSubmit={(e) => { handleEditTodo(e, todo); }}
                    ref={provided.innerRef}
                    {...provided.dragHandleProps}
                    {...provided.draggableProps}
                    >
                        {
                            edit
                                ? (
                                    <>
                                        <input ref={inputRef} type="text" name="todo" id="todo" className='bg-zinc-300 text-zinc-800 outline-0 rounded-md w-80 px-4 py-2' value={editTodo} onChange={(e) => { setEditTodo(e.target.value); }} />
                                    </>
                                ) : (

                                    todo.isDone
                                        ? (
                                            <s className="text-md truncate max-w-64" title={todo.task}>{todo.task}</s>
                                        ) : (
                                            <h1 className="text-md truncate max-w-64" title={todo.task}>{todo.task}</h1>
                                        )
                                )
                        }

                        <div className="icons flex items-center justify-center gap-2">
                            <button type='button' onClick={() => { setEdit((prev) => !prev); }} disabled={todo.isDone} className={`p-1 rounded-full border border-zinc-600 hover:border-zinc-300 transition-all ${todo.isDone ? "hover:border-zinc-600 text-zinc-600" : ""}`}><MdOutlineEdit className='size-5 cursor-pointer' /></button>
                            <button type='button' onClick={() => { handleTodoDelete(todo.id) }} className='p-1 rounded-full border border-zinc-600 hover:border-zinc-300 transition-all'><MdOutlineDelete className='size-5 cursor-pointer' /></button>
                            <button type='button' onClick={() => { handleTodoDone(todo.id) }} className='p-1 rounded-full border border-zinc-600 hover:border-zinc-300 transition-all'><MdDone className='size-5 cursor-pointer' /></button>
                        </div>
                    </form>
                )
            }
        </Draggable>
    )
}

export default SingleTodo;
