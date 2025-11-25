import { GoogleGenAI } from "@google/genai";
import { ProjectData } from "../types";

const apiKey = process.env.API_KEY || '';

const ai = new GoogleGenAI({ apiKey });

export const generateAcademicProject = async (data: ProjectData): Promise<string> => {
  const modelId = "gemini-2.5-flash"; 

  const prompt = `
    Você é um assistente académico de elite, especializado em metodologia científica e elaboração de projetos de pesquisa rigorosos.
    
    Sua tarefa é elaborar um ANTEPROJETO DE PESQUISA completo, formal e académico com base nos dados fornecidos abaixo.
    
    DADOS DO UTILIZADOR:
    - Tema: ${data.theme}
    - Área Científica: ${data.area}
    - Instituição: ${data.institution}
    - Contexto: ${data.context}
    - População-alvo: ${data.population}
    - Justificativa Preliminar: ${data.justification}
    - Tipo de Pesquisa Preferido: ${data.researchType}
    - Prazo: ${data.timeline}

    INSTRUÇÕES CRÍTICAS:
    1. Utilize a ferramenta 'googleSearch' OBRIGATORIAMENTE para buscar referências reais, livros, artigos científicos e dados atuais para embasar a seção '10. Enquadramento Teórico' e '18. Referências Bibliográficas'.
    2. O texto deve ser escrito em Português (PT ou BR, consistente) formal, impessoal e objetivo.
    3. NÃO invente referências. Use fontes reais encontradas na busca.
    4. A saída deve ser formatada estritamente em MARKDOWN. Use títulos de nível 2 (##) para as secções numeradas.

    ESTRUTURA OBRIGATÓRIA DO ANTEPROJETO:

    ## 0. Delimitação do Problema
    Defina o recorte temático, temporal, espacial e conceptual.

    ## 1. Apresentação do Tema
    Introduza e contextualize o assunto.

    ## 2. Importância do Tema
    Justifique a relevância social, científica e académica.

    ## 3. Justificativa da Investigação
    Motivações científicas, lacunas teóricas e necessidades práticas.

    ## 4. Problema Científico
    Formule a pergunta central e sua fundamentação.

    ## 5. Objeto e Campo de Estudo
    Defina o objeto e o campo.

    ## 6. Objetivo Geral
    Um objetivo central vinculado ao problema.

    ## 7. Questões de Investigação
    3 a 5 perguntas específicas.

    ## 8. Objetivos Específicos
    Metas operacionais (verbos no infinitivo).

    ## 9. Relevância do Trabalho
    Contribuições teóricas e práticas.

    ## 10. Enquadramento Teórico
    (AQUI VOCÊ DEVE USAR O GOOGLE SEARCH)
    Escreva uma síntese teórica de 4-6 parágrafos citando autores REAIS encontrados na busca (Ex: Silva (2023) afirma que...).

    ## 11. Caracterização do Objeto de Estudo
    Descrição do fenômeno/grupo.

    ## 12. Tipo de Pesquisa
    Classificação metodológica justificada.

    ## 13. População e Amostragem
    Definição coerente com o tipo de estudo.

    ## 14. Metodologia
    Métodos, instrumentos e análise de dados.

    ## 15. Cronograma de Actividades
    Crie uma tabela Markdown com etapas e meses baseada no prazo: ${data.timeline}.

    ## 16. Estrutura do Trabalho
    Lista de capítulos propostos.

    ## 17. Índice Provisório
    Esboço do sumário.

    ## 18. Referências Bibliográficas
    (AQUI VOCÊ DEVE USAR O GOOGLE SEARCH)
    Liste as obras citadas no texto, formatadas academicamente (APA ou ABNT).
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        temperature: 0.3, // Lower temperature for more rigorous/factual output
      }
    });

    if (response.text) {
      return response.text;
    } else {
      throw new Error("O modelo não retornou texto válido.");
    }
  } catch (error) {
    console.error("Erro na geração:", error);
    throw error;
  }
};
