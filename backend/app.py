from flask import Flask, jsonify, request
from flask_cors import CORS
import yfinance as yf
import pandas as pd
from datetime import datetime
import traceback

app = Flask(__name__)
CORS(app)  # Enable CORS for React frontend

@app.route('/api/ticker/<symbol>', methods=['GET'])
def get_ticker_data(symbol):
    """
    Get OHLCV data for a ticker symbol using yfinance
    Returns data in format suitable for candlestick charts
    """
    try:
        # Create ticker object
        ticker = yf.Ticker(symbol.upper())
        
        # Get maximum historical data
        hist = ticker.history(period="max")
        
        if hist.empty:
            return jsonify({
                'error': f'No data found for ticker {symbol.upper()}',
                'success': False
            }), 404
        
        # Convert to format suitable for candlestick chart
        # Format: [timestamp, open, high, low, close]
        data = []
        for date, row in hist.iterrows():
            data.append([
                int(date.timestamp() * 1000),  # Convert to milliseconds for JS
                float(row['Open']),
                float(row['High']), 
                float(row['Low']),
                float(row['Close'])
            ])
        
        return jsonify({
            'success': True,
            'symbol': symbol.upper(),
            'data': data,
            'count': len(data)
        })
        
    except Exception as e:
        return jsonify({
            'error': f'Error fetching data for {symbol}: {str(e)}',
            'success': False,
            'traceback': traceback.format_exc()
        }), 500

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'message': 'Ticker Chart API is running'
    })

if __name__ == '__main__':
    app.run(debug=True, port=5000)