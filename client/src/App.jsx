import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { PublicRouter } from './router/PublicRouter'
import { Index } from './pages/Index'
import { Task } from './pages/Task'
import { TaskNew } from './components/TaskNew'
import { TaskEdit } from './components/TaskEdit'
import { Dashboard } from './pages/Dashboard'
import { TaskSearch } from './components/TaskSearch'

export const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Index />} />

        <Route element={<PublicRouter />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/task" element={<Task />} />
          <Route path="/task-new" element={<TaskNew />} />
          <Route path="/task-edit/:id" element={<TaskEdit />} />
          <Route path="/search" element={<TaskSearch />} />
        </Route>

      </Routes>
    </Router>
  )
}
