import React, { useState } from 'react';
import { AppState, ProjectData } from './types';
import InputForm from './components/InputForm';
import ProjectPreview from './components/ProjectPreview';
import { generateAcademicProject } from './services/geminiService';
import { GraduationCap } from 'lucide-react';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.INPUT);
  const [generatedProject, setGeneratedProject] = useState<string>('');
  const [projectTitle, setProjectTitle] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');

  const handleFormSubmit = async (data: ProjectData) => {
    setAppState(AppState.GENERATING);
    setProjectTitle(data.theme);
    setErrorMsg('');

    try {
      const result = await generateAcademicProject(data);
      setGeneratedProject(result);
      setAppState(AppState.PREVIEW);
    } catch (error) {
      console.error(error);
      setErrorMsg("Ocorreu um erro ao gerar o projeto. Verifique sua chave de API e tente novamente.");
      setAppState(AppState.INPUT);
    }
  };

  const handleBack = () => {
    setAppState(AppState.INPUT);
    // Optional: clear generated project or keep it cached
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header - Hidden on Print */}
      <header className="bg-slate-900 text-white py-6 shadow-lg no-print">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-lg">
              <GraduationCap className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">Academic Architect</h1>
              <p className="text-slate-400 text-xs uppercase tracking-widest">Gerador de Anteprojetos</p>
            </div>
          </div>
          <div className="hidden md:block text-right">
            <p className="text-sm text-slate-400">Powered by Gemini 2.5 & Google Search</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow container mx-auto px-4 py-10">
        {errorMsg && (
          <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded shadow-sm">
            <p className="font-bold">Erro</p>
            <p>{errorMsg}</p>
          </div>
        )}

        {appState === AppState.INPUT && (
          <div className="animate-fade-in-up">
            <InputForm onSubmit={handleFormSubmit} isLoading={false} />
          </div>
        )}

        {appState === AppState.GENERATING && (
          <div className="flex flex-col items-center justify-center py-20 animate-pulse">
            <div className="relative w-24 h-24 mb-8">
               <div className="absolute top-0 left-0 w-full h-full border-4 border-slate-200 rounded-full"></div>
               <div className="absolute top-0 left-0 w-full h-full border-4 border-blue-600 rounded-full border-t-transparent animate-spin"></div>
            </div>
            <h2 className="text-2xl font-bold text-slate-800 mb-2">Estruturando Pesquisa...</h2>
            <p className="text-slate-500 max-w-md text-center">
              Estamos consultando bases acadêmicas e estruturando os 19 capítulos do seu ante