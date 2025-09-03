import React, { useRef } from 'react'

interface Props {
    todo: string;
    setTodo: React.Dispatch<React.SetStateAction<string>>;
    handleAddTodo: (e: React.FormEvent) => void
}

const InputField: React.FC<Props> = ({ todo, setTodo, handleAddTodo }: Props) => {

    const inputRef = useRef<HTMLInputElement>(null);

    return (
        <div className='max-w-5xl pt-4'>
            <form className='flex gap-3 border border-zinc-500 py-4 px-6 rounded-xl shadow-[4px_4px_0px_rgba(255,255,255,0.8)]'
                onSubmit={(e) => {
                    handleAddTodo(e);
                    inputRef.current?.blur();
                }}>
                <input ref={inputRef} type="text" name="todo" id="todo" className='bg-zinc-300 text-zinc-800 outline-0 rounded-md w-80 px-4 py-2' value={todo} onChange={(e) => { setTodo(e.target.value); }} />
                <button type="submit" className='px-4 py-2 border rounded-xl transition-all hover:shadow-[4px_4px_0px_rgba(255,255,255,0.8)]'>Add Task</button>
            </form>
        </div>
    )
}

export default InputField
