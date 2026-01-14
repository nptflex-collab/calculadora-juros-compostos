
import React, { useState } from 'react';
import { CalculationType, PeriodType, RateType, CalculationResult, FormData } from './types';
import { calculateCompoundInterest } from './utils/calculator';
import { formatInputCurrency } from './utils/formatters';
import Input from './components/Input';
import Button from './components/Button';
import ResultsDisplay from './components/ResultsDisplay';
import InfoSection from './components/InfoSection';

const App: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    calculationType: CalculationType.CALCULATE_TIME,
    initialValue: '1.000,00',
    monthlyValue: '1.000,00',
    rate: '10',
    rateType: RateType.ANNUAL,
    period: '10',
    periodType: PeriodType.YEARS,
  });
  
  const [result, setResult] = useState<CalculationResult | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    
    if (name === 'initialValue' || name === 'monthlyValue') {
      setFormData(prev => ({ ...prev, [name]: formatInputCurrency(value) }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    const calculationResult = calculateCompoundInterest(formData);
    setResult(calculationResult);
    setTimeout(() => {
      document.getElementById('results')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleClear = () => {
    setFormData({
      calculationType: CalculationType.CALCULATE_TIME,
      initialValue: '1.000,00',
      monthlyValue: '1.000,00',
      rate: '10',
      rateType: RateType.ANNUAL,
      period: '10',
      periodType: PeriodType.YEARS,
    });
    setResult(null);
  };

  const isCalculatingTime = formData.calculationType === CalculationType.CALCULATE_TIME;

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      <header className="bg-brand-primary shadow-md">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Simulador Rumo ao Milhão
          </h1>
          <p className="text-brand-light mt-1">
            Planeje seu futuro financeiro com a mágica dos juros compostos.
          </p>
        </div>
      </header>

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white p-6 sm:p-8 rounded-lg shadow-lg border border-gray-200">
          <h2 className="text-2xl font-bold text-brand-text border-b-2 border-brand-primary pb-2 mb-6">
            Calculadora do Primeiro Milhão
          </h2>
          <form onSubmit={handleCalculate}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col">
                <label htmlFor="calculationType" className="font-semibold mb-2 text-gray-700">Tipo de Cálculo</label>
                <select id="calculationType" name="calculationType" value={formData.calculationType} onChange={handleInputChange} className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-brand-secondary focus:border-transparent transition">
                  <option value={CalculationType.CALCULATE_TIME}>Calcular prazo para atingir R$ 1 milhão</option>
                  <option value={CalculationType.CALCULATE_CONTRIBUTION}>Calcular aporte para atingir R$ 1 milhão</option>
                </select>
              </div>

              <Input
                label="Valor inicial"
                name="initialValue"
                value={formData.initialValue}
                onChange={handleInputChange}
                prefix="R$"
                formatAsCurrency={true}
              />

              {isCalculatingTime ? (
                <Input
                  label="Valor mensal"
                  name="monthlyValue"
                  value={formData.monthlyValue}
                  onChange={handleInputChange}
                  prefix="R$"
                  formatAsCurrency={true}
                />
              ) : (
                 <div className="flex flex-col">
                  <label htmlFor="period" className="font-semibold mb-2 text-gray-700">Período</label>
                  <div className="flex">
                    <input type="number" id="period" name="period" value={formData.period} onChange={handleInputChange} className="w-full p-3 border border-gray-300 rounded-l-md focus:ring-2 focus:ring-brand-secondary focus:border-transparent transition" placeholder="0" min="1"/>
                    <select name="periodType" value={formData.periodType} onChange={handleInputChange} className="p-3 border-t border-b border-r border-gray-300 rounded-r-md bg-gray-50 focus:ring-2 focus:ring-brand-secondary focus:border-transparent transition">
                      <option value={PeriodType.YEARS}>anos</option>
                      <option value={PeriodType.MONTHS}>meses</option>
                    </select>
                  </div>
                </div>
              )}

              <div className="flex flex-col">
                <label htmlFor="rate" className="font-semibold mb-2 text-gray-700">Taxa de juros</label>
                <div className="flex">
                  <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-gray-300 bg-gray-50 text-gray-500">%</span>
                  <input type="number" step="0.01" id="rate" name="rate" value={formData.rate} onChange={handleInputChange} className="w-full p-3 border border-gray-300 focus:ring-2 focus:ring-brand-secondary focus:border-transparent transition" placeholder="0"/>
                  <select name="rateType" value={formData.rateType} onChange={handleInputChange} className="p-3 border-t border-b border-r border-gray-300 rounded-r-md bg-gray-50 focus:ring-2 focus:ring-brand-secondary focus:border-transparent transition">
                    <option value={RateType.ANNUAL}>anual</option>
                    <option value={RateType.MONTHLY}>mensal</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="mt-8 flex items-center space-x-4">
              <Button type="submit" variant="primary">Calcular</Button>
              <Button type="button" variant="secondary" onClick={handleClear}>Limpar</Button>
            </div>
          </form>
        </div>

        {result && <ResultsDisplay result={result} />}

        <InfoSection />
      </main>

       <footer className="bg-gray-800 text-white mt-12 py-6">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p>&copy; {new Date().getFullYear()} Simulador Rumo ao Milhão. Todos os direitos reservados.</p>
            <p className="text-sm text-gray-400 mt-2">Esta é uma ferramenta de simulação e não constitui recomendação de investimento.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
