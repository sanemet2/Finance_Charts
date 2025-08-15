# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a full-stack stock ticker chart application with a modular chart library system. The application fetches financial data via yfinance and displays interactive candlestick charts using interchangeable chart libraries.

## Development Commands

### Backend (Python Flask)
```bash
cd backend
pip install -r requirements.txt
python app.py
```
The Flask API runs on `http://localhost:5000` with endpoints:
- `GET /api/ticker/<symbol>` - Stock OHLC data
- `GET /api/health` - Health check

### Frontend (React)
```bash
cd frontend
npm install
npm start      # Development server on http://localhost:3000
npm run build  # Production build
npm test       # Run tests
```

## Architecture: Modular Chart System

The application uses a **Chart Adapter Pattern** to support multiple chart libraries interchangeably:

### Core Components
- **ChartProvider** (`src/charts/ChartProvider.js`): Context that manages chart library selection and provides `UniversalChart` component
- **Chart Adapters** (`src/charts/adapters/`): Individual implementations for each chart library
- **Chart Types** (`src/charts/types.js`): Defines common interface and data formats that all adapters must follow

### Supported Chart Libraries
- **ECharts**: High-performance with WebGL acceleration (`EChartsAdapter.js`)
- **TradingView Lightweight Charts**: Ultra-lightweight financial charts (`TradingViewAdapter.js`)

### Data Flow Architecture
1. **Backend**: yfinance → pandas → Flask API → JSON format `[[timestamp, open, high, low, close], ...]`
2. **Frontend**: Axios → ChartProvider → Active Adapter → Chart Rendering
3. **Chart Adapters**: Transform common data format into library-specific format

### Adding New Chart Libraries
1. Install the chart library: `npm install new-chart-lib`
2. Create adapter in `src/charts/adapters/NewChartAdapter.js` following the interface in `types.js`
3. Import and add to `chartAdapters` object in `ChartProvider.js`
4. Add chart type constant to `CHART_TYPES` in `types.js`

The adapter must accept props: `{ data, symbol, loading, config }` and handle the standardized data format.

### Key Patterns
- **Adapter Pattern**: All chart libraries implement the same interface
- **Context API**: Global chart library state management
- **Real-time Switching**: Users can switch chart libraries without losing data
- **Standardized Data**: All adapters consume the same OHLC data format

## Chart Library Specifics

### ECharts Implementation
- Uses `echarts-for-react` wrapper
- Handles data transformation to ECharts' category/data format
- Provides zoom controls, tooltips, and responsive design

### TradingView Implementation  
- Uses `lightweight-charts` directly with React refs
- Requires timestamp conversion from milliseconds to seconds
- Implements proper cleanup on component unmount
- Optimized for financial data visualization

## Important Notes

- Both frontend and backend must be running for the application to work
- Chart library switching preserves loaded data without re-fetching from API
- Data format from backend: `[[timestamp_ms, open, high, low, close], ...]`
- All chart adapters must handle loading states and empty data gracefully
- Chart configurations are centralized in `defaultChartConfig` and can be modified via `ChartProvider`