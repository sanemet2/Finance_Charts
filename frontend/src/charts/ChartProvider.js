import React, { createContext, useContext, useState } from 'react';
import EChartsAdapter from './adapters/EChartsAdapter';
import TradingViewAdapter from './adapters/TradingViewAdapter';
import { CHART_TYPES, defaultChartConfig } from './types';

// Chart context for managing chart library selection
const ChartContext = createContext();

// Available chart adapters
const chartAdapters = {
  [CHART_TYPES.ECHARTS]: EChartsAdapter,
  [CHART_TYPES.TRADINGVIEW]: TradingViewAdapter,
  // Future libraries can be added here
  // [CHART_TYPES.APEXCHARTS]: ApexChartsAdapter,
};

export const ChartProvider = ({ children }) => {
  const [currentChartType, setCurrentChartType] = useState(CHART_TYPES.ECHARTS);
  const [chartConfig, setChartConfig] = useState(defaultChartConfig);

  const switchChartLibrary = (newChartType) => {
    if (chartAdapters[newChartType]) {
      setCurrentChartType(newChartType);
      console.log(`Switched to ${newChartType} chart library`);
    } else {
      console.warn(`Chart library ${newChartType} not available`);
    }
  };

  const updateChartConfig = (newConfig) => {
    setChartConfig(prev => ({ ...prev, ...newConfig }));
  };

  const value = {
    currentChartType,
    chartConfig,
    availableChartTypes: Object.keys(chartAdapters),
    switchChartLibrary,
    updateChartConfig,
    ChartComponent: chartAdapters[currentChartType]
  };

  return (
    <ChartContext.Provider value={value}>
      {children}
    </ChartContext.Provider>
  );
};

// Hook to use chart context
export const useChart = () => {
  const context = useContext(ChartContext);
  if (!context) {
    throw new Error('useChart must be used within a ChartProvider');
  }
  return context;
};

// Universal Chart component that automatically uses the selected library
export const UniversalChart = ({ data, symbol, loading, ...props }) => {
  const { ChartComponent, chartConfig } = useChart();
  
  return (
    <ChartComponent 
      data={data}
      symbol={symbol}
      loading={loading}
      config={chartConfig}
      {...props}
    />
  );
};