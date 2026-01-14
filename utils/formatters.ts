
export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
};

export const formatInputCurrency = (value: string): string => {
    if (!value) return '';
    const onlyDigits = value.replace(/\D/g, '');
    if (onlyDigits === '') return '';
    
    const numberValue = Number(onlyDigits) / 100;
    
    return new Intl.NumberFormat('pt-BR', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(numberValue);
};
