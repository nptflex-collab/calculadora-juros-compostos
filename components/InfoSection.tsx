
import React from 'react';

const InfoSection: React.FC = () => {
  return (
    <div className="mt-12 text-gray-700 space-y-8">
      <div className="bg-white p-8 rounded-lg shadow-lg border border-gray-200">
        <h3 className="text-2xl font-bold text-brand-text mb-4">Como Utilizar a Calculadora Rumo ao Milhão</h3>
        <ol className="list-decimal list-inside space-y-2">
          <li><strong>Selecione o Objetivo:</strong> Escolha se deseja descobrir o <strong>prazo</strong> para alcançar R$ 1 milhão ou o <strong>aporte mensal</strong> necessário para atingir a meta em um tempo definido.</li>
          <li><strong>Informe seu Ponto de Partida:</strong> Insira o valor que você já possui investido. Se está começando agora, pode deixar como R$ 0.</li>
          <li><strong>Defina os Aportes ou o Prazo:</strong> Conforme sua escolha, informe o valor que planeja investir mensalmente ou em quantos anos deseja alcançar seu objetivo.</li>
          <li><strong>Estime a Rentabilidade:</strong> Indique a taxa de juros que espera obter em seus investimentos, seja ela anual ou mensal. Uma taxa de 8% ao ano é um bom ponto de partida para uma simulação conservadora.</li>
          <li><strong>Calcule e Analise:</strong> Clique em "Calcular" para ver uma projeção completa, com gráficos e tabelas que detalham a evolução do seu patrimônio.</li>
        </ol>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-lg shadow-lg border border-gray-200">
          <h4 className="text-xl font-bold text-brand-text mb-3">Modalidade: Calcular Prazo</h4>
          <p className="mb-4">Ideal para quem já tem um valor de aporte mensal definido e quer saber em quanto tempo alcançará o primeiro milhão. Você descobrirá:</p>
          <ul className="list-disc list-inside space-y-1 text-gray-600">
            <li>O tempo exato (anos e meses) para chegar à meta.</li>
            <li>A progressão anual do seu capital.</li>
            <li>A proporção entre o valor investido e o rendimento dos juros.</li>
          </ul>
        </div>
        <div className="bg-white p-8 rounded-lg shadow-lg border border-gray-200">
          <h4 className="text-xl font-bold text-brand-text mb-3">Modalidade: Calcular Aporte</h4>
          <p className="mb-4">Perfeita para quem tem um prazo em mente (como a aposentadoria) e precisa saber quanto economizar todo mês. Você descobrirá:</p>
          <ul className="list-disc list-inside space-y-1 text-gray-600">
            <li>O valor exato do aporte mensal necessário.</li>
            <li>A viabilidade da meta com base na sua renda.</li>
            <li>Como ajustar seu orçamento para alcançar o objetivo.</li>
          </ul>
        </div>
      </div>
      
      <div className="bg-white p-8 rounded-lg shadow-lg border border-gray-200">
        <h3 className="text-2xl font-bold text-brand-text mb-4">Aviso Importante: Busque Orientação Profissional</h3>
        <p>
          Nossa calculadora é uma poderosa ferramenta para simulações e planejamento inicial. Contudo, ela não substitui a análise de um profissional qualificado. O cenário financeiro de cada pessoa é único e envolve variáveis como perfil de risco, inflação, impostos e diversificação.
        </p>
        <p className="mt-2">
          Para uma estratégia de investimentos robusta e personalizada, considere consultar um planejador financeiro ou um consultor de investimentos. Eles poderão te ajudar a tomar as melhores decisões, alinhadas com seus objetivos de vida e sua realidade financeira.
        </p>
      </div>
    </div>
  );
};

export default InfoSection;
