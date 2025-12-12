import { LancheCombo } from '@/types';
import { deleteLanche } from '@/services/api';

interface LanchesListProps {
  lanches: LancheCombo[];
  onDelete: () => void;
  onEdit: (lanche: LancheCombo) => void;
}

const LanchesList = ({ lanches, onDelete, onEdit }: LanchesListProps) => {
  const handleDelete = async (id: number) => {
    if (window.confirm('Tem certeza que deseja excluir este lanche?')) {
      try {
        await deleteLanche(id);
        onDelete();
      } catch (error) {
        console.error('Erro ao deletar lanche:', error);
        alert('Erro ao deletar lanche.');
      }
    }
  };

  if (lanches.length === 0) {
    return (
      // MUDANÇA: Fundo claro (alert-light) com borda suave
      <div className="alert alert-light text-center border shadow-sm">
        <i className="bi bi-cup-straw me-2"></i>
        Nenhum lanche cadastrado.
      </div>
    );
  }

  return (
    <div className="table-responsive">
      {/* MUDANÇA: Removido 'table-dark' para fundo branco, adicionado shadow-sm */}
      <table className="table table-hover align-middle shadow-sm">
        
        {/* MUDANÇA: Header Vermelho (bg-danger) com texto branco */}
        <thead className="bg-danger text-white">
          <tr>
            {/* MUDANÇA: Removido 'text-dark' pois o fundo agora é vermelho */}
            <th>Nome</th>
            <th>Descrição</th>
            <th>Valor (R$)</th>
            <th>Estoque</th>
            <th className="text-end">Ações</th>
          </tr>
        </thead>
        <tbody>
          {lanches.map((lanche) => (
            <tr key={lanche.id}>
              <td className="fw-bold">{lanche.nome}</td>
              <td className="text-secondary">{lanche.descricao}</td>
              
              {/* MUDANÇA: Valor em Vermelho (text-danger) */}
              <td className="text-danger fw-bold">R$ {lanche.valorUnitario.toFixed(2)}</td>
              
              <td>
                <span className="badge bg-secondary">{lanche.qtUnidade} un.</span>
              </td>
              
              <td className="text-end">
                <div className="btn-group">
                  {/* MUDANÇA: Botão Editar Cinza (secondary) ao invés de Amarelo */}
                  <button className="btn btn-outline-secondary btn-sm" onClick={() => onEdit(lanche)}>
                    <i className="bi bi-pencil"></i>
                  </button>
                  
                  {/* Botão Excluir continua Vermelho */}
                  <button className="btn btn-outline-danger btn-sm" onClick={() => lanche.id && handleDelete(lanche.id)}>
                    <i className="bi bi-trash"></i>
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default LanchesList;