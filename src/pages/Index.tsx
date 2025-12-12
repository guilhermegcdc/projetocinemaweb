import { Link } from 'react-router-dom';

const Index = () => {
  return (
    <div className="min-vh-100 d-flex flex-column bg-light">
      {/* Hero Section */}
      <section className="py-5 flex-grow-1 d-flex align-items-center">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div className="mb-4">
                {/* MUDANÇA: Badge vermelha */}
                <span className="badge bg-danger text-white px-3 py-2 mb-3">
                  <i className="bi bi-star-fill me-1"></i>
                  Sistema de Gerenciamento
                </span>
                <h1 className="display-3 fw-bold mb-4 text-dark">
                  {/* MUDANÇA: 'Cine' em vermelho */}
                  <span className="text-danger">Cine</span>Web
                </h1>
                <p className="lead text-secondary mb-4">
                  Gerencie filmes, salas, sessões e vendas de ingressos de forma simples e eficiente.
                  Sistema completo para administração de cinemas.
                </p>
              </div>
              <div className="d-flex flex-wrap gap-3">
                {/* MUDANÇA: Botão principal vermelho */}
                <Link to="/filmes" className="btn btn-danger btn-lg px-4 shadow-sm">
                  <i className="bi bi-camera-reels me-2"></i>
                  Gerenciar Filmes
                </Link>
                {/* MUDANÇA: Botão secundário outline-danger */}
                <Link to="/sessoes" className="btn btn-outline-danger btn-lg px-4">
                  <i className="bi bi-calendar-event me-2"></i>
                  Ver Sessões
                </Link>
              </div>
            </div>
            
            {/* CARDS GRID */}
            <div className="col-lg-6 mt-5 mt-lg-0">
              <div className="row g-4">
                
                {/* CARD 1: FILMES */}
                <div className="col-6">
                  {/* MUDANÇA: Card branco com sombra */}
                  <div className="card bg-white border-0 shadow-sm h-100 transition-hover">
                    <div className="card-body text-center py-4">
                      {/* MUDANÇA: Ícone vermelho */}
                      <i className="bi bi-film text-danger display-4"></i>
                      <h5 className="text-dark mt-3 fw-bold">Filmes</h5>
                      <p className="text-muted small mb-0">
                        Cadastre e gerencie o catálogo de filmes
                      </p>
                      <Link to="/filmes" className="stretched-link"></Link>
                    </div>
                  </div>
                </div>

                {/* CARD 2: SALAS */}
                <div className="col-6">
                  <div className="card bg-white border-0 shadow-sm h-100 transition-hover">
                    <div className="card-body text-center py-4">
                      <i className="bi bi-door-open text-danger display-4"></i>
                      <h5 className="text-dark mt-3 fw-bold">Salas</h5>
                      <p className="text-muted small mb-0">
                        Configure as salas do cinema
                      </p>
                      <Link to="/salas" className="stretched-link"></Link>
                    </div>
                  </div>
                </div>

                {/* CARD 3: SESSÕES */}
                <div className="col-6">
                  <div className="card bg-white border-0 shadow-sm h-100 transition-hover">
                    <div className="card-body text-center py-4">
                      <i className="bi bi-calendar-check text-danger display-4"></i>
                      <h5 className="text-dark mt-3 fw-bold">Sessões</h5>
                      <p className="text-muted small mb-0">
                        Agende horários de exibição
                      </p>
                      <Link to="/sessoes" className="stretched-link"></Link>
                    </div>
                  </div>
                </div>

                {/* CARD 4: INGRESSOS */}
                <div className="col-6">
                  <div className="card bg-white border-0 shadow-sm h-100 transition-hover">
                    <div className="card-body text-center py-4">
                      <i className="bi bi-ticket-perforated text-danger display-4"></i>
                      <h5 className="text-dark mt-3 fw-bold">Ingressos</h5>
                      <p className="text-muted small mb-0">
                        Realize vendas de ingressos
                      </p>
                      <Link to="/sessoes" className="stretched-link"></Link>
                    </div>
                  </div>
                </div>
                
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white text-secondary py-3 border-top">
        <div className="container text-center">
          <small>
            <i className="bi bi-code-slash me-1 text-danger"></i>
            CineWeb © 2025 - Trabalho Acadêmico - React + TypeScript + Bootstrap
          </small>
        </div>
      </footer>
    </div>
  );
};

export default Index;