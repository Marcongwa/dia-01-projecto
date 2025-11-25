import React, { useState } from 'react';
import { ProjectData } from '../types';
import { BookOpen, School, Users, FileText, Clock, FlaskConical, Target } from 'lucide-react';

interface InputFormProps {
  onSubmit: (data: ProjectData) => void;
  isLoading: boolean;
}

const InputForm: React.FC<InputFormProps> = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState<ProjectData>({
    theme: '',
    area: '',
    institution: '',
    context: '',
    population: '',
    justification: '',
    researchType: '',
    timeline: '6 meses',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
      <div className="bg-slate-900 p-6 text-white">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <BookOpen className="w-6 h-6" />
          Definição do Projeto
        </h2>
        <p className="text-slate-300 mt-1">Preencha os dados essenciais para gerarmos o seu anteprojeto académico.</p>
      </div>
      
      <form onSubmit={handleSubmit} className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Tema */}
        <div className="md:col-span-2">
          <label className="block text-sm font-semibold text-gray-700 mb-2">Tema da Pesquisa</label>
          <input
            type="text"
            name="theme"
            required
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            placeholder="Ex: O impacto da IA na educação secundária..."
            value={formData.theme}
            onChange={handleChange}
          />
        </div>

        {/* Área & Instituição */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-1">
            <FlaskConical className="w-4 h-4 text-blue-600" /> Área Científica
          </label>
          <input
            type="text"
            name="area"
            required
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-blue-500"
            placeholder="Ex: Ciências da Educação"
            value={formData.area}
            onChange={handleChange}
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-1">
            <School className="w-4 h-4 text-blue-600" /> Instituição
          </label>
          <input
            type="text"
            name="institution"
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-blue-500"
            placeholder="Ex: Universidade de Lisboa"
            value={formData.institution}
            onChange={handleChange}
          />
        </div>

        {/* Contexto & População */}
        <div className="md:col-span-2">
           <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-1">
            <Target className="w-4 h-4 text-blue-600" /> Contexto do Problema
          </label>
          <textarea
            name="context"
            rows={2}
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-blue-500"
            placeholder="Descreva brevemente onde o problema ocorre..."
            value={formData.context}
            onChange={handleChange}
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-1">
            <Users className="w-4 h-4 text-blue-600" /> População-Alvo
          </label>
          <input
            type="text"
            name="population"
            required
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-blue-500"
            placeholder="Ex: Alunos do 12º ano..."
            value={formData.population}
            onChange={handleChange}
          />
        </div>

        {/* Tipo & Prazo */}
        <div>
           <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-1">
            <Clock className="w-4 h-4 text-blue-600" /> Prazo Estimado
          </label>
           <input
            type="text"
            name="timeline"
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-blue-500"
            placeholder="Ex: 8 meses"
            value={formData.timeline}
            onChange={handleChange}
          />
        </div>

        <div className="md:col-span-2">
           <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-1">
            <FileText className="w-4 h-4 text-blue-600" /> Tipo de Pesquisa
          </label>
          <select
            name="researchType"
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-blue-500"
            value={formData.researchType}
            onChange={handleChange}
          >
            <option value="">Selecione o tipo...</option>
            <option value="Qualitativa">Qualitativa</option>
            <option value="Quantitativa">Quantitativa</option>
            <option value="Mista (Quali-Quanti)">Mista (Quali-Quanti)</option>
            <option value="Bibliográfica">Bibliográfica</option>
            <option value="Estudo de Caso">Estudo de Caso</option>
          </select>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-semibold text-gray-700 mb-2">Justificativa Preliminar (Motivação)</label>
          <textarea
            name="justification"
            rows={3}
            required
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-blue-500"
            placeholder="Por que este estudo é importante? (Breve resumo)"
            value={formData.justification}
            onChange={handleChange}
          />
        </div>

        <div className="md:col-span-2 mt-4">
          <button
            type="submit"
            disabled={isLoading}
            className={`w-full py-4 rounded-xl font-bold text-lg shadow-lg transition-all transform hover:scale-[1.01] ${
              isLoading
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-blue-700 to-indigo-800 text-white hover:shadow-xl'
            }`}
          >
            {isLoading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Gerando Pesquisa Científica...
              </span>
            ) : (
              'Gerar Anteprojeto Completo'
            )}
          </button>
        </div>

      </form>
    </div>
  );
};

export default InputForm;
