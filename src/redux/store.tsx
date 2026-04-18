import { configureStore } from '@reduxjs/toolkit'
import todoReducer from './todoSlice'
import type { TodoInitialState } from '../types/Types'

const STORAGE_KEY = 'todo-app-state'

const loadState = (): TodoInitialState | undefined => {
    if (typeof window === 'undefined') {
        return undefined
    }

    const serializedState = window.localStorage.getItem(STORAGE_KEY)

    if (!serializedState) {
        return undefined
    }

    try {
        return JSON.parse(serializedState) as TodoInitialState
    } catch {
        return undefined
    }
}

const saveState = (state: TodoInitialState) => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

export const store = configureStore({
    reducer: {
        todo: todoReducer,
    },
    preloadedState: {
        todo: loadState() ?? { todos: [] },
    },
})

store.subscribe(() => {
    saveState(store.getState().todo)
})


export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch