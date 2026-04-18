import TodoCreate from './components/TodoCreate'
import './App.css'
import TodoList from './components/TodoList'

function App() {

  return (
    <main className='app-shell'>
      <section className='todo-card'>
        <header className='todo-header'>
          <p className='todo-kicker'>Personal Planner</p>
          <h1>Yapılacaklar Listesi</h1>
        </header>
        <TodoCreate />
        <TodoList />
      </section>
    </main>
  )
}

export default App
