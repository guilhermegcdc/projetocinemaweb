import axios from 'axios';
import { Filme, Sala, Sessao, LancheCombo, Pedido } from '@/types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export const api = axios.create({
  baseURL: API_URL,
});

// --- FILMES ---
export const getFilmes = () => api.get<Filme[]>('/filmes');
export const getFilmeById = (id: number) => api.get<Filme>(`/filmes/${id}`);
export const createFilme = (filme: Omit<Filme, 'id'>) => api.post<Filme>('/filmes', filme);
export const updateFilme = (filme: Filme) => api.put<Filme>(`/filmes/${filme.id}`, filme);
export const deleteFilme = (id: number) => api.delete(`/filmes/${id}`);

// --- SALAS ---
export const getSalas = () => api.get<Sala[]>('/salas');
export const getSalaById = (id: number) => api.get<Sala>(`/salas/${id}`);
export const createSala = (sala: Omit<Sala, 'id'>) => api.post<Sala>('/salas', sala);
export const updateSala = (sala: Sala) => api.put<Sala>(`/salas/${sala.id}`, sala);
export const deleteSala = (id: number) => api.delete(`/salas/${id}`);

// --- SESSÕES ---
export const getSessoes = () => api.get('/sessoes?_expand=filme&_expand=sala');
export const getSessaoById = (id: number) => api.get<Sessao>(`/sessoes/${id}`);
export const createSessao = (sessao: Omit<Sessao, 'id'>) => api.post<Sessao>('/sessoes', sessao);
export const updateSessao = (sessao: Sessao) => api.put<Sessao>(`/sessoes/${sessao.id}`, sessao);
export const deleteSessao = (id: number) => api.delete(`/sessoes/${id}`);

// --- LANCHES (AGORA COM CRUD COMPLETO) ---
export const getLanches = () => api.get<LancheCombo[]>('/lanches');
export const getLancheById = (id: number) => api.get<LancheCombo>(`/lanches/${id}`);
// ADICIONADO: Função para criar um novo lanche
export const createLanche = (lanche: Omit<LancheCombo, 'id'>) => api.post<LancheCombo>('/lanches', lanche);
// Já existia: Função para atualizar estoque/dados
export const updateLanche = (lanche: LancheCombo) => api.put<LancheCombo>(`/lanches/${lanche.id}`, lanche);
// ADICIONADO: Função para deletar lanche
export const deleteLanche = (id: number) => api.delete(`/lanches/${id}`);


// --- PEDIDOS (VENDA DE INGRESSOS) ---
export const createPedido = (pedido: Omit<Pedido, 'id'>) => api.post<Pedido>('/pedidos', pedido);