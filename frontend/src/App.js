import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Chart from 'react-apexcharts';
import './App.css';

function App() {
  const [currentTicker, setCurrentTicker] = useState('');
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setCurrentTicker('');
    setChartData([]);
    setError('');
  },[])

  const fetchTickerData = async (symbol) => {
    if (!symbol.trim()) return;
    
    setLoading(true);
    setError('');
    
    try {
      const response = await axios.get(`http://localhost:5000/api/ticker/${symbol}`);
      
      if (response.data.success) {
        setChartData(response.data.data);
        setCurrentTicker(response.data.symbol);
      } else {
        setError(response.data.error);
        setChartData([]);
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch ticker data');
      setChartData([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchTickerData(currentTicker);
  };

  const chartOptions = {
    chart: {
      type: 'candlestick',
      height: 600,
      toolbar: {
        show: true,
        tools: {
          pan: true,
          zoom: true,
          reset: true
        }
      }
    },
    title: {
      text: currentTicker ? `${currentTicker} Stock Price` : 'Enter a ticker symbol',
      align: 'center',
      style: {
        fontSize: '20px',
        fontWeight: 'bold'
      }
    },
    xaxis: {
      type: 'datetime',
      labels: {
        datetimeFormatter: {
          year: 'yyyy',
          month: 'MMM \'yy',
          day: 'dd MMM',
          hour: 'HH:mm'
        }
      }
    },
    yaxis: {
      tooltip: {
        enabled: true
      },
      labels: {
        formatter: function (val) {
          return '$' + val.toFixed(2);
        }
      }
    },
    tooltip: {
      custom: function({seriesIndex, dataPointIndex, w}) {
        const data = w.globals.seriesCandleO[seriesIndex][dataPointIndex];
        if (!data) return '';
        
        const date = new Date(w.globals.seriesCandleX[seriesIndex][dataPointIndex]);
        return `
          <div style="padding: 10px;">
            <strong>${date.toLocaleDateString()}</strong><br/>
            Open: $${data.o?.toFixed(2) || 'N/A'}<br/>
            High: $${data.h?.toFixed(2) || 'N/A'}<br/>
            Low: $${data.l?.toFixed(2) || 'N/A'}<br/>
            Close: $${data.c?.toFixed(2) || 'N/A'}
          </div>
        `;
      }
    }
  };

  const series = [{
    name: currentTicker || 'Stock Price',
    data: chartData
  }];

  return (
    <div className="App">
      <header className="App-header">
        <h1>Stock Ticker Chart</h1>
        
        <form onSubmit={handleSubmit} className="ticker-form">
          <input
            type="text"
            value={currentTicker}
            onChange={(e) => setCurrentTicker(e.target.value.toUpperCase())}
            placeholder="Enter ticker symbol (e.g., AAPL, MSFT, GOOGL)"
            className="ticker-input"
            disabled={loading}
          />
          <button 
            type="submit" 
            className="fetch-button"
            disabled={loading || !currentTicker.trim()}
          >
            {loading ? 'Loading...' : 'Get Chart'}
          </button>
        </form>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <div className="chart-container">
          {chartData.length > 0 ? (
            <Chart
              options={chartOptions}
              series={series}
              type="candlestick"
              height={600}
              width="100%"
            />
          ) : !loading && (
            <div className="placeholder">
              <p>Enter a ticker symbol above to view the candlestick chart</p>
            </div>
          )}
        </div>
      </header>
    </div>
  );
}

export default App;
