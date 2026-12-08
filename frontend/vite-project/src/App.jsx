import { useEffect, useState } from 'react'
import './style/App.css'
import NavBar from './Components/NavBar'
import {Routes,Route} from 'react-router-dom'
import AddTask from './Components/AddTask'
import Signup from './Components/Signup'

function TaskList() {
  const [tasks, setTasks] = useState([])
  const [state, setState] = useState({ loading: true, error: '' })
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    let active = true

    async function loadTasks() {
      setState({ loading: true, error: '' })

      try {
        const response = await fetch('http://localhost:8001/tasks')
        const data = await response.json()

        if (!response.ok || !data.success || !Array.isArray(data.result)) {
          throw new Error(data.message || `Request failed (${response.status})`)
        }

        if (active) {
          setTasks(data.result)
          setState({ loading: false, error: '' })
        }
      } catch (error) {
        if (active) {
          setState({ loading: false, error: error.message || 'Unable to load tasks.' })
        }
      }
    }

    loadTasks()
    return () => {
      active = false
    }
  }, [reloadKey])

  return (
    <main className="task-list-page">
      <div className="task-list-heading">
        <div>
          <p className="task-list-kicker">WORKSPACE / TASKS</p>
          <h1>Task List</h1>
        </div>
        {!state.loading && !state.error && <span className="task-count">{tasks.length} tasks</span>}
      </div>

      {state.loading && <p className="task-list-status">Loading tasks...</p>}
      {state.error && (
        <div className="task-list-status task-list-error" role="alert">
          <p>{state.error}</p>
          <button type="button" onClick={() => setReloadKey(key => key + 1)}>Try again</button>
        </div>
      )}
      {!state.loading && !state.error && tasks.length === 0 && (
        <p className="task-list-status">No tasks yet.</p>
      )}
      {!state.loading && !state.error && tasks.length > 0 && (
        <ul className="task-items">
          {tasks.map(task => (
            <li className="task-item" key={task._id}>
              <div>
                <h2>{task.title || task.book || 'Untitled task'}</h2>
                {(task.description || task.describe) && <p>{task.description || task.describe}</p>}
              </div>
              {typeof task.done === 'boolean' && (
                <span className={`task-state${task.done ? ' is-done' : ''}`}>
                  {task.done ? 'Done' : 'Open'}
                </span>
              )}
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}

function App() {

  return (
    <>
    <NavBar/>
    <Routes>
      <Route path="/" element={<TaskList/>}/>
      <Route path="/add" element={<AddTask/>}/>
      <Route path="/signup" element={<Signup/>}/>
      
    </Routes>
      {/* <h1>To Do App</h1> */}
    </>
  )
}

export default App
