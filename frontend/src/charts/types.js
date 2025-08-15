// Abstract interface for chart implementations
// This defines the contract that all chart adapters must follow

export const CHART_TYPES = {
  ECHARTS: 'echarts',
  TRADINGVIEW: 'tradingview',
  APEXCHARTS: 'apexcharts'
};

// Standard data format that all adapters should accept
export const createChartData = (tickerData) => {
  // tickerData format: [[timestamp, open, high, low, close], ...]
  return tickerData.map(item => ({
    timestamp: item[0],
    open: item[1],
    high: item[2],
    low: item[3],
    close: item[4]
  }));
};

// Common chart configuration interface
export const defaultChartConfig = {
  width: '100%',
  height: 600,
  theme: 'light',
  currency: 'USD',
  dateFormat: 'MMM dd, yyyy',
  colors: {
    bullish: '#00da3c',
    bearish: '#ec0000',
    bullishBorder: '#008f28',
    bearishBorder: '#8a0000'
  }
};