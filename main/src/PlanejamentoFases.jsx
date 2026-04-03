import React from 'react';
import { ArrowLeft, CalendarDays, BookOpen, Target, CheckCircle2 } from 'lucide-react';

export default function PlanejamentoFases({ faseId, onVoltar }) {
  
  // Banco de dados do planejamento baseado no edital e carga horária (2h/dia - 5x semana)
  const dadosFases = {
    1: {
      titulo: "Fase 1: Construção de Base Sólida",
      meses: "Meses 1 a 6",
      objetivo: "Construir o alicerce em Lógica, Banco de Dados e nas básicas de maior peso.",
      semana: [
        { dia: "Segunda-feira", materia: "Lógica e Estrutura de Dados", horas: "2h", tipo: "TI" },
        { dia: "Terça-feira", materia: "Java SE (POO e Fundamentos)", horas: "2h", tipo: "TI" },
        { dia: "Quarta-feira", materia: "Bancos de Dados Relacionais (SQL)", horas: "2h", tipo: "TI" },
        { dia: "Quinta-feira", materia: "Língua Portuguesa", horas: "2h", tipo: "Básica" },
        { dia: "Sexta-feira", materia: "Matemática Financeira", horas: "2h", tipo: "Básica" },
      ],
      conteudoProgramatico: [
        "Estrutura de dados: busca sequencial/binária, ordenação (bubble, selection, insertion), listas, pilhas, filas.",
        "Arquitetura básica de computadores, armazenamento, base binária.",
        "Java SE 21: Classes, objetos, herança, polimorfismo, interfaces.",
        "BD: Modelagem entidade-relacionamento, modelo relacional, Linguagem SQL (DML e DDL).",
        "Português: Compreensão de textos, coesão/coerência, sintaxe, concordância.",
        "Matemática: Juros simples/compostos, sistemas de amortização (SAC/PRICE)."
      ]
    },
    2: {
      titulo: "Fase 2: Consolidação e Primeiras Questões",
      meses: "Meses 7 a 12",
      objetivo: "Expandir o arsenal tecnológico para Python e Web, e memorizar legislações chave.",
      semana: [
        { dia: "Segunda-feira", materia: "Python e Bibliotecas de Dados", horas: "2h", tipo: "TI" },
        { dia: "Terça-feira", materia: "Desenvolvimento Web (REST, APIs)", horas: "2h", tipo: "TI" },
        { dia: "Quarta-feira", materia: "Engenharia de Software", horas: "2h", tipo: "TI" },
        { dia: "Quinta-feira", materia: "Ética, LGPD e Lavagem de Dinheiro", horas: "2h", tipo: "Básica" },
        { dia: "Sexta-feira", materia: "Língua Inglesa + Revisão de Java", horas: "2h", tipo: "Mista" },
      ],
      conteudoProgramatico: [
        "Python 3.9: Sintaxe, Pandas, NumPy, Scikit-learn.",
        "Dev Web: Padrões REST, HTTP status code, XML, JSON.",
        "Eng. Software: Processo Unificado, Análise orientada a objetos, UML (Casos de uso, classes).",
        "Ética: Lei 9.613/98 (Lavagem de Dinheiro), LGPD (Lei 13.709/18).",
        "Ética: Sigilo Bancário, Princípios do Art. 37 da CF.",
        "Inglês: Vocabulário fundamental e gramática para leitura."
      ]
    },
    3: {
      titulo: "Fase 3: Aprofundamento e Estudo Reverso",
      meses: "Meses 13 a 18",
      objetivo: "Conectar os sistemas através de arquitetura moderna e focar em resolução massiva de questões.",
      semana: [
        { dia: "Segunda-feira", materia: "Arquitetura de Software e Cloud", horas: "2h", tipo: "TI" },
        { dia: "Terça-feira", materia: "Agilidade e DevSecOps", horas: "2h", tipo: "TI" },
        { dia: "Quarta-feira", materia: "Comportamentos Digitais", horas: "2h", tipo: "Básica" },
        { dia: "Quinta-feira", materia: "Estudo Reverso (Questões TI: Java/Python)", horas: "2h", tipo: "Prática" },
        { dia: "Sexta-feira", materia: "Estudo Reverso (Questões Gerais)", horas: "2h", tipo: "Prática" },
      ],
      conteudoProgramatico: [
        "Arquitetura: MVC, SOA, Microsserviços, Nuvem pública/privada.",
        "Agilidade: Scrum, Kanban, Lean IT, Integração e Deploy Contínuo (CI/CD), DevSecOps.",
        "Comportamentos Digitais: Design Thinking, Mindset de crescimento, Metodologias Ágeis.",
        "Resolução de Questões Cesgranrio: Mapeamento de pegadinhas frequentes em código Java e Python.",
        "Testes de Software: TDD, Testes de unidade, integração, aceitação."
      ]
    },
    4: {
      titulo: "Fase 4: Lapidação, Decoreba e Simulados",
      meses: "Meses 19 a 24",
      objetivo: "Memorização de frameworks teóricos, velocidade de prova e aparar arestas em Estatística.",
      semana: [
        { dia: "Segunda-feira", materia: "Governança de TI (ITIL / COBIT)", horas: "2h", tipo: "TI" },
        { dia: "Terça-feira", materia: "Estatística e Probabilidade", horas: "2h", tipo: "Básica" },
        { dia: "Quarta-feira", materia: "Revisão Geral e Atualidades Financeiras", horas: "2h", tipo: "Revisão" },
        { dia: "Quinta-feira", materia: "Simulado Parcial (Só TI)", horas: "2h", tipo: "Prática" },
        { dia: "Sexta-feira", materia: "Correção de Simulado e Fechamento", horas: "2h", tipo: "Prática" },
      ],
      conteudoProgramatico: [
        "Governança: ITIL v.4 e COBIT 2019 (Decoreba de processos e domínios).",
        "Probabilidade e Estatística: Média, moda, mediana, desvio padrão, probabilidade condicional.",
        "Atualidades do Mercado Financeiro (Temas do ano da prova).",
        "Qualidade de Software: CMMI / MPS-BR.",
        "Treinamento de tempo de prova e gestão de ansiedade (Simulados Cronometrados)."
      ]
    }
  };

  const faseAtual = dadosFases[faseId];

  if (!faseAtual) return null;

  return (
    <div className="animate-in slide-in-from-right-8 duration-300">
      {/* Header do Detalhe */}
      <button 
        onClick={onVoltar}
        className="flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-6 font-medium transition-colors"
      >
        <ArrowLeft size={18} />
        Voltar para Fases
      </button>

      <div className="bg-gradient-to-r from-slate-800 to-slate-700 rounded-xl p-6 text-white shadow-md mb-8">
        <div className="inline-block px-3 py-1 bg-white/20 rounded-full text-xs font-bold tracking-wider uppercase mb-3">
          {faseAtual.meses}
        </div>
        <h2 className="text-2xl font-bold mb-2">{faseAtual.titulo}</h2>
        <p className="text-slate-300">{faseAtual.objetivo}</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Coluna Esquerda: Rotina Semanal */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2 border-b pb-2">
            <CalendarDays size={20} className="text-blue-600" />
            Rotina Semanal Padrão
          </h3>
          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
            {faseAtual.semana.map((dia, idx) => (
              <div key={idx} className="flex items-center p-3 sm:p-4 border-b border-gray-100 last:border-0 hover:bg-slate-50 transition-colors">
                <div className="w-24 font-bold text-sm text-gray-700">{dia.dia}</div>
                <div className="flex-1 px-3">
                  <div className="text-sm font-medium text-gray-900">{dia.materia}</div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-xs px-2 py-1 rounded font-semibold ${
                    dia.tipo === 'TI' ? 'bg-blue-100 text-blue-800' :
                    dia.tipo === 'Básica' ? 'bg-emerald-100 text-emerald-800' :
                    dia.tipo === 'Prática' ? 'bg-purple-100 text-purple-800' :
                    'bg-amber-100 text-amber-800'
                  }`}>
                    {dia.tipo}
                  </span>
                  <span className="text-xs font-bold text-gray-500 bg-gray-100 px-2 py-1 rounded">
                    {dia.horas}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Coluna Direita: Conteúdo Programático Alvo */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2 border-b pb-2">
            <Target size={20} className="text-rose-600" />
            Metas do Edital (Semestre)
          </h3>
          <div className="bg-amber-50/50 border border-amber-100 rounded-xl p-5 shadow-sm">
            <p className="text-xs text-amber-800 mb-4 font-medium uppercase tracking-wide">
              Distribua estes tópicos ao longo das 24 semanas desta fase:
            </p>
            <ul className="space-y-3">
              {faseAtual.conteudoProgramatico.map((item, idx) => (
                <li key={idx} className="flex gap-3 text-sm text-gray-700">
                  <CheckCircle2 size={18} className="text-amber-500 flex-shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}