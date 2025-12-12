import { Filme } from '@/types';
import { deleteFilme } from '@/services/api';

interface FilmesListProps {
  filmes: Filme[];
  onDelete: () => void;
  onEdit: (filme: Filme) => void;
}

const FilmesList = ({ filmes, onDelete, onEdit }: FilmesListProps) => {
  const handleDelete = async (id: number) => {
    if (window.confirm('Tem certeza que deseja excluir este filme?')) {
      try {
        await deleteFilme(id);
        onDelete();
      } catch (error) {
        console.error('Erro ao deletar filme:', error);
        alert('Erro ao deletar filme.');
      }
    }
  };

  const getClassificacaoBadge = (classificacao: string) => {
    const colors: Record<string, string> = {
      Livre: 'bg-success',
      '10': 'bg-info',
      '12': 'bg-primary',
      '14': 'bg-warning text-dark',
      '16': 'bg-orange', // Mantido caso você tenha essa classe CSS customizada
      '18': 'bg-danger',
    };
    return colors[classificacao] || 'bg-secondary';
  };

  if (filmes.length === 0) {
    return (
      // MUDANÇA: Fundo claro com borda
      <div className="alert alert-light text-center border shadow-sm">
        <i className="bi bi-film me-2"></i>
        Nenhum filme cadastrado. Adicione um filme usando o formulário acima.
      </div>
    );
  }

  return (
    <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
      {filmes.map((filme) => (
        <div className="col" key={filme.id}>
          {/* MUDANÇA: Card branco com sombra e sem borda escura */}
          <div className="card h-100 bg-white border-0 shadow-sm">
            
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-start mb-2">
                {/* MUDANÇA: Título Vermelho (text-danger) */}
                <h5 className="card-title text-danger fw-bold mb-0">{filme.titulo}</h5>
                <span className={`badge ${getClassificacaoBadge(filme.classificacao)}`}>
                  {filme.classificacao === 'Livre' ? 'L' : filme.classificacao}
                </span>
              </div>
              
              {/* MUDANÇA: Texto muted (cinza claro) para melhor leitura no branco */}
              <p className="card-text small text-muted">{filme.sinopse}</p>
              
              <div className="d-flex flex-wrap gap-2 mb-3">
                {/* MUDANÇA: Badges claras com borda */}
                <span className="badge bg-light text-secondary border">
                  <i className="bi bi-clock me-1"></i>
                  {filme.duracao} min
                </span>
                <span className="badge bg-light text-secondary border">
                  <i className="bi bi-tag me-1"></i>
                  {filme.genero}
                </span>
              </div>
              
              <small className="text-secondary d-block mb-3">
                <i className="bi bi-calendar me-1"></i>
                {filme.datasExibicao}
              </small>
            </div>
            
            {/* MUDANÇA: Footer claro com borda superior */}
            <div className="card-footer bg-transparent border-top d-flex gap-2">
              {/* MUDANÇA: Botão Editar Cinza (secondary) */}
              <button
                className="btn btn-outline-secondary btn-sm w-50"
                onClick={() => onEdit(filme)}
              >
                <i className="bi bi-pencil me-1"></i>
                Editar
              </button>
              
              {/* Botão Excluir continua Vermelho */}
              <button
                className="btn btn-outline-danger btn-sm w-50"
                onClick={() => filme.id && handleDelete(filme.id)}
              >
                <i className="bi bi-trash me-1"></i>
                Excluir
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FilmesList;