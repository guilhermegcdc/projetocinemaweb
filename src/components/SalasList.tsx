import { useState } from 'react';
import { Sala } from '@/types';
import { deleteSala } from '@/services/api';

interface SalasListProps {
  salas: Sala[];
  onDelete: () => void;
  onEdit: (sala: Sala) => void;
}

const SalasList = ({ salas, onDelete, onEdit }: SalasListProps) => {
  // Estado para controlar o Modal de Visualização de Poltronas
  const [salaVisualizar, setSalaVisualizar] = useState<Sala | null>(null);

  const handleDelete = async (id: number) => {
    if (window.confirm('Tem certeza que deseja excluir esta sala?')) {
      try {
        await deleteSala(id);
        onDelete();
      } catch (error) {
        console.error('Erro ao deletar sala:', error);
        alert('Erro ao deletar sala.');
      }
    }
  };

  // Função para desenhar as poltronas no Modal
  const renderLayout = (capacidade: number) => {
    // Cria um array vazio com o tamanho da capacidade
    const cadeiras = Array.from({ length: capacidade }, (_, i) => i + 1);
    
    return (
      <div className="d-flex flex-wrap justify-content-center gap-2" style={{ maxWidth: '300px', margin: '0 auto' }}>
        {cadeiras.map((num) => (
          <div 
            key={num} 
            className="bg-secondary rounded"
            title={`Assento ${num}`}
            style={{ width: '25px', height: '25px', cursor: 'default' }}
          ></div>
        ))}
      </div>
    );
  };

  if (salas.length === 0) {
    return (
      // COR: Mudado para alert-light (fundo claro)
      <div className="alert alert-light text-center border shadow-sm">
        <i className="bi bi-door-open me-2"></i>
        Nenhuma sala cadastrada. Adicione uma sala usando o formulário acima.
      </div>
    );
  }

  return (
    <>
      <div className="table-responsive">
        {/* COR: Removido table-dark, adicionado table-hover e shadow-sm */}
        <table className="table table-hover align-middle shadow-sm">
          
          {/* COR: Header Vermelho (bg-danger) */}
          <thead className="bg-danger text-white">
            <tr>
              <th>
                <i className="bi bi-hash me-1"></i>
                Número
              </th>
              <th>
                <i className="bi bi-people me-1"></i>
                Capacidade
              </th>
              <th className="text-end">Ações</th>
            </tr>
          </thead>
          <tbody>
            {salas.map((sala) => (
              <tr key={sala.id}>
                <td>
                  {/* COR: Badge secundária (cinza) para combinar com o tema clean */}
                  <span className="badge bg-secondary fs-6">
                    Sala {sala.numero}
                  </span>
                </td>
                <td>
                  <i className="bi bi-person me-1 text-danger"></i>
                  {sala.capacidade} lugares
                </td>
                <td className="text-end">
                  <div className="btn-group">
                    {/* NOVA FUNCIONALIDADE: Botão Ver Layout */}
                    <button
                      className="btn btn-outline-secondary btn-sm"
                      title="Ver Layout"
                      onClick={() => setSalaVisualizar(sala)}
                    >
                      <i className="bi bi-grid-3x3"></i>
                    </button>

                    {/* COR: Edit virou Cinza (secondary) */}
                    <button
                      className="btn btn-outline-secondary btn-sm"
                      onClick={() => onEdit(sala)}
                    >
                      <i className="bi bi-pencil"></i>
                    </button>
                    
                    {/* COR: Delete manteve Vermelho (danger) */}
                    <button
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => sala.id && handleDelete(sala.id)}
                    >
                      <i className="bi bi-trash"></i>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MODAL DE VISUALIZAÇÃO DE LAYOUT */}
      {salaVisualizar && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              {/* Cabeçalho Vermelho */}
              <div className="modal-header bg-danger text-white">
                <h5 className="modal-title">
                  <i className="bi bi-grid-3x3 me-2"></i>
                  Layout Sala {salaVisualizar.numero}
                </h5>
                <button 
                  type="button" 
                  className="btn-close btn-close-white" 
                  onClick={() => setSalaVisualizar(null)}
                ></button>
              </div>
              <div className="modal-body text-center">
                <div className="bg-dark text-white rounded mb-3 py-1 small w-50 mx-auto">TELA</div>
                
                {renderLayout(salaVisualizar.capacidade)}
                
                <div className="mt-3 text-muted small">
                  <i className="bi bi-square-fill text-secondary"></i> Assento (Total: {salaVisualizar.capacidade})
                </div>
              </div>
              <div className="modal-footer">
                <button 
                  type="button" 
                  className="btn btn-secondary" 
                  onClick={() => setSalaVisualizar(null)}
                >
                  Fechar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default SalasList;