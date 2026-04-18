import { useDispatch } from "react-redux"
import { useState } from "react"
import type { TodoType } from "../types/Types";
import { createTodo } from "../redux/todoSlice";

function TodoCreate() {
    const dispatch = useDispatch();

    const [newTodo, setNewTodo] = useState<string>("");

    const handleCreateTodo = () => {
        if (newTodo.trim().length == 0) {
            alert("Lütfen bir todo giriniz.")
            return;
        }

        const payload: TodoType = {
            id: Math.floor(Math.random() * 1000),
            content: newTodo,
            completed: false
        }
        dispatch(createTodo(payload));
        setNewTodo("");
    }

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            handleCreateTodo();
        }
    }

    return (
        <div className='todo-create'>
            <div className='todo-create-row'>
                <input
                    id='todo-input'
                    value={newTodo}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewTodo(e.target.value)}
                    onKeyDown={handleKeyDown}
                    className='todo-input' placeholder="Bugün ne yapacaksın?" type="text" />
                <button onClick={handleCreateTodo} className='todo-create-button'>Ekle</button>
            </div>
        </div>
    )
}

export default TodoCreate