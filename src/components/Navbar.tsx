import { Link } from 'react-router-dom';

export function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-danger mb-4 shadow">
      <div className="container">
        <Link className="navbar-brand fw-bold fs-3" to="/">
          <i className="bi bi-film"></i> CINEWEB
        </Link>
        
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center">
            {/* Requisito 4.1: Módulo de Filmes */}
            <li className="nav-item">
              <Link className="nav-link text-white fw-semibold mx-2" to="/filmes">FILMES</Link>
            </li>
            
            {/* Requisito 4.2: Módulo de Salas */}
            <li className="nav-item">
              <Link className="nav-link text-white fw-semibold mx-2" to="/salas">SALAS</Link>
            </li>
            
            {/* Requisito 4.3: Módulo de Sessões */}
            {/* A venda de ingressos (Requisito 7) acontece DENTRO desta listagem */}
            <li className="nav-item">
              <Link className="nav-link text-white fw-semibold mx-2" to="/sessoes">SESSÕES</Link>
            </li>

            {/* Mantive Lanches pois você tem o código, embora não esteja explícito no menu da seção 4, faz parte do diagrama de classes (LancheCombo) */}
            <li className="nav-item">
              <Link className="nav-link text-white fw-semibold mx-2" to="/lanches">LANCHES</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}