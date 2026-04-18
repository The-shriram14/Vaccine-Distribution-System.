from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import uvicorn

from blockchain import vaccine_ledger
from cold_chain import monitor
from ai_forecast import ai_engine

app = FastAPI(title="Secure Vaccine Distribution API")

# Enable CORS for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Models
class VaccineBatch(BaseModel):
    batch_id: str
    vaccine_type: str
    manufacturer: str
    quantity: int
    origin: str
    destination: str

class TransferLog(BaseModel):
    batch_id: str
    from_location: str
    to_location: str
    handler: str

# In-memory storage for demo
batches = []

@app.get("/")
def read_root():
    return {"message": "Welcome to the Secure Vaccine Distribution System API"}

@app.post("/batches/")
def create_batch(batch: VaccineBatch):
    batches.append(batch)
    # Log to blockchain
    vaccine_ledger.add_block({
        "action": "CREATE_BATCH",
        "batch_id": batch.batch_id,
        "details": batch.dict()
    })
    return {"status": "success", "batch": batch}

@app.get("/batches/")
def get_batches():
    return batches

@app.get("/blockchain/")
def get_chain():
    return {"chain": [vars(b) for b in vaccine_ledger.chain], "valid": vaccine_ledger.is_chain_valid()}

@app.get("/monitor/{batch_id}")
def get_monitoring(batch_id: str):
    reading = monitor.get_sensor_reading(batch_id)
    return reading

@app.get("/forecast/{region}")
def get_forecast(region: str, pop_density: int = 1000, cases: int = 50, health_score: int = 8):
    prediction = ai_engine.predict_demand(pop_density, cases, health_score)
    return {
        "region": region, 
        "predicted_demand": prediction,
        "factors": {
            "population_density": pop_density,
            "past_cases": cases,
            "healthcare_score": health_score
        }
    }

@app.post("/optimize-route/")
def optimize_route(start: str, destinations: List[str]):
    route = ai_engine.optimize_route(start, destinations)
    return {"optimized_route": route}

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
