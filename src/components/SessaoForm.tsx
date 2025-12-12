import { useState, useEffect } from 'react';
import { sessaoSchema } from '@/schemas/validation';
import { createSessao, updateSessao, getFilmes, getSalas } from '@/services/api';
import { Sessao, Filme, Sala } from '@/types';

interface SessaoFormProps {
  onSuccess: () => void;
  sessaoEditando: Sessao | null;
  onCancel: () => void;
}

const SessaoForm = ({ onSuccess, sessaoEditando, onCancel }: SessaoFormProps) => {
  const [formData, setFormData] = useState({
    filmeId: '',
    salaId: '',
    dataHora: '', 
  });
  
  const [filmes, setFilmes] = useState<Filme[]>([]);
  const [salas, setSalas] = useState<Sala[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [fReq, sReq] = await Promise.all([getFilmes(), getSalas()]);
        setFilmes(fReq.data);
        setSalas(sReq.data);
      } catch (error) {
        console.error("Erro ao carregar dados", error);
      }
    };
    loadData();
  }, []);

  useEffect(() => {
    if (sessaoEditando) {
      const dataObj = new Date(sessaoEditando.dataHora);
      const dataFormatada = dataObj.toLocaleString('pt-BR', {
        day: '2-digit', month: '2-digit', year: 'numeric',
        hour: '2-digit', minute: '2-digit'
      }).replace(',', ''); 

      setFormData({
        filmeId: String(sessaoEditando.filmeId),
        salaId: String(sessaoEditando.salaId),
        dataHora: dataFormatada,
      });
    } else {
      setFormData({ filmeId: '', salaId: '', dataHora: '' });
    }
  }, [sessaoEditando]);

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let v = e.target.value.replace(/\D/g, ''); 
    
    if (v.length > 2) v = v.replace(/^(\d{2})(\d)/, '$1/$2');
    if (v.length > 5) v = v.replace(/^(\d{2})\/(\d{2})(\d)/, '$1/$2/$3');
    if (v.length > 10) v = v.replace(/^(\d{2})\/(\d{2})\/(\d{4})(\d)/, '$1/$2/$3 $4');
    if (v.length > 12) v = v.replace(/^(\d{2})\/(\d{2})\/(\d{4}) (\d{2})(\d)/, '$1/$2/$3 $4:$5');

    setFormData(prev => ({ ...prev, dataHora: v }));
    setErrors(prev => ({ ...prev, dataHora: '' }));
  };

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const parseDataBR = (dataString: string): Date | null => {
    if (dataString.length !== 16) return null;
    
    const [data, hora] = dataString.split(' ');
    const [dia, mes, ano] = data.split('/').map(Number);
    const [horas, minutos] = hora.split(':').map(Number);

    const dataObj = new Date(ano, mes - 1, dia, horas, minutos);
    return dataObj;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    if (formData.dataHora.length !== 16) {
      setErrors({ dataHora: 'Digite a data completa: DD/MM/AAAA HH:MM' });
      return;
    }

    const dataISO = parseDataBR(formData.dataHora);

    if (!dataISO || isNaN(dataISO.getTime())) {
      setErrors({ dataHora: 'Data inválida.' });
      return;
    }

    if (dataISO < new Date()) {
      setErrors({ dataHora: 'A data da sessão não pode ser no passado (retroativa).' });
      return;
    }

    const dataToValidate = {
      filmeId: Number(formData.filmeId),
      salaId: Number(formData.salaId),
      dataHora: dataISO.toISOString(),
    };

    const result = sessaoSchema.safeParse(dataToValidate);

    if (!result.success) {
      const newErrors: Record<string, string> = {};
      result.error.errors.forEach((err) => {
        if (err.path[0]) newErrors[err.path[0] as string] = err.message;
      });
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    try {
      if (sessaoEditando && sessaoEditando.id) {
        await updateSessao({ ...result.data, id: sessaoEditando.id } as Sessao);
      } else {
        await createSessao(result.data as Omit<Sessao, 'id'>);
      }
      setFormData({ filmeId: '', salaId: '', dataHora: '' });
      onSuccess();
    } catch (error) {
      console.error('Erro ao salvar sessão:', error);
      alert('Erro ao salvar sessão.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card border-0 shadow-sm bg-light">
      <div className="card-header bg-danger text-white d-flex justify-content-between align-items-center">
        <h5 className="mb-0">
          <i className={`bi ${sessaoEditando ? 'bi-pencil-square' : 'bi-plus-circle'} me-2`}></i>
          {sessaoEditando ? 'Editar Sessão' : 'Agendar Sessão'}
        </h5>
        {sessaoEditando && (
          <button type="button" className="btn btn-sm btn-outline-light" onClick={onCancel}>
            Cancelar
          </button>
        )}
      </div>
      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div className="row">
            <div className="col-md-12 mb-3">
              <label className="form-label text-secondary fw-bold small">Filme *</label>
              <select
                name="filmeId"
                className={`form-select ${errors.filmeId ? 'is-invalid' : ''}`}
                value={formData.filmeId}
                onChange={handleChange}
              >
                <option value="">Selecione um filme...</option>
                {filmes.map((f) => (
                  <option key={f.id} value={f.id}>{f.titulo}</option>
                ))}
              </select>
              {errors.filmeId && <div className="invalid-feedback">{errors.filmeId}</div>}
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label text-secondary fw-bold small">Sala *</label>
              <select
                name="salaId"
                className={`form-select ${errors.salaId ? 'is-invalid' : ''}`}
                value={formData.salaId}
                onChange={handleChange}
              >
                <option value="">Selecione uma sala...</option>
                {salas.map((s) => (
                  <option key={s.id} value={s.id}>Sala {s.numero} ({s.capacidade} lug.)</option>
                ))}
              </select>
              {errors.salaId && <div className="invalid-feedback">{errors.salaId}</div>}
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label text-secondary fw-bold small">Data e Horário *</label>
              <input
                type="text"
                name="dataHora"
                className={`form-control ${errors.dataHora ? 'is-invalid' : ''}`}
                value={formData.dataHora}
                onChange={handleDateChange}
                placeholder="DD/MM/AAAA HH:MM"
                maxLength={16} 
              />
              {errors.dataHora && <div className="invalid-feedback">{errors.dataHora}</div>}
            </div>
          </div>

          <div className="d-flex gap-2 justify-content-end">
            <button type="submit" className="btn btn-danger px-4" disabled={loading}>
              {loading ? <span className="spinner-border spinner-border-sm me-2"></span> : <i className="bi bi-check-lg me-2"></i>}
              {sessaoEditando ? 'Salvar Alterações' : 'Agendar Sessão'}
            </button>
            {sessaoEditando && (
              <button type="button" className="btn btn-secondary" onClick={onCancel} disabled={loading}>
                Cancelar
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default SessaoForm;