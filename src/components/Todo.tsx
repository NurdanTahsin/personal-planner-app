import { FaRegEdit } from "react-icons/fa";
import { FaCheck } from "react-icons/fa6";
import { MdOutlineCancel } from "react-icons/md";
import { FaRegTrashCan } from "react-icons/fa6";
import { type TodoType } from '../types/Types'
import { useDispatch } from 'react-redux';
import { removeTodoById, toggleTodoCompletedById, updateTodoById } from '../redux/todoSlice';
import { useState } from "react";

interface TodoProps {
    todoProps: TodoType
}
function Todo({ todoProps }: TodoProps) {
    const { id, content } = todoProps;

    const dispatch = useDispatch();

    const [editable, setEditable] = useState<boolean>(false);

    const [newTodo, setNewTodo] = useState<string>(content);

    const handleRemoveTodo = () => {
        dispatch(removeTodoById(id));
    }

    const handleToggleCompleted = () => {
        dispatch(toggleTodoCompletedById(id));
    }

    const handleCancelUpdate = () => {
        setNewTodo(content);
        setEditable(false);
    }

    const handleUpdateTodo = () => {
        const payload: TodoType = {
            id: id,
            content: newTodo,
            completed: todoProps.completed
        }
        dispatch(updateTodoById(payload));
        setEditable(false);
    }

    return (
        <div className={`todo-item ${todoProps.completed ? 'todo-item-completed' : ''}`}>
            {editable ? <input type="text" className="input-edit" value={newTodo}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewTodo(e.target.value)} /> : <p className={`todo-content ${todoProps.completed ? 'todo-content-completed' : ''}`}>{content}</p>}
            <div className='todo-actions'>
                {editable ? (
                    <>
                        <FaCheck className='icons icon-check' onClick={handleUpdateTodo} />
                        <MdOutlineCancel className='icons icon-cancel' onClick={handleCancelUpdate} />
                    </>
                ) : (
                    <>
                        <FaCheck className={`icons ${todoProps.completed ? 'icon-check-active' : 'icon-check'}`} onClick={handleToggleCompleted} />
                        <FaRegTrashCan className='icons icon-delete' onClick={handleRemoveTodo} />
                        <FaRegEdit className='icons icon-edit' onClick={() => setEditable(true)} />
                    </>
                )}

            </div>
        </div>

    )
}

export default Todo