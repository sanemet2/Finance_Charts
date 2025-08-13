# Stock Ticker Chart Application

A simple React web application that displays candlestick charts for stock tickers using the Yahoo Finance API via yfinance.

## Features

- **Clean Interface**: Simple ticker input field
- **Candlestick Charts**: Professional OHLC candlestick visualization
- **Full History**: Shows maximum available historical data for each ticker
- **Interactive**: Zoom, pan, and reset chart view
- **Real-time Updates**: Charts update when ticker symbol changes
- **Error Handling**: Clear error messages for invalid tickers

## Tech Stack

- **Frontend**: React, ApexCharts, Axios
- **Backend**: Python Flask, yfinance, pandas
- **Chart Library**: react-apexcharts (candlestick charts)

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install Python dependencies:
   ```bash
   pip install -r requirements.txt
   ```

3. Start the Flask API server:
   ```bash
   python app.py
   ```
   
   The API will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install Node.js dependencies:
   ```bash
   npm install
   ```

3. Start the React development server:
   ```bash
   npm start
   ```
   
   The app will open in your browser at `http://localhost:3000`

## Usage

1. Enter a stock ticker symbol (e.g., AAPL, MSFT, GOOGL, TSLA)
2. Click "Get Chart" or press Enter
3. View the candlestick chart with full historical data
4. Use chart controls to zoom, pan, and reset view
5. Hover over candles to see OHLC values

## API Endpoints

- `GET /api/ticker/<symbol>` - Get OHLC data for a ticker symbol
- `GET /api/health` - Health check endpoint

## Dependencies

### Backend
- flask==2.3.3
- flask-cors==4.0.0
- yfinance==0.2.28
- pandas==2.0.3

### Frontend
- react
- react-apexcharts
- apexcharts
- axios

## Example Tickers to Try

- **AAPL** - Apple Inc.
- **MSFT** - Microsoft Corporation
- **GOOGL** - Alphabet Inc.
- **TSLA** - Tesla Inc.
- **AMZN** - Amazon.com Inc.
- **NVDA** - NVIDIA Corporation