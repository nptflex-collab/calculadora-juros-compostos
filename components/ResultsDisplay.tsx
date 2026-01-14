
import React from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { CalculationResult, EvolutionData } from '../types';
import { formatCurrency } from '../utils/formatters';

interface ResultsDisplayProps {
  result: CalculationResult;
}

const COLORS = ['#6b7280', '#2b6cb0']; // Gray for invested, Blue for interest

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ result }) => {
  const { finalAmount, totalInvested, totalInterest, timeInYears, evolution, calculationType, monthlyContribution } = result;

  const pieData = [
    { name: 'Valor Investido', value: totalInvested },
    { name: 'Total em Juros', value: totalInterest },
  ];
  
  const powerOfJuros = totalInvested > 0 ? (totalInterest / totalInvested) * 100 : 0;

  const chartData = evolution.map(item => ({
    name: `Ano ${item.year}`,
    'Total Acumulado': item.finalBalance,
    'Valor Investido': item.totalInvested,
    'Total em Juros': item.totalInterest,
    'Meta R$ 1 Milhão': 1000000,
  }));
  
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-4 border rounded shadow-lg">
          <p className="font-bold">{label}</p>
          {payload.map((pld: any) => (
             pld.dataKey !== 'Meta R$ 1 Milhão' &&
            <p key={pld.dataKey} style={{ color: pld.color }}>
              {`${pld.name}: ${formatCurrency(pld.value)}`}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div id="results" className="mt-10 space-y-10">
      {/* --- Summary --- */}
      <div className="bg-white p-6 sm:p-8 rounded-lg shadow-lg border border-gray-200">
        <h2 className="text-2xl font-bold text-brand-text border-b-2 border-brand-primary pb-2 mb-6">
          Resultado da Simulação
        </h2>
        <div className="text-center bg-brand-light p-6 rounded-lg">
          <p className="text-2xl font-bold text-brand-primary">
            {calculationType === 'CALCULATE_TIME' ? `Você atingirá R$ 1 milhão em ${timeInYears} anos!` : `Você precisa investir ${formatCurrency(monthlyContribution || 0)} por mês!`}
          </p>
          <p className="text-gray-600 mt-2">
            {calculationType === 'CALCULATE_TIME' ? `Tempo necessário: ${timeInYears} anos` : `Para atingir R$ 1 milhão em ${timeInYears} anos.`}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          <div className="p-4 rounded-lg bg-brand-primary text-white text-center shadow">
            <p className="text-sm opacity-90">Valor total final</p>
            <p className="text-2xl font-bold">{formatCurrency(finalAmount)}</p>
          </div>
          <div className="p-4 rounded-lg bg-white border border-gray-200 text-center shadow">
            <p className="text-sm text-gray-500">Valor total investido</p>
            <p className="text-2xl font-bold text-gray-800">{formatCurrency(totalInvested)}</p>
          </div>
          <div className="p-4 rounded-lg bg-white border border-gray-200 text-center shadow">
            <p className="text-sm text-gray-500">Total em juros</p>
            <p className="text-2xl font-bold text-gray-800">{formatCurrency(totalInterest)}</p>
          </div>
        </div>
        <div className="mt-6 bg-yellow-50 border-l-4 border-yellow-400 text-yellow-700 p-4 rounded-md">
            <h4 className="font-bold">Considerações Importantes:</h4>
            <ul className="list-disc list-inside text-sm mt-2">
                <li>Este cálculo não considera Imposto de Renda sobre rendimentos.</li>
                <li>A inflação pode reduzir o poder de compra do valor final.</li>
                <li>Rentabilidades podem variar ao longo do tempo.</li>
            </ul>
        </div>
      </div>

      {/* --- Composition Chart --- */}
      <div className="bg-white p-6 sm:p-8 rounded-lg shadow-lg border border-gray-200">
        <h2 className="text-2xl font-bold text-brand-text border-b-2 border-brand-primary pb-2 mb-6">
          Composição do Primeiro Milhão
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div style={{ width: '100%', height: 300 }}>
                <ResponsiveContainer>
                    <PieChart>
                        <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={60} outerRadius={100} fill="#8884d8" paddingAngle={5}>
                            {pieData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                        </Pie>
                         <Tooltip formatter={(value: number) => formatCurrency(value)} />
                    </PieChart>
                </ResponsiveContainer>
            </div>
            <div className="space-y-4">
                <div className="p-4 border rounded-lg flex items-center">
                    <div className="w-4 h-4 rounded-full bg-gray-500 mr-3"></div>
                    <div>
                        <p className="font-bold">Valor Investido</p>
                        <p className="text-xl">{formatCurrency(totalInvested)}</p>
                        <p className="text-sm text-gray-500">{((totalInvested/finalAmount)*100).toFixed(1)}% do total</p>
                    </div>
                </div>
                <div className="p-4 border rounded-lg flex items-center bg-blue-50 border-blue-200">
                    <div className="w-4 h-4 rounded-full bg-brand-primary mr-3"></div>
                    <div>
                        <p className="font-bold">Total em Juros</p>
                        <p className="text-xl">{formatCurrency(totalInterest)}</p>
                        <p className="text-sm text-gray-500">{((totalInterest/finalAmount)*100).toFixed(1)}% do total</p>
                    </div>
                </div>
                 <div className="p-4 border rounded-lg bg-green-50 border-green-200 text-center">
                    <p className="font-bold">Poder dos Juros Compostos</p>
                    <p className="text-3xl font-bold text-green-600">{powerOfJuros.toFixed(0)}%</p>
                    <p className="text-sm text-gray-500">mais em rendimentos do que investido</p>
                </div>
            </div>
        </div>
      </div>

      {/* --- Evolution Chart --- */}
      <div className="bg-white p-6 sm:p-8 rounded-lg shadow-lg border border-gray-200">
        <h2 className="text-2xl font-bold text-brand-text border-b-2 border-brand-primary pb-2 mb-6">
          Evolução no Tempo
        </h2>
        <div style={{ width: '100%', height: 400 }}>
            <ResponsiveContainer>
                <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis tickFormatter={(value: number) => new Intl.NumberFormat('pt-BR', { notation: 'compact', compactDisplay: 'short' }).format(value)} />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend />
                    <Line type="monotone" dataKey="Total Acumulado" stroke="#2b6cb0" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 8 }} />
                    <Line type="monotone" dataKey="Valor Investido" stroke="#6b7280" strokeWidth={2} />
                    <Line type="monotone" dataKey="Total em Juros" stroke="#f5b800" strokeWidth={2} />
                    <Line type="monotone" dataKey="Meta R$ 1 Milhão" stroke="#a0aec0" strokeDasharray="5 5" dot={false} />
                </LineChart>
            </ResponsiveContainer>
        </div>
      </div>

      {/* --- Detailed Table --- */}
      <div className="bg-white p-6 sm:p-8 rounded-lg shadow-lg border border-gray-200">
        <h2 className="text-2xl font-bold text-brand-text border-b-2 border-brand-primary pb-2 mb-6">
          Detalhamento Anual
        </h2>
        <div className="overflow-x-auto max-h-96">
            <table className="w-full text-left">
                <thead className="bg-gray-100 sticky top-0">
                    <tr>
                        <th className="p-3 font-semibold">Ano</th>
                        <th className="p-3 font-semibold">Investimento Anual</th>
                        <th className="p-3 font-semibold">Juros do Ano</th>
                        <th className="p-3 font-semibold">Total Investido</th>
                        <th className="p-3 font-semibold">Total Juros</th>
                        <th className="p-3 font-semibold">Total Acumulado</th>
                    </tr>
                </thead>
                <tbody>
                    {evolution.map((item, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50">
                            <td className="p-3">{item.year}</td>
                            <td className="p-3">{formatCurrency(item.annualInvestment)}</td>
                            <td className="p-3">{formatCurrency(item.annualInterest)}</td>
                            <td className="p-3">{formatCurrency(item.totalInvested)}</td>
                            <td className="p-3">{formatCurrency(item.totalInterest)}</td>
                            <td className="p-3 font-bold">{formatCurrency(item.finalBalance)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
      </div>
    </div>
  );
};

export default ResultsDisplay;
