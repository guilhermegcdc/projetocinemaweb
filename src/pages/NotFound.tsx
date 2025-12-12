import { Link } from 'react-router-dom';
import {Navbar} from '@/components/Navbar';

const NotFound = () => {
  return (
    // MUDANÇA: Fundo Claro
    <div className="min-vh-100 bg-light">
      <Navbar />
      <div className="container d-flex align-items-center justify-content-center" style={{ minHeight: 'calc(100vh - 76px)' }}>
        <div className="text-center">
          {/* MUDANÇA: Ícone Vermelho */}
          <i className="bi bi-exclamation-triangle text-danger display-1 mb-4"></i>
          
          {/* MUDANÇA: Texto Escuro */}
          <h1 className="display-1 text-dark fw-bold">404</h1>
          
          <p className="lead text-secondary mb-4">
            Oops! A página que você está procurando não foi encontrada.
          </p>
          
          {/* MUDANÇA: Botão Vermelho */}
          <Link to="/" className="btn btn-danger btn-lg">
            <i className="bi bi-house me-2"></i>
            Voltar para o Início
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;