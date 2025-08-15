import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { ChartProvider, UniversalChart } from './charts';
import ChartControls from './components/ChartControls';
import './App.css';

// Main app component that uses the chart system
function StockTickerApp() {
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

  // Chart configuration is now handled by the chart adapters

  return (
    <div className="App">
      <header className="App-header">
        <h1>Stock Ticker Chart</h1>
        
        <ChartControls />
        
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
          <UniversalChart
            data={chartData}
            symbol={currentTicker}
            loading={loading}
          />
        </div>
      </header>
    </div>
  );
}

// Wrap the app with ChartProvider for modular chart system
function App() {
  return (
    <ChartProvider>
      <StockTickerApp />
    </ChartProvider>
  );
}

export default App;
