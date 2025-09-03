import React from 'react'
import type { Todo } from '../model'
import SingleTodo from './SingleTodo';
import { Droppable } from '@hello-pangea/dnd';

interface Props {
    todos: Todo[];
    setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
    completedTodos: Todo[],
    setCompletedTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
}

const TodoList: React.FC<Props> = ({ todos, setTodos, completedTodos, setCompletedTodos }: Props) => {
    return (
        <div className='container mt-4 flex gap-5 w-full justify-center'>
            <Droppable droppableId='Active__Todos'>
                {
                    (provided) => (
                        <div className="active__tasks text-center space-y-2 w-[35%] border border-zinc-500 py-6 px-8 rounded-xl shadow-[4px_4px_0px_rgba(255,255,255,0.8)]" ref={provided.innerRef} {...provided.droppableProps}>
                            <span className="text-3xl text-blue-400">Active Tasks</span>
                            <div className="flex flex-col gap-3">
                                {
                                    todos.length !== 0
                                        ? (
                                            todos.map((todo,idx) => {
                                                return <SingleTodo index={idx} todo={todo} todos={todos} setTodos={setTodos} key={todo.id} />
                                            })
                                        ) : (
                                            <h1 className="text-2xl text-center">No active todos</h1>
                                        )
                                }
                            </div>
                            {provided.placeholder}
                        </div>
                    )
                }
            </Droppable>
            <Droppable droppableId='Completed__Todos'>
                {
                    (provided) => (
                        <div className="completed__tasks text-center space-y-2 w-[35%] border border-zinc-500 py-6 px-8 rounded-xl shadow-[4px_4px_0px_rgba(255,255,255,0.8)] max-h-fit"  ref={provided.innerRef} {...provided.droppableProps}>
                            {/* <span className="text-3xl text-emerald-400">Completed Tasks</span> */}
                            <span className="text-3xl text-emerald-400">Most Priority Tasks</span>
                            <div className="flex flex-col gap-3">
                                {
                                    completedTodos.length !== 0
                                        ? (
                                            completedTodos.map((todo,idx) => {
                                                return <SingleTodo index={idx} todo={todo} todos={completedTodos} setTodos={setCompletedTodos} key={todo.id} />
                                            })
                                        ) : (
                                            <h1 className="text-2xl text-center">No completed todos yet</h1>
                                        )
                                }
                            </div>
                            {provided.placeholder}
                        </div>
                    )
                }
            </Droppable>
        </div>
    )
}

export default TodoList
