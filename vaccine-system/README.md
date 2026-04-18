# VaccineGuard AI: Secure Vaccine Distribution System 🏥💉

A hackathon-ready project for secure, transparent, and efficient vaccine distribution using AI and Blockchain simulation.

## 🚀 Features
- **AI Demand Forecasting**: Predicts vaccine needs based on regional data.
- **Blockchain Audit Trail**: Immutable logging of every vaccine batch transfer.
- **Cold Chain Monitoring**: Real-time temperature tracking with anomaly detection.
- **Smart Route Optimization**: AI-driven delivery path suggestions.
- **Real-Time Dashboard**: Comprehensive view of stock, alerts, and system health.

## 🛠️ Tech Stack
- **Frontend**: React.js, Tailwind CSS, Lucide Icons, Recharts
- **Backend**: Python (FastAPI), Uvicorn
- **AI/ML**: Scikit-learn (Linear Regression)
- **Blockchain**: Custom SHA-256 Hash Chain Simulation

## 📁 Project Structure
```
vaccine-system/
├── backend/
│   ├── main.py          # FastAPI Entry Point
│   ├── blockchain.py    # Blockchain Logic
│   ├── ai_forecast.py   # ML Models
│   └── cold_chain.py    # IoT Simulation
├── frontend/
│   ├── Dashboard.jsx    # Main UI Component
│   └── package.json     # Frontend Dependencies
└── README.md
```

## ⚡ Quick Start

### 1. Backend Setup
```bash
cd backend
pip install fastapi uvicorn scikit-learn numpy
python main.py
```
The API will be available at `http://localhost:8000`.

### 2. Frontend Setup
```bash
cd frontend
npm install
npm start
```
The dashboard will be available at `http://localhost:3000`.

## 💡 How it Works
1. **Batch Creation**: When a vaccine batch is registered, it's added to the **Blockchain** for an immutable record.
2. **Forecasting**: The **AI Model** analyzes population and health data to suggest how many doses to send where.
3. **Monitoring**: Simulated **IoT sensors** report temperature. If it leaves the 2°C–8°C range, an alert is triggered.
4. **Optimization**: The system calculates the most efficient route to prioritize high-need areas.

---
Built for the Hackathon 🚀
