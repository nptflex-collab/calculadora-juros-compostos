
import { FormData, CalculationResult, CalculationType, PeriodType, RateType, EvolutionData } from '../types';

const GOAL_AMOUNT = 1000000;

const parseValue = (value: string): number => {
  if (typeof value !== 'string' || value === '') return 0;
  // Remove thousand separators
  const cleanedValue = value.replace(/\./g, '');
  // Replace decimal comma with a period
  const parsableValue = cleanedValue.replace(',', '.');
  // Parse as float
  return parseFloat(parsableValue) || 0;
};

export const calculateCompoundInterest = (formData: FormData): CalculationResult => {
  const {
    calculationType,
    initialValue,
    monthlyValue,
    rate,
    rateType,
    period,
    periodType,
  } = formData;

  const pv = parseValue(initialValue);
  const rawRate = parseValue(rate) / 100;

  const monthlyRate = rateType === RateType.ANNUAL
    ? Math.pow(1 + rawRate, 1 / 12) - 1
    : rawRate;

  if (calculationType === CalculationType.CALCULATE_TIME) {
    return calculateTime(pv, parseValue(monthlyValue), monthlyRate);
  } else {
    const totalMonths = periodType === PeriodType.YEARS
      ? parseValue(period) * 12
      : parseValue(period);
    return calculateContribution(pv, totalMonths, monthlyRate);
  }
};

const calculateTime = (pv: number, pmt: number, monthlyRate: number): CalculationResult => {
  let balance = pv;
  let totalInvested = pv;
  let totalInterest = 0;
  let months = 0;
  const evolution: EvolutionData[] = [];
  let prevYearBalance = pv;
  let prevTotalInterest = 0;

  if (pmt <= 0 && pv < GOAL_AMOUNT) { // Avoid infinite loop if no monthly contribution and initial value is below goal
     return {
        finalAmount: pv,
        totalInvested: pv,
        totalInterest: 0,
        timeInYears: Infinity,
        timeInMonths: Infinity,
        monthlyContribution: pmt,
        evolution: [],
        calculationType: CalculationType.CALCULATE_TIME,
      };
  }
  
  while (balance < GOAL_AMOUNT) {
    const interest = balance * monthlyRate;
    balance += interest + pmt;
    totalInterest += interest;
    totalInvested += pmt;
    months++;
    
    if (months % 12 === 0) {
      const year = months / 12;
      const annualInvestment = (totalInvested - (evolution.length > 0 ? evolution[evolution.length - 1].totalInvested : pv));
      const annualInterest = totalInterest - prevTotalInterest;
      
      evolution.push({
        year,
        initialBalance: prevYearBalance,
        annualInvestment,
        annualInterest,
        finalBalance: balance,
        totalInvested: totalInvested,
        totalInterest: totalInterest,
      });
      prevYearBalance = balance;
      prevTotalInterest = totalInterest;
    }
    
    if (months > 1200) break; // Safety break after 100 years
  }

  // Add final partial year if necessary
  if (months % 12 !== 0 && months < 1200) {
    const year = Math.ceil(months / 12);
    const annualInvestment = (totalInvested - (evolution.length > 0 ? evolution[evolution.length - 1].totalInvested : pv));
    const annualInterest = totalInterest - prevTotalInterest;

    evolution.push({
        year,
        initialBalance: prevYearBalance,
        annualInvestment,
        annualInterest,
        finalBalance: balance,
        totalInvested: totalInvested,
        totalInterest: totalInterest,
    });
  }

  return {
    finalAmount: balance,
    totalInvested: totalInvested,
    totalInterest: totalInterest,
    timeInYears: Math.ceil(months / 12),
    timeInMonths: months,
    monthlyContribution: pmt,
    evolution,
    calculationType: CalculationType.CALCULATE_TIME,
  };
};

const calculateContribution = (pv: number, totalMonths: number, monthlyRate: number): CalculationResult => {
    let pmt = 0;
    if (monthlyRate > 0) {
        const factor = Math.pow(1 + monthlyRate, totalMonths);
        pmt = (GOAL_AMOUNT - pv * factor) / ((factor - 1) / monthlyRate);
    } else {
        pmt = (GOAL_AMOUNT - pv) / totalMonths;
    }

    pmt = Math.max(0, pmt); // Ensure contribution is not negative

    // Now, run the simulation with the calculated PMT to get evolution data
    let balance = pv;
    let totalInvested = pv;
    let totalInterest = 0;
    const evolution: EvolutionData[] = [];
    let prevYearBalance = pv;
    let prevTotalInterest = 0;
    
    for (let month = 1; month <= totalMonths; month++) {
        const interest = balance * monthlyRate;
        balance += interest + pmt;
        totalInterest += interest;
        totalInvested += pmt;
        
        if (month % 12 === 0 || month === totalMonths) {
            const year = Math.ceil(month / 12);
            const annualInvestment = (totalInvested - (evolution.length > 0 ? evolution[evolution.length - 1].totalInvested : pv));
            const annualInterest = totalInterest - prevTotalInterest;
            
            evolution.push({
                year,
                initialBalance: prevYearBalance,
                annualInvestment,
                annualInterest,
                finalBalance: balance,
                totalInvested,
                totalInterest,
            });
            prevYearBalance = balance;
            prevTotalInterest = totalInterest;
        }
    }
    
    return {
        finalAmount: balance,
        totalInvested: totalInvested,
        totalInterest: totalInterest,
        timeInYears: Math.ceil(totalMonths / 12),
        timeInMonths: totalMonths,
        monthlyContribution: pmt,
        evolution,
        calculationType: CalculationType.CALCULATE_CONTRIBUTION,
    };
};
