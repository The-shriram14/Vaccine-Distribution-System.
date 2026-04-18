import random

class ColdChainMonitor:
    def __init__(self, min_temp=2.0, max_temp=8.0):
        self.min_temp = min_temp
        self.max_temp = max_temp

    def get_sensor_reading(self, batch_id):
        # Simulate a reading, occasionally out of range for demo purposes
        base_temp = 5.0
        noise = random.uniform(-4.0, 4.0)
        current_temp = round(base_temp + noise, 2)
        
        status = "NORMAL"
        if current_temp < self.min_temp or current_temp > self.max_temp:
            status = "ALERT"
            
        return {
            "batch_id": batch_id,
            "temperature": current_temp,
            "status": status,
            "timestamp": random.randint(1600000000, 1700000000) # Mock timestamp
        }

    def detect_anomalies(self, readings):
        # Simple rule-based anomaly detection for the hackathon
        anomalies = [r for r in readings if r['status'] == "ALERT"]
        return anomalies

monitor = ColdChainMonitor()
