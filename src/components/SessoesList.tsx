import { useState, useEffect } from 'react';
import { Sessao, SessaoComDetalhes } from '@/types';
import { deleteSessao, getFilmes, getSalas } from '@/services/api';
import PedidoModal from './PedidoModal';

interface SessoesListProps {
  sessoes: Sessao[];
  onDelete: () => void;
  onEdit: (sessao: Sessao) => void;
}

const SessoesList = ({ sessoes, onDelete, onEdit }: SessoesListProps) => {
  const [sessoesDetalhadas, setSessoesDetalhadas] = useState<SessaoComDetalhes[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedSessao, setSelectedSessao] = useState<SessaoComDetalhes | null>(null);

  useEffect(() => {
    const enrichSessoes = async () => {
      try {
        const [filmesRes, salasRes] = await Promise.all([getFilmes(), getSalas()]);
        const filmes = filmesRes.data;
        const salas = salasRes.data;

        const enriched = sessoes.map((sessao) => ({
          ...sessao,
          filme: filmes.find((f) => f.id === sessao.filmeId),
          sala: salas.find((s) => s.id === sessao.salaId),
        }));
        setSessoesDetalhadas(enriched);
      } catch (error) {
        console.error('Erro ao carregar detalhes:', error);
      }
    };

    if (sessoes.length > 0) {
      enrichSessoes();
    } else {
      setSessoesDetalhadas([]);
    }
  }, [sessoes]);

  const handleDelete = async (id: number) => {
    if (window.confirm('Tem certeza que deseja excluir esta sessão?')) {
      try {
        await deleteSessao(id);
        onDelete();
      } catch (error) {
        console.error('Erro ao deletar sessão:', error);
        alert('Erro ao deletar sessão.');
      }
    }
  };

  const handleVenderIngresso = (sessao: SessaoComDetalhes) => {
    setSelectedSessao(sessao);
    setModalOpen(true);
  };

  const formatDateTime = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (sessoes.length === 0) {
    return (
      // MUDANÇA DE COR: alert-secondary (cinza) é neutro, pode manter ou usar alert-light
      <div className="alert alert-light text-center border shadow-sm">
        <i className="bi bi-calendar-x me-2"></i>
        Nenhuma sessão agendada. Agende uma sessão usando o formulário acima.
      </div>
    );
  }

  return (
    <>
      <div className="table-responsive">
        {/* MUDANÇA DE COR: Tirei 'table-dark' para ficar fundo branco limpo */}
        <table className="table table-hover align-middle shadow-sm">
          
          {/* MUDANÇA DE COR: Header Vermelho (danger) ao invés de Amarelo (warning) */}
          <thead className="bg-danger text-white">
            <tr>
              {/* MUDANÇA DE COR: Tirei 'text-dark' porque o fundo agora é vermelho (precisa ser texto branco) */}
              <th>
                <i className="bi bi-film me-1"></i>
                Filme
              </th>
              <th>
                <i className="bi bi-door-open me-1"></i>
                Sala
              </th>
              <th>
                <i className="bi bi-calendar me-1"></i>
                Data/Horário
              </th>
              <th className="text-end">Ações</th>
            </tr>
          </thead>
          <tbody>
            {sessoesDetalhadas.map((sessao) => (
              <tr key={sessao.id}>
                <td>
                  {/* MUDANÇA DE COR: Título Vermelho (text-danger) ao invés de Amarelo */}
                  <span className="text-danger fw-bold">
                    {sessao.filme?.titulo || `Filme ID: ${sessao.filmeId}`}
                  </span>
                  {sessao.filme && (
                    <small className="d-block text-secondary">
                      {sessao.filme.genero} • {sessao.filme.duracao} min
                    </small>
                  )}
                </td>
                <td>
                  {/* Badge cinza (secondary) combina com o tema, mantido */}
                  <span className="badge bg-secondary">
                    Sala {sessao.sala?.numero || sessao.salaId}
                  </span>
                  {sessao.sala && (
                    <small className="d-block text-secondary">
                      {sessao.sala.capacidade} lugares
                    </small>
                  )}
                </td>
                <td>
                  {/* MUDANÇA DE COR: Ícone Vermelho */}
                  <i className="bi bi-clock me-1 text-danger"></i>
                  {formatDateTime(sessao.dataHora)}
                </td>
                <td className="text-end">
                  <div className="btn-group">
                    {/* MUDANÇA DE COR: Botão Vender agora é Vermelho (danger) para destacar */}
                    <button
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => handleVenderIngresso(sessao)}
                    >
                      <i className="bi bi-ticket-perforated me-1"></i>
                      Vender Ingresso
                    </button>
                    
                    {/* MUDANÇA DE COR: Botão Editar Cinza (secondary) ao invés de Amarelo */}
                    <button
                      className="btn btn-outline-secondary btn-sm"
                      onClick={() => onEdit(sessao)}
                    >
                      <i className="bi bi-pencil"></i>
                    </button>
                    
                    {/* Botão Excluir continua Vermelho (danger) */}
                    <button
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => sessao.id && handleDelete(sessao.id)}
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

      <PedidoModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        sessao={selectedSessao}
      />
    </>
  );
};

export default SessoesList;