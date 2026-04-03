import React, { useState, useEffect } from 'react';
import { Calendar, TrendingUp, CheckSquare, Clock, BookOpen, Target, AlertCircle, Award } from 'lucide-react';
import PlanejamentoFases from './PlanejamentoFases'


export default function App() {
  const [activeTab, setActiveTab] = useState('fases');
  const [faseDetalhe, setFaseDetalhe] = useState(null); // NOVO: Controle da aba de detalhe
  
  // Persistência simples na memória do componente para os checks
  const [checkedItems, setCheckedItems] = useState({});

  const toggleCheck = (id) => {
    setCheckedItems(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const menuItems = [
    { id: 'fases', label: 'Fases & Cronograma', icon: <Calendar size={18} /> },
    { id: 'escada', label: 'Escada de TI', icon: <TrendingUp size={18} /> },
    { id: 'checklist', label: 'Checklist Quente', icon: <CheckSquare size={18} /> },
    { id: 'estrategia', label: 'Estratégia 10h/sem', icon: <Clock size={18} /> },
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* Header */}
        <header className="bg-gradient-to-r from-blue-900 to-indigo-800 rounded-2xl p-6 md:p-8 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-3">
              <Award className="text-yellow-400" size={32} />
              Projeto Aprovação TI Bancária
            </h1>
            <p className="mt-2 text-blue-100 max-w-2xl">
              Mentor Elite Cesgranrio | Foco: Caixa Econômica / Banco do Brasil (Técnico Bancário - TI) <br/>
              <span className="font-semibold text-white">Prazo: 2 Anos | Ritmo: 10h/semana | Início: Zero</span>
            </p>
          </div>
          <div className="mt-4 md:mt-0 bg-white/10 p-4 rounded-xl backdrop-blur-sm border border-white/20 text-center">
            <div className="text-sm text-blue-200 uppercase tracking-wide font-semibold">Peso da Prova</div>
            <div className="text-2xl font-bold">50% TI</div>
            <div className="text-xs mt-1">30 de 60 pontos</div>
          </div>
        </header>

        {/* Navigation */}
        <div className="flex flex-wrap gap-2 md:gap-4 bg-white p-2 rounded-xl shadow-sm border border-gray-100">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setFaseDetalhe(null); // NOVO: Reseta o detalhe ao trocar de aba no menu
              }}
              className={`flex items-center gap-2 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                activeTab === item.id
                  ? 'bg-blue-100 text-blue-800 shadow-sm'
                  : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <main className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8 min-h-[500px]">
          {activeTab === 'fases' && !faseDetalhe && <TabFases onAbrirDetalhe={setFaseDetalhe} />}
          {activeTab === 'fases' && faseDetalhe && <PlanejamentoFases faseId={faseDetalhe} onVoltar={() => setFaseDetalhe(null)} />}
          {activeTab === 'escada' && <TabEscadaTI />}
          {activeTab === 'checklist' && <TabChecklist checkedItems={checkedItems} toggleCheck={toggleCheck} />}
          {activeTab === 'estrategia' && <TabEstrategia />}
        </main>
      </div>
    </div>
  );
}

// --- TAB COMPONENTS ---

function TabFases({ onAbrirDetalhe }) {
  const fases = [
    {
      meses: "Mês 1 a 6",
      titulo: "Construção de Base Sólida",
      foco: "Fundamentos que não mudam e que seguram a nota. Como você está começando do zero, a pressa é inimiga.",
      acoes: [
        "Lógica de Programação, Algoritmos e Estrutura de Dados (Pilhas, Filas, Árvores).",
        "Fundamentos de Java (POO) e Banco de Dados Relacional (Conceitos e SQL Básico).",
        "Português: Sintaxe, Concordância e Interpretação.",
        "Matemática: Juros Simples e Compostos."
      ],
      color: "border-blue-500",
      bg: "bg-blue-50"
    },
    {
      meses: "Mês 7 a 12",
      titulo: "Consolidação e Primeiras Questões",
      foco: "Expansão para linguagens secundárias e legislações chaves. Início de resolução de provas antigas.",
      acoes: [
        "Python (Foco em sintaxe básica e bibliotecas de dados: Pandas, NumPy).",
        "Desenvolvimento Web: APIs REST, HTML/CSS básico, HTTP.",
        "Engenharia de Software (UML básica e Requisitos).",
        "Ética: LGPD e Lei de Lavagem de Dinheiro (estudo seco da lei)."
      ],
      color: "border-indigo-500",
      bg: "bg-indigo-50"
    },
    {
      meses: "Mês 13 a 18",
      titulo: "Aprofundamento e Estudo Reverso",
      foco: "Transição do foco teórico para o prático. 70% Questões / 30% Teoria.",
      acoes: [
        "Arquitetura de Software (Microsserviços, MVC) e Cloud Computing.",
        "Agilidade (Scrum, Kanban) e DevSecOps.",
        "Comportamentos Digitais (Liderança, Design Thinking).",
        "Estudo reverso: Fazer questões da Cesgranrio e estudar os erros. Foco total em Java/Spring e Python."
      ],
      color: "border-purple-500",
      bg: "bg-purple-50"
    },
    {
      meses: "Mês 19 a 24",
      titulo: "Lapidação, Decoreba e Simulados",
      foco: "Velocidade de prova, retenção de decorebas e ajuste fino.",
      acoes: [
        "Frameworks de Governança (ITIL 4, COBIT 2019) - puramente decoreba para reta final.",
        "Simulados completos aos domingos (cronometrados).",
        "Revisão massiva de pontos fracos baseados nos erros dos simulados.",
        "Estatística: Revisão de Probabilidade e Medidas de Dispersão."
      ],
      color: "border-green-500",
      bg: "bg-green-50"
    }
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800">A Jornada de 2 Anos</h2>
        <p className="text-gray-600 mt-2">Dividimos os 24 meses em 4 ciclos de 6 meses. O objetivo é evitar a sobrecarga cognitiva e garantir que o conhecimento sedimente.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {fases.map((fase, i) => (
          <div key={i} className={`p-6 rounded-xl border-l-4 shadow-sm bg-white ${fase.color} border-t border-r border-b border-gray-100 relative overflow-hidden group`}>
            <div className={`absolute top-0 right-0 px-3 py-1 rounded-bl-lg text-xs font-bold text-gray-700 ${fase.bg}`}>
              Fase {i + 1}
            </div>
            <h3 className="text-lg font-bold text-gray-800 mt-2">{fase.meses}</h3>
            <h4 className="text-md font-semibold text-gray-700 mt-1 mb-3">{fase.titulo}</h4>
            <p className="text-sm text-gray-600 mb-4 italic">"{fase.foco}"</p>
            <ul className="space-y-2">
              {fase.acoes.map((acao, idx) => (
                <li key={idx} className="text-sm text-gray-700 flex items-start gap-2">
                  <div className="min-w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5"></div>
                  {acao}
                </li>
              ))}
            </ul>
            
            {/* NOVO: Botão para abrir o planejamento detalhado */}
            <button
              onClick={() => onAbrirDetalhe(i + 1)}
              className="mt-6 w-full py-2.5 bg-white border border-gray-200 text-gray-700 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 transition-all hover:bg-gray-50 hover:border-blue-300 hover:text-blue-700 group-hover:shadow-sm"
            >
              Ver Planejamento Semanal
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function TabEscadaTI() {
  const steps = [
    {
      level: "Nível 1: Alicerce (Meses 1-4)",
      desc: "Sem isso, o resto desmorona.",
      items: ["Lógica de Programação", "Algoritmos (Busca/Ordenação)", "Estrutura de Dados Básica", "Arquitetura de Computadores (Básico)"]
    },
    {
      level: "Nível 2: O Coração da Prova (Meses 5-10)",
      desc: "Onde a Cesgranrio tira a maior parte das questões de código.",
      items: ["Java SE (Forte em POO)", "Banco de Dados (Modelagem e SQL)", "Python (Sintaxe e Data Science Básica)"]
    },
    {
      level: "Nível 3: O Mundo Web (Meses 11-16)",
      desc: "Conectando sistemas e metodologias modernas.",
      items: ["Padrões REST / APIs / HTTP", "Microsserviços", "Agilidade (Scrum/Kanban)", "Engenharia de Software (Requisitos/UML)"]
    },
    {
      level: "Nível 4: Avançado e Decoreba (Meses 17-24)",
      desc: "Diferenciais para estar entre os primeiros.",
      items: ["Frameworks JS (Angular/React)", "Cloud e DevSecOps", "Governança (ITIL/COBIT)", "Qualidade e Testes de Software"]
    }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800">A Escada de Evolução em TI</h2>
        <p className="text-gray-600 mt-2">Tecnologia da Informação representa 50% da sua nota. Como você está começando do zero, a ordem de aprendizado é fundamental. Não estude React antes de entender Lógica. Siga a escada.</p>
      </div>

      <div className="relative border-l-2 border-blue-200 ml-4 md:ml-8 space-y-10 py-4">
        {steps.map((step, idx) => (
          <div key={idx} className="relative pl-8 md:pl-12">
            <div className="absolute -left-[21px] bg-white border-4 border-blue-500 text-blue-700 w-10 h-10 rounded-full flex items-center justify-center font-bold shadow-md">
              {idx + 1}
            </div>
            <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-lg font-bold text-gray-800">{step.level}</h3>
              <p className="text-sm text-gray-500 mb-4">{step.desc}</p>
              <div className="flex flex-wrap gap-2">
                {step.items.map((item, i) => (
                  <span key={i} className="px-3 py-1 bg-blue-50 text-blue-700 rounded-md text-xs font-semibold border border-blue-100">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TabChecklist({ checkedItems, toggleCheck }) {
  // Dados baseados na recorrência estatística da Cesgranrio
  const materias = [
    {
      area: "TI - Linguagens e Bancos (Peso GIGANTE)",
      itens: [
        { id: 'ti1', text: 'Java: POO, Herança, Polimorfismo, Exceções', priority: 'Alta' },
        { id: 'ti2', text: 'Python: Bibliotecas Pandas e NumPy', priority: 'Alta' },
        { id: 'ti3', text: 'SQL: Comandos DML (Select, Insert) e Joins', priority: 'Alta' },
        { id: 'ti4', text: 'Algoritmos: Busca Binária e Bubble Sort', priority: 'Média' },
        { id: 'ti5', text: 'Angular / TypeScript (Conceitos Iniciais)', priority: 'Média' },
      ]
    },
    {
      area: "TI - Engenharia, Web e Ágil (Peso Alto)",
      itens: [
        { id: 'ti6', text: 'Arquitetura: Microsserviços vs Monolito', priority: 'Alta' },
        { id: 'ti7', text: 'Padrão REST e Verbos HTTP (GET, POST, etc)', priority: 'Alta' },
        { id: 'ti8', text: 'Scrum: Cerimônias e Papéis', priority: 'Alta' },
        { id: 'ti9', text: 'UML: Diagrama de Casos de Uso e Classes', priority: 'Média' },
        { id: 'ti10', text: 'ITIL v4 e COBIT 2019 (Conceitos)', priority: 'Média' },
      ]
    },
    {
      area: "Conhecimentos Básicos (Peso Médio/Alto)",
      itens: [
        { id: 'cb1', text: 'Ética: LGPD (Princípios e Bases Legais)', priority: 'Alta' },
        { id: 'cb2', text: 'Ética: Lei de Lavagem de Dinheiro', priority: 'Alta' },
        { id: 'cb3', text: 'Português: Compreensão Textual e Coesão', priority: 'Alta' },
        { id: 'cb4', text: 'Português: Crase, Concordância e Pontuação', priority: 'Alta' },
        { id: 'cb5', text: 'Mat Fin: Juros Compostos e Tabela Price/SAC', priority: 'Média' },
        { id: 'cb6', text: 'Estatística: Medidas de Tendência (Média, Moda)', priority: 'Baixa' },
        { id: 'cb7', text: 'Comp. Digitais: Design Thinking e Mindset', priority: 'Baixa' },
      ]
    }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="mb-6 flex justify-between items-start">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Checklist "Padrão Cesgranrio"</h2>
          <p className="text-gray-600 mt-2">A regra de Pareto (80/20). Foque em fechar os temas de prioridade "Alta" antes de sequer olhar para os de prioridade "Baixa".</p>
        </div>
        <div className="hidden md:flex gap-2 text-xs font-semibold">
          <span className="px-2 py-1 bg-red-100 text-red-700 rounded">Alta</span>
          <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded">Média</span>
          <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded">Baixa</span>
        </div>
      </div>

      <div className="space-y-6">
        {materias.map((materia, idx) => (
          <div key={idx} className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
            <div className="bg-gray-50 px-4 py-3 border-b border-gray-200 font-bold text-gray-700">
              {materia.area}
            </div>
            <div className="divide-y divide-gray-100">
              {materia.itens.map((item) => (
                <label key={item.id} className="flex items-center p-4 hover:bg-gray-50 cursor-pointer transition-colors">
                  <div className="flex-shrink-0 mr-4">
                    <div className={`w-6 h-6 rounded border flex items-center justify-center transition-colors ${checkedItems[item.id] ? 'bg-green-500 border-green-500' : 'border-gray-300'}`}>
                      {checkedItems[item.id] && <CheckSquare size={16} className="text-white" />}
                    </div>
                  </div>
                  <div className={`flex-grow ${checkedItems[item.id] ? 'text-gray-400 line-through' : 'text-gray-700'}`}>
                    {item.text}
                  </div>
                  <div className="flex-shrink-0 ml-4">
                    <span className={`text-xs px-2 py-1 rounded font-bold uppercase tracking-wider
                      ${item.priority === 'Alta' ? 'bg-red-50 text-red-600 border border-red-100' : ''}
                      ${item.priority === 'Média' ? 'bg-yellow-50 text-yellow-600 border border-yellow-100' : ''}
                      ${item.priority === 'Baixa' ? 'bg-gray-50 text-gray-500 border border-gray-200' : ''}
                    `}>
                      {item.priority}
                    </span>
                  </div>
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TabEstrategia() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Plano Tático: 10 Horas Semanais</h2>
        <p className="text-gray-600 mt-2">Para quem tem tempo limitado (2h/dia, 5x na semana), não podemos perder tempo organizando material. Sente e estude.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
          <h3 className="font-bold text-lg mb-4 flex items-center gap-2"><Target size={20} className="text-indigo-500"/> Sugestão de Ciclo de Estudos</h3>
          <ul className="space-y-3">
            <li className="flex justify-between items-center border-b pb-2">
              <span className="font-semibold text-gray-700">Segunda (2h)</span>
              <span className="text-sm bg-blue-100 text-blue-800 px-2 py-1 rounded">TI - Teoria Base (Lógica/Java)</span>
            </li>
            <li className="flex justify-between items-center border-b pb-2">
              <span className="font-semibold text-gray-700">Terça (2h)</span>
              <span className="text-sm bg-blue-100 text-blue-800 px-2 py-1 rounded">TI - Bancos de Dados/Web</span>
            </li>
            <li className="flex justify-between items-center border-b pb-2">
              <span className="font-semibold text-gray-700">Quarta (2h)</span>
              <span className="text-sm bg-indigo-100 text-indigo-800 px-2 py-1 rounded">Português (1h) + Inglês (1h)</span>
            </li>
            <li className="flex justify-between items-center border-b pb-2">
              <span className="font-semibold text-gray-700">Quinta (2h)</span>
              <span className="text-sm bg-blue-100 text-blue-800 px-2 py-1 rounded">TI - Engenharia/Agilidade</span>
            </li>
            <li className="flex justify-between items-center pb-2">
              <span className="font-semibold text-gray-700">Sexta (2h)</span>
              <span className="text-sm bg-green-100 text-green-800 px-2 py-1 rounded">Ética/LGPD (1h) + Mat/Est (1h)</span>
            </li>
          </ul>
        </div>

        <div className="space-y-6">
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 shadow-sm">
            <h3 className="font-bold text-amber-800 text-lg mb-2 flex items-center gap-2">
              <AlertCircle size={20}/> Avisos do Mentor
            </h3>
            <ul className="text-sm text-amber-900 space-y-2 list-disc pl-4">
              <li><strong>Não programe no IDE no início.</strong> Em concursos, você lê código no papel. Estude lendo e entendendo a lógica, não só compilando.</li>
              <li><strong>Estatística é armadilha.</strong> Tem fórmulas gigantes para variância/desvio padrão que valem 1 ponto. Deixe para o final. Foque em Média, Mediana e Moda que são fáceis.</li>
              <li><strong>Revisão Ativa.</strong> Use os 15 min iniciais de cada dia para fazer 5 questões da matéria estudada na semana anterior.</li>
            </ul>
          </div>
          
          <div className="bg-gray-800 text-white rounded-xl p-6 shadow-sm text-center">
            <div className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-1">Carga Horária Ideal</div>
            <div className="text-3xl font-bold mb-2">55% do tempo para TI</div>
            <p className="text-gray-400 text-sm">Qualquer plano que dedique menos de 5h/semana para a parte específica vai te tirar das vagas.</p>
          </div>
        </div>
      </div>
    </div>
  );
}