import {BrowserRouter, Routes, Route} from 'react-router-dom'
import { Index } from './pages/Index'
import { Task } from './pages/Task'

export const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/task" element={<Task />} />
      </Routes>
    </BrowserRouter>
  )
}
