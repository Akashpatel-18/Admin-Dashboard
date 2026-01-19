import { Routes, Route } from "react-router-dom"
import Register from "./pages/Register"
import Dashboard from "./pages/Dashboard"

function App() {

  return (
    <>
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<Dashboard />} />
      </Routes>
    </>
  )
}

export default App
