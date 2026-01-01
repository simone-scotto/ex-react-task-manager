import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom"
import TaskList from "./pages/TaskList"
import AddTask from "./pages/AddTask"
import TaskDetails from "./pages/TaskDetails"
import { GlobalProvider } from "./context/GlobalContext"

function App() {

  return (

    //Rendere disponibile il GlobalContext.Provider in App.jsx, avvolgendo l'intera applicazione
    <GlobalProvider>


      <BrowserRouter>
        <nav className="navbar">
          <NavLink to="/">Lista Tasks</NavLink>
          <NavLink to="/add">Aggiungi Task</NavLink>
        </nav>

        <Routes>
          <Route path="/" element={<TaskList />} />
          <Route path="/add" element={<AddTask />} />
          <Route path="/task/:id" element={<TaskDetails />} />
        </Routes>
      </BrowserRouter>

    </GlobalProvider>

  )
}

export default App
