const nf = new Intl.NumberFormat('es-AR');
export const formatNumber = (n) => nf.format(n);
export const formatUsd = (n) => `USD ${nf.format(n)}`;
