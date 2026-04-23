from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import random
from datetime import datetime

app = FastAPI(title="TerraForm API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Drone(BaseModel):
    id: int
    name: str
    status: str
    battery: float
    trees_planted: int
    location: str
    last_updated: str

class Telemetry(BaseModel):
    drone_id: int
    altitude: float
    speed: float
    coordinates: dict
    battery_temp: float
    timestamp: str

class Mission(BaseModel):
    id: int
    drone_id: int
    zone: str
    target_trees: int
    progress: float
    status: str
    started_at: str

@app.get("/")
async def root():
    return {"message": "TerraForm API - Reforestation Drone Fleet", "version": "1.0.0"}

@app.get("/health")
async def health():
    return {"status": "healthy"}

@app.get("/api/drones", response_model=List[Drone])
async def get_drones():
    drones = [
        {"id": 1, "name": "Drone Alpha", "status": "active", "battery": 85, "trees_planted": 245, "location": "Zone A", "last_updated": datetime.now().isoformat()},
        {"id": 2, "name": "Drone Beta", "status": "active", "battery": 62, "trees_planted": 189, "location": "Zone B", "last_updated": datetime.now().isoformat()},
        {"id": 3, "name": "Drone Gamma", "status": "charging", "battery": 30, "trees_planted": 312, "location": "Base", "last_updated": datetime.now().isoformat()},
        {"id": 4, "name": "Drone Delta", "status": "active", "battery": 78, "trees_planted": 156, "location": "Zone C", "last_updated": datetime.now().isoformat()},
    ]
    return drones

@app.get("/api/drones/{drone_id}", response_model=Drone)
async def get_drone(drone_id: int):
    drones = await get_drones()
    for drone in drones:
        if drone["id"] == drone_id:
            return drone
    raise HTTPException(status_code=404, detail="Drone not found")

@app.get("/api/drones/{drone_id}/telemetry", response_model=Telemetry)
async def get_telemetry(drone_id: int):
    return Telemetry(
        drone_id=drone_id,
        altitude=random.uniform(20, 100),
        speed=random.uniform(5, 25),
        coordinates={"lat": random.uniform(-90, 90), "lng": random.uniform(-180, 180)},
        battery_temp=random.uniform(25, 45),
        timestamp=datetime.now().isoformat()
    )

@app.get("/api/missions", response_model=List[Mission])
async def get_missions():
    missions = []
    zones = ["Zone A", "Zone B", "Zone C", "Zone D"]
    for i in range(8):
        missions.append(Mission(
            id=i,
            drone_id=random.randint(1, 4),
            zone=random.choice(zones),
            target_trees=random.randint(100, 500),
            progress=random.uniform(0, 100),
            status=random.choice(["active", "completed", "pending"]),
            started_at=datetime.now().isoformat()
        ))
    return missions

@app.post("/api/drones/{drone_id}/command")
async def send_command(drone_id: int, command: dict):
    return {
        "message": "Command sent",
        "drone_id": drone_id,
        "command": command.get("command", ""),
        "timestamp": datetime.now().isoformat()
    }

@app.get("/api/analytics")
async def get_analytics():
    return {
        "total_drones": 4,
        "active_drones": 3,
        "total_trees_planted": 902,
        "area_reforested": 45,
        "co2_absorbed": 12.5,
        "biodiversity_increase": 23
    }

@app.get("/api/zones")
async def get_zones():
    return {
        "zones": [
            {"id": 1, "name": "Zone A", "area": 15, "completion": 85},
            {"id": 2, "name": "Zone B", "area": 12, "completion": 62},
            {"id": 3, "name": "Zone C", "area": 10, "completion": 45},
            {"id": 4, "name": "Zone D", "area": 8, "completion": 20}
        ]
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
