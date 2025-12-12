import { useState, useEffect } from 'react';
import { salaSchema } from '@/schemas/validation';
import { createSala, updateSala } from '@/services/api';
import { Sala } from '@/types';

interface SalaFormProps {
  onSuccess: () => void;
  salaEditando: Sala | null;
  onCancel: () => void;
}

const SalaForm = ({ onSuccess, salaEditando, onCancel }: SalaFormProps) => {
  const [formData, setFormData] = useState({
    numero: '',
    capacidade: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (salaEditando) {
      setFormData({
        numero: String(salaEditando.numero),
        capacidade: String(salaEditando.capacidade),
      });
    } else {
      setFormData({ numero: '', capacidade: '' });
    }
  }, [salaEditando]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const dataToValidate = {
      numero: Number(formData.numero),
      capacidade: Number(formData.capacidade),
    };

    const result = salaSchema.safeParse(dataToValidate);

    if (!result.success) {
      const newErrors: Record<string, string> = {};
      result.error.errors.forEach((err) => {
        if (err.path[0]) {
          newErrors[err.path[0] as string] = err.message;
        }
      });
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    try {
      if (salaEditando && salaEditando.id) {
        await updateSala({ ...result.data, id: salaEditando.id } as Sala);
      } else {
        await createSala(result.data as Omit<Sala, 'id'>);
      }
      setFormData({ numero: '', capacidade: '' });
      onSuccess();
    } catch (error) {
      console.error('Erro ao salvar sala:', error);
      alert('Erro ao salvar sala. Verifique se o json-server está rodando.');
    } finally {
      setLoading(false);
    }
  };

  return (
    // MUDANÇA: Fundo claro (bg-light) com sombra
    <div className="card border-0 shadow-sm bg-light">
      
      {/* MUDANÇA: Header Vermelho (bg-danger) */}
      <div className="card-header bg-danger text-white d-flex justify-content-between align-items-center">
        <h5 className="mb-0">
          <i className={`bi ${salaEditando ? 'bi-pencil-square' : 'bi-plus-circle'} me-2`}></i>
          {salaEditando ? 'Editar Sala' : 'Cadastrar Sala'}
        </h5>
        {salaEditando && (
          // MUDANÇA: Botão outline-light para contrastar com o vermelho
          <button type="button" className="btn btn-sm btn-outline-light" onClick={onCancel}>
            Cancelar
          </button>
        )}
      </div>
      
      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div className="row">
            <div className="col-md-6 mb-3">
              {/* MUDANÇA: Label cinza escuro (text-secondary) */}
              <label className="form-label text-secondary fw-bold small">Número da Sala *</label>
              <input
                type="number"
                name="numero"
                // MUDANÇA: Removido bg-secondary e text-light para input branco padrão
                className={`form-control ${errors.numero ? 'is-invalid' : ''}`}
                value={formData.numero}
                onChange={handleChange}
                placeholder="Ex: 1"
              />
              {errors.numero && <div className="invalid-feedback">{errors.numero}</div>}
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label text-secondary fw-bold small">Capacidade *</label>
              <input
                type="number"
                name="capacidade"
                className={`form-control ${errors.capacidade ? 'is-invalid' : ''}`}
                value={formData.capacidade}
                onChange={handleChange}
                placeholder="Ex: 100"
              />
              {errors.capacidade && <div className="invalid-feedback">{errors.capacidade}</div>}
            </div>
          </div>

          <div className="d-flex gap-2 justify-content-end">
            {/* MUDANÇA: Botão Vermelho (btn-danger) */}
            <button type="submit" className="btn btn-danger px-4" disabled={loading}>
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2"></span>
                  Salvando...
                </>
              ) : (
                <>
                  <i className="bi bi-check-lg me-2"></i>
                  {salaEditando ? 'Salvar Alterações' : 'Cadastrar Sala'}
                </>
              )}
            </button>
            {salaEditando && (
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

export default SalaForm;