import { useState, useEffect } from 'react';
// IMPORTS ORIGINAIS COM @ (MANTIDOS)
import { SessaoComDetalhes, LancheCombo, Pedido, Ingresso } from '@/types';
// ADICIONEI updateLanche AQUI NO IMPORT
import { createPedido, getLanches, updateLanche } from '@/services/api';

interface PedidoModalProps {
  isOpen: boolean;
  onClose: () => void;
  sessao: SessaoComDetalhes | null;
}

const PRECO_INTEIRA = 40.0;
const PRECO_MEIA = 20.0;

const PedidoModal = ({ isOpen, onClose, sessao }: PedidoModalProps) => {
  const [qtInteira, setQtInteira] = useState(0);
  const [qtMeia, setQtMeia] = useState(0);
  const [lanchesDisponiveis, setLanchesDisponiveis] = useState<LancheCombo[]>([]);
  const [lanchesSelecionados, setLanchesSelecionados] = useState<{ lanche: LancheCombo; qtd: number }[]>([]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setQtInteira(0);
      setQtMeia(0);
      setLanchesSelecionados([]);
      setSuccess(false);
      loadLanches();
    }
  }, [isOpen]);

  const loadLanches = async () => {
    try {
      const res = await getLanches();
      setLanchesDisponiveis(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // --- NOVA LÓGICA DE ESTOQUE NO FRONT ---
  const handleAddLanche = (lanche: LancheCombo) => {
    setLanchesSelecionados((prev) => {
      const existing = prev.find((item) => item.lanche.id === lanche.id);
      
      // Se já existe no carrinho, verifica se aumentar +1 vai estourar o estoque
      if (existing) {
        if (existing.qtd + 1 > lanche.qtUnidade) {
          alert(`Estoque insuficiente! Só restam ${lanche.qtUnidade} unidades.`);
          return prev;
        }
        return prev.map((item) =>
          item.lanche.id === lanche.id ? { ...item, qtd: item.qtd + 1 } : item
        );
      }

      // Se não existe, verifica se tem pelo menos 1 no estoque
      if (lanche.qtUnidade < 1) {
        alert('Produto esgotado!');
        return prev;
      }
      return [...prev, { lanche, qtd: 1 }];
    });
  };

  const handleRemoveLanche = (lancheId: number) => {
    setLanchesSelecionados((prev) => prev.filter((item) => item.lanche.id !== lancheId));
  };

  // Função auxiliar para saber quantos desse lanche já estão no carrinho (para bloquear o botão)
  const getQtdSelecionada = (lancheId: number) => {
    const item = lanchesSelecionados.find((i) => i.lanche.id === lancheId);
    return item ? item.qtd : 0;
  };

  // Cálculos
  const totalIngressos = qtInteira * PRECO_INTEIRA + qtMeia * PRECO_MEIA;
  const totalLanches = lanchesSelecionados.reduce((acc, item) => acc + (item.lanche.valorUnitario * item.qtd), 0);
  const valorTotal = totalIngressos + totalLanches;

  const handleSubmit = async () => {
    if (!sessao?.id) return;
    setLoading(true);

    try {
      // 1. Montar Ingressos
      const listaIngressos: Ingresso[] = [];
      for (let i = 0; i < qtInteira; i++) {
        listaIngressos.push({ sessaoId: sessao.id!, tipo: 'inteira', valor: PRECO_INTEIRA });
      }
      for (let i = 0; i < qtMeia; i++) {
        listaIngressos.push({ sessaoId: sessao.id!, tipo: 'meia', valor: PRECO_MEIA });
      }

      // 2. Montar Lanches para o Pedido
      const listaLanchesPedido: LancheCombo[] = [];
      lanchesSelecionados.forEach(item => {
        for(let i=0; i < item.qtd; i++) {
           listaLanchesPedido.push({
             ...item.lanche,
             qtUnidade: 1, // No pedido representa 1 unidade vendida
             subtotal: item.lanche.valorUnitario
           });
        }
      });

      const novoPedido: Omit<Pedido, 'id'> = {
        qtInteira,
        qtMeia,
        ingressos: listaIngressos,
        lanches: listaLanchesPedido,
        valorTotal
      };

      // 3. Salvar o Pedido
      await createPedido(novoPedido);

      // --- 4. ATUALIZAR O ESTOQUE NO BANCO (BAIXA DE ESTOQUE) ---
      // Como o json-server não faz isso sozinho, vamos fazer um loop atualizando cada lanche
      for (const item of lanchesSelecionados) {
        const novoEstoque = item.lanche.qtUnidade - item.qtd;
        // Atualiza o lanche no banco com a nova quantidade
        await updateLanche({
           ...item.lanche, 
           qtUnidade: novoEstoque 
        });
      }

      setSuccess(true);
      setTimeout(() => onClose(), 2000);

    } catch (error) {
      console.error('Erro ao processar venda:', error);
      alert('Erro ao processar pedido ou atualizar estoque.');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog modal-lg modal-dialog-centered">
        <div className="modal-content bg-white border-0 shadow">
          
          <div className="modal-header bg-danger text-white border-0">
            <h5 className="modal-title"><i className="bi bi-cart me-2"></i>Novo Pedido</h5>
            <button type="button" className="btn-close btn-close-white" onClick={onClose} disabled={loading}></button>
          </div>
          
          <div className="modal-body">
            {success ? (
              <div className="text-center py-5">
                <i className="bi bi-check-circle-fill text-success display-1"></i>
                <h4 className="mt-3 text-success">Pedido Realizado com Sucesso!</h4>
                <p className="text-muted">O estoque foi atualizado.</p>
              </div>
            ) : (
              <div className="row">
                <div className="col-md-7 border-end">
                  <h6 className="text-danger fw-bold mb-3 border-bottom pb-2">1. Selecione os Ingressos</h6>
                  
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <span className="fw-semibold">Inteira (R$ {PRECO_INTEIRA})</span>
                    <input type="number" min="0" className="form-control w-25" value={qtInteira} onChange={(e) => setQtInteira(Number(e.target.value))} />
                  </div>
                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <span className="fw-semibold">Meia (R$ {PRECO_MEIA})</span>
                    <input type="number" min="0" className="form-control w-25" value={qtMeia} onChange={(e) => setQtMeia(Number(e.target.value))} />
                  </div>

                  <h6 className="text-danger fw-bold mb-3 border-bottom pb-2">2. Adicionar Lanches</h6>
                  <div className="list-group mb-3" style={{maxHeight: '300px', overflowY: 'auto'}}>
                    {lanchesDisponiveis.map(lanche => {
                      const qtdNoCarrinho = getQtdSelecionada(lanche.id!);
                      const estoqueEsgotado = lanche.qtUnidade === 0;
                      const limiteAtingido = qtdNoCarrinho >= lanche.qtUnidade;
                      const desabilitado = estoqueEsgotado || limiteAtingido;

                      return (
                        <button 
                          key={lanche.id} 
                          type="button" 
                          className={`list-group-item list-group-item-action d-flex justify-content-between align-items-center ${desabilitado ? 'bg-light text-muted' : ''}`}
                          onClick={() => !desabilitado && handleAddLanche(lanche)}
                          disabled={desabilitado}
                          style={{cursor: desabilitado ? 'not-allowed' : 'pointer'}}
                        >
                          <div>
                            <strong>{lanche.nome}</strong>
                            <small className="d-block text-muted">{lanche.descricao}</small>
                            {estoqueEsgotado ? (
                              <span className="badge bg-secondary mt-1">Esgotado</span>
                            ) : (
                              <small className="text-danger d-block mt-1">
                                Restam: {lanche.qtUnidade - qtdNoCarrinho}
                              </small>
                            )}
                          </div>
                          <span className={`badge rounded-pill ${desabilitado ? 'bg-secondary' : 'bg-danger'}`}>
                            R$ {lanche.valorUnitario.toFixed(2)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="col-md-5">
                  <h6 className="text-danger fw-bold mb-3 border-bottom pb-2">Resumo do Pedido</h6>
                  
                  <div className="card bg-light border-0 mb-3">
                    <div className="card-body p-3">
                      <small className="d-block text-dark"><strong>Filme:</strong> {sessao?.filme?.titulo}</small>
                      <small className="d-block text-dark"><strong>Sala:</strong> {sessao?.sala?.numero}</small>
                      <small className="d-block text-dark"><strong>Data:</strong> {sessao?.dataHora && new Date(sessao.dataHora).toLocaleString('pt-BR')}</small>
                    </div>
                  </div>

                  <ul className="list-group list-group-flush small mb-3">
                    {qtInteira > 0 && <li className="list-group-item d-flex justify-content-between"><span>{qtInteira}x Inteira</span> <span>R$ {(qtInteira * PRECO_INTEIRA).toFixed(2)}</span></li>}
                    {qtMeia > 0 && <li className="list-group-item d-flex justify-content-between"><span>{qtMeia}x Meia</span> <span>R$ {(qtMeia * PRECO_MEIA).toFixed(2)}</span></li>}
                    {lanchesSelecionados.map((item, idx) => (
                      <li key={idx} className="list-group-item d-flex justify-content-between align-items-center">
                        <span>{item.qtd}x {item.lanche.nome}</span>
                        <div>
                           <span className="me-2 fw-bold">R$ {(item.qtd * item.lanche.valorUnitario).toFixed(2)}</span>
                           <i className="bi bi-x-circle text-danger" style={{cursor: 'pointer'}} onClick={() => handleRemoveLanche(item.lanche.id!)}></i>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <div className="alert alert-secondary border-0">
                    <div className="d-flex justify-content-between align-items-center">
                      <span className="fw-bold text-dark">Total:</span>
                      <span className="fs-4 fw-bold text-danger">R$ {valorTotal.toFixed(2)}</span>
                    </div>
                  </div>

                  <button className="btn btn-success w-100 py-2 fw-bold shadow-sm" onClick={handleSubmit} disabled={loading || valorTotal === 0}>
                    {loading ? 'Processando...' : <><i className="bi bi-check-circle me-2"></i> Finalizar Pedido</>}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PedidoModal;