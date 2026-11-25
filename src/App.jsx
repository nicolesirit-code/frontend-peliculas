import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ListaGeneros from './pages/Generos/ListaGeneros';
import ListaDirectores from './pages/Directores/ListaDirectores';
import ListaTipos from './pages/Tipos/ListaTipos';
import ListaProductoras from './pages/Productoras/ListaProductoras';
import ListaMedia from './pages/Media/ListaMedia';

function Home() {
  return (
    <div className="container mt-5 text-center">
      <h1>Bienvenido al Administrador</h1>
      <p>Selecciona un módulo arriba.</p>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/generos" element={<ListaGeneros />} />
        <Route path="/directores" element={<ListaDirectores />} /> {/* <-- Aquí estaba el error de tipeo */}
        <Route path="/tipos" element={<ListaTipos />} />
        <Route path="/productoras" element={<ListaProductoras />} />
        <Route path="/media" element={<ListaMedia />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App; 