import React from 'react';
import ReactECharts from 'echarts-for-react';
import { defaultChartConfig } from '../types';

const EChartsAdapter = ({ 
  data, 
  symbol, 
  loading, 
  config = defaultChartConfig 
}) => {
  // Transform data to ECharts format
  const transformData = (tickerData) => {
    if (!tickerData || tickerData.length === 0) return { dates: [], values: [] };
    
    const dates = tickerData.map(item => new Date(item[0]).toISOString().split('T')[0]);
    const values = tickerData.map(item => [
      item[1], // open
      item[4], // close  
      item[3], // low
      item[2]  // high
    ]);
    
    return { dates, values };
  };

  const { dates, values } = transformData(data);

  const option = {
    title: {
      text: symbol ? `${symbol} Stock Price` : 'Enter a ticker symbol',
      left: 'center',
      textStyle: {
        fontSize: 20,
        fontWeight: 'bold'
      }
    },
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'cross'
      },
      formatter: function (param) {
        const data = param[0];
        if (!data) return '';
        
        const [open, close, low, high] = data.value;
        const date = data.axisValue;
        
        return `
          <div style="padding: 8px;">
            <strong>${date}</strong><br/>
            Open: $${open?.toFixed(2) || 'N/A'}<br/>
            High: $${high?.toFixed(2) || 'N/A'}<br/>
            Low: $${low?.toFixed(2) || 'N/A'}<br/>
            Close: $${close?.toFixed(2) || 'N/A'}
          </div>
        `;
      }
    },
    xAxis: {
      type: 'category',
      data: dates,
      scale: true,
      boundaryGap: false,
      axisLine: { onZero: false },
      splitLine: { show: false },
      min: 'dataMin',
      max: 'dataMax'
    },
    yAxis: {
      scale: true,
      splitArea: {
        show: true
      },
      axisLabel: {
        formatter: function (value) {
          return '$' + value.toFixed(2);
        }
      }
    },
    dataZoom: [
      {
        type: 'inside',
        xAxisIndex: 0,
        start: 70,
        end: 100
      },
      {
        show: true,
        xAxisIndex: 0,
        type: 'slider',
        top: '85%',
        start: 70,
        end: 100
      }
    ],
    series: [
      {
        name: symbol || 'Stock Price',
        type: 'candlestick',
        data: values,
        itemStyle: {
          color: config.colors.bullish,
          color0: config.colors.bearish,
          borderColor: config.colors.bullishBorder,
          borderColor0: config.colors.bearishBorder,
          borderWidth: 1
        }
      }
    ],
    grid: {
      left: 80,
      right: 80,
      bottom: 120
    }
  };

  if (loading) {
    return (
      <div style={{ 
        height: config.height, 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center' 
      }}>
        <div>Loading chart...</div>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div style={{ 
        height: config.height, 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        flexDirection: 'column',
        color: '#666'
      }}>
        <p>Enter a ticker symbol above to view the candlestick chart</p>
        <p style={{ fontSize: '14px', marginTop: '10px' }}>
          Powered by ECharts
        </p>
      </div>
    );
  }

  return (
    <ReactECharts
      option={option}
      style={{ 
        height: config.height,
        width: config.width
      }}
      notMerge={true}
      lazyUpdate={true}
      showLoading={loading}
    />
  );
};

export default EChartsAdapter;