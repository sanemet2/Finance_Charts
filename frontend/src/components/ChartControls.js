import React from 'react';
import { useChart, CHART_TYPES } from '../charts';

const ChartControls = () => {
  const { currentChartType, availableChartTypes, switchChartLibrary } = useChart();

  const chartDisplayNames = {
    [CHART_TYPES.ECHARTS]: 'ECharts (High Performance)',
    [CHART_TYPES.TRADINGVIEW]: 'TradingView Lightweight',
    [CHART_TYPES.APEXCHARTS]: 'ApexCharts (Original)'
  };

  return (
    <div className="chart-controls">
      <label htmlFor="chart-library-select" style={{ marginRight: '10px', fontWeight: 'bold' }}>
        Chart Library:
      </label>
      <select
        id="chart-library-select"
        value={currentChartType}
        onChange={(e) => switchChartLibrary(e.target.value)}
        style={{
          padding: '8px 12px',
          borderRadius: '4px',
          border: '1px solid #ddd',
          fontSize: '14px',
          backgroundColor: 'white'
        }}
      >
        {availableChartTypes.map(type => (
          <option key={type} value={type}>
            {chartDisplayNames[type] || type}
          </option>
        ))}
      </select>
      <span style={{ 
        marginLeft: '15px', 
        fontSize: '12px', 
        color: '#666',
        fontStyle: 'italic'
      }}>
        Switch anytime without losing data!
      </span>
    </div>
  );
};

export default ChartControls;