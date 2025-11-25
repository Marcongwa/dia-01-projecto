import React from 'react';
import ReactMarkdown from 'react-markdown';
import { Download, ArrowLeft, FileText, Printer } from 'lucide-react';

interface ProjectPreviewProps {
  content: string;
  onBack: () => void;
  title: string;
}

const ProjectPreview: React.FC<ProjectPreviewProps> = ({ content, onBack, title }) => {
  
  const handlePrintPDF = () => {
    window.print();
  };

  const handleDownloadWord = () => {
    // Generate a simple HTML-compatible DOC blob
    const header = `<html xmlns:o='urn:schemas-microsoft-com:office:office' 
xmlns:w='urn:schemas-microsoft-com:office:word' 
xmlns='http://www.w3.org/TR/REC-html40'>
<head><meta charset='utf-8'><title>${title}</title></head><body>`;
    
    // We need to render markdown to HTML string for the blob. 
    // For simplicity in this environment, we will strip markdown symbols roughly or wrap in a pre 
    // But a better approach without external heavy libs is to construct basic HTML.
    // Since we are using ReactMarkdown for display, we can't easily capture its HTML output string without a ref hack.
    // We will attempt to create a blob from the innerHTML of the preview container.
    
    const element = document.getElementById('document-content');
    if (element) {
      const docContent = header + element.innerHTML + "</body></html>";
      const blob = new Blob(['\ufeff', docContent], {
        type: 'application/msword'
      });
      
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${title.replace(/\s+/g, '_')}_Anteprojeto.doc`; // .doc opens in Word comfortably
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto pb-20">
      {/* Control Bar - Hidden on Print */}
      <div className="no-print sticky top-4 z-50 bg-white/90 backdrop-blur-md shadow-md rounded-xl p-4 mb-8 border border-gray-200 flex justify-between items-center">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 font-medium px-3 py-2 rounded-lg hover:bg-gray-100 transition"
        >
          <ArrowLeft className="w-5 h-5" />
          Voltar
        </button>

        <div className="flex gap-3">
          <button 
            onClick={handleDownloadWord}
            className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-lg hover:bg-blue-700 shadow-md transition font-medium"
          >
            <FileText className="w-5 h-5" />
            Download Word
          </button>
          <button 
            onClick={handlePrintPDF}
            className="flex items-center gap-2 bg-slate-800 text-white px-5 py-2.5 rounded-lg hover:bg-slate-900 shadow-md transition font-medium"
          >
            <Printer className="w-5 h-5" />
            Salvar PDF
          </button>
        </div>
      </div>

      {/* Document Content */}
      <div className="bg-white shadow-2xl p-12 md:p-20 min-h-screen text-gray-900 document-font" id="document-content">
        
        {/* Cover Page Simulation */}
        <div className="text-center mb-24 border-b-2 border-gray-100 pb-12">
           <h1 className="text-4xl font-bold uppercase tracking-wider mb-6">{title}</h1>
           <p className="text-xl text-gray-600 italic">Anteprojeto de Pesquisa Científica</p>
           <div className="mt-12 text-sm text-gray-500">
             <p>Gerado automaticamente por Academic Architect</p>
             <p>{new Date().toLocaleDateString()}</p>
           </div>
        </div>

        {/* Content Render */}
        <div className="prose prose-slate max-w-none prose-headings:font-serif prose-headings:font-bold prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4 prose-h2:border-l-4 prose-h2:border-blue-800 prose-h2:pl-4 prose-p:text-justify prose-p:leading-relaxed prose-li:ml-4">
          <ReactMarkdown
            components={{
              table: ({node, ...props}) => <table className="min-w-full border-collapse border border-gray-300 my-4" {...props} />,
              thead: ({node, ...props}) => <thead className="bg-gray-100" {...props} />,
              th: ({node, ...props}) => <th className="border border-gray-300 px-4 py-2 text-left font-semibold" {...props} />,
              td: ({node, ...props}) => <td className="border border-gray-300 px-4 py-2" {...props} />,
            }}
          >
            {content}
          </ReactMarkdown>
        </div>
      </div>
    </div>
  );
};

export default ProjectPreview;
