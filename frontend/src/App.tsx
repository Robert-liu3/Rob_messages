import AppRoutes from './components/routes/AppRoutes'
import './App.css'
import { BrowserRouter as Router } from 'react-router-dom'

function App() {
  return (
    <Router>
        <AppRoutes/>
    </Router>
  )
}

export default App
