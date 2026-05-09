import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import { Container } from 'react-bootstrap'
import Izbornik from './components/Izbornik'
import { Route, Routes } from 'react-router-dom'
import { RouteNames } from './constants'
import TerenskeJedinicePregled from './pages/terenskeJedinice/TerenskeJedinicePregled'
import TerenskeJediniceNova from './pages/terenskeJedinice/TerenskeJediniceNova'
import TerenskeJedinicePromjena from './pages/terenskeJedinice/TerenskeJedinicePromjena'
import Home from './pages/Home'

function App() {

  return (
    <Container>
      <Izbornik />
      <Routes>
        <Route path={RouteNames.HOME} element={<Home />} />
        <Route path={RouteNames.TERENSKE_JEDINICE} element={<TerenskeJedinicePregled />} />
        <Route path={RouteNames.TERENSKE_JEDINICE_NOVA} element={<TerenskeJediniceNova />} />
        <Route path={RouteNames.TERENSKE_JEDINICE_PROMJENA} element={<TerenskeJedinicePromjena />} />
      </Routes>
      <hr />
      &copy; HEP | <a href="https://github.com/Kika1705/HEP-ODS_finalno" target="_blank" rel="noreferrer">Buhin Kristijan</a>
    </Container>
  )
}

export default App
