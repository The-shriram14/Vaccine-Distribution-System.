import numpy as np
from sklearn.linear_model import LinearRegression
import random

class VaccineAI:
    def __init__(self):
        self.model = LinearRegression()
        # Mock training data: [population_density, past_cases, healthcare_score]
        # Target: demand_units
        X = np.array([
            [1000, 50, 8], [2000, 120, 7], [500, 20, 9], 
            [3000, 300, 5], [1500, 80, 6], [800, 40, 8]
        ])
        y = np.array([5000, 12000, 2000, 25000, 8000, 4000])
        self.model.fit(X, y)

    def predict_demand(self, population_density, past_cases, healthcare_score):
        features = np.array([[population_density, past_cases, healthcare_score]])
        prediction = self.model.predict(features)
        return int(max(0, prediction[0]))

    def optimize_route(self, start_node, destinations):
        """
        Simple Greedy Route Optimization for the demo.
        In a real app, this would use Dijkstra or a TSP solver.
        """
        route = [start_node]
        remaining = list(destinations)
        
        while remaining:
            # Simulate distance-based selection
            next_stop = random.choice(remaining)
            route.append(next_stop)
            remaining.remove(next_stop)
            
        return route

ai_engine = VaccineAI()
