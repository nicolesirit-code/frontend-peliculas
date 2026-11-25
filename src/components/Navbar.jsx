import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">Cuevana Admin</Link>
        <div className="collapse navbar-collapse">
          <ul className="navbar-nav me-auto">
            <li className="nav-item"><Link className="nav-link" to="/generos">Géneros</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/directores">Directores</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/productoras">Productoras</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/tipos">Tipos</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/media">Media (Películas/Series)</Link></li>
          </ul>
        </div>
      </div>
    </nav>
  );
}