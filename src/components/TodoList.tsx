import Todo from './Todo'
import { useSelector } from 'react-redux'
import { type RootState } from '../redux/store'
import { type TodoType } from '../types/Types'
import { useMemo, useState } from 'react'

type FilterType = 'all' | 'active' | 'completed'

function TodoList() {
    const { todos } = useSelector((state: RootState) => state.todo)
    const [filter, setFilter] = useState<FilterType>('all')

    const filteredTodos = useMemo(() => {
        if (filter === 'active') {
            return todos.filter((todo: TodoType) => !todo.completed)
        }
        if (filter === 'completed') {
            return todos.filter((todo: TodoType) => todo.completed)
        }
        return todos
    }, [filter, todos])

    if (todos.length === 0) {
        return (
            <div className='todo-empty'>
                Henüz bir görev eklenmedi. Yukarıdaki alandan ilk görevini oluştur.
            </div>
        )
    }

    return (
        <div>
            <div className='todo-filters'>
                <button
                    className={`filter-btn ${filter === 'all' ? 'filter-btn-active' : ''}`}
                    onClick={() => setFilter('all')}
                >
                    Tümü
                </button>
                <button
                    className={`filter-btn ${filter === 'active' ? 'filter-btn-active' : ''}`}
                    onClick={() => setFilter('active')}
                >
                    Aktif
                </button>
                <button
                    className={`filter-btn ${filter === 'completed' ? 'filter-btn-active' : ''}`}
                    onClick={() => setFilter('completed')}
                >
                    Tamamlanan
                </button>
            </div>
            {filteredTodos.length === 0 ? (
                <div className='todo-empty todo-empty-filtered'>
                    <p className='todo-empty-title'>Bu filtrede görev yok.</p>
                    <p className='todo-empty-text'>Başka bir filtre seçebilir veya yeni bir görev ekleyebilirsin.</p>
                    <button className='todo-empty-button' onClick={() => setFilter('all')}>
                        Tümünü göster
                    </button>
                </div>
            ) : (
                <div className='todo-list-wrapper'>
                    {filteredTodos.map((todo: TodoType) => (
                        <Todo key={todo.id} todoProps={todo} />
                    ))}
                </div>
            )}
        </div>
    )
}

export default TodoList