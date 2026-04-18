import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { TodoInitialState, TodoType } from '../types/Types'

const initialState: TodoInitialState = {
    todos: []
}

export const todoSlice = createSlice({
    name: 'todo',
    initialState,
    reducers: {
        createTodo: (state: TodoInitialState, action: PayloadAction<TodoType>) => {
            state.todos = [...state.todos, action.payload];
        },
        toggleTodoCompletedById: (state: TodoInitialState, action: PayloadAction<number>) => {
            state.todos = state.todos.map((todo: TodoType) =>
                todo.id === action.payload ? { ...todo, completed: !todo.completed } : todo
            )
        },
        removeTodoById: (state: TodoInitialState, action: PayloadAction<number>) => {
            state.todos = [...state.todos.filter((todo: TodoType) => todo.id !== action.payload)]
        },
        updateTodoById: (state: TodoInitialState, action: PayloadAction<TodoType>) => {
            state.todos = state.todos.map((todo: TodoType) =>
                todo.id === action.payload.id ? action.payload : todo
            )
        }
    }
})

export const { createTodo, toggleTodoCompletedById, removeTodoById, updateTodoById } = todoSlice.actions
export default todoSlice.reducer