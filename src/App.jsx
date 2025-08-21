import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router'
import './App.css'
import About from './components/About'
import Home from './components/Home'
import RootLayouts from './components/layouts/RootLayouts'
const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route element={<RootLayouts />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Route>
    </>
  )
);

function App() {
  


  return (
    <>
    <RouterProvider router={router}/>
    </>
  )
}

export default App
