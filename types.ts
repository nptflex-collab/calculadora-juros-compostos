
export enum CalculationType {
  CALCULATE_TIME = 'CALCULATE_TIME',
  CALCULATE_CONTRIBUTION = 'CALCULATE_CONTRIBUTION',
}

export enum RateType {
  ANNUAL = 'ANNUAL',
  MONTHLY = 'MONTHLY',
}

export enum PeriodType {
  YEARS = 'YEARS',
  MONTHS = 'MONTHS',
}

export interface FormData {
  calculationType: CalculationType;
  initialValue: string;
  monthlyValue: string;
  rate: string;
  rateType: RateType;
  period: string;
  periodType: PeriodType;
}

export interface EvolutionData {
  year: number;
  initialBalance: number;
  annualInvestment: number;
  annualInterest: number;
  finalBalance: number;
  totalInvested: number;
  totalInterest: number;
}

export interface CalculationResult {
  finalAmount: number;
  totalInvested: number;
  totalInterest: number;
  timeInYears: number;
  timeInMonths: number;
  monthlyContribution: number | null;
  evolution: EvolutionData[];
  calculationType: CalculationType;
}
