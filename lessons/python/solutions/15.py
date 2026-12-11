import math

RESERVE = 20


class SimDrone:
    def __init__(self, name):
        self.name = name
        self.x, self.y = 0, 0
        self.battery = 100.0

    def arm(self):
        print(f"{self.name} armed")

    def takeoff(self, altitude):
        print(f"Taking off to {altitude} m")

    def cost_to(self, x, y):
        # battery needed to fly from here to (x, y): 1 percent per 20 m
        return math.hypot(x - self.x, y - self.y) / 20

    def goto(self, x, y):
        dist = math.hypot(x - self.x, y - self.y)
        self.battery -= dist / 20
        self.x, self.y = x, y
        print(f"Flying to ({x}, {y}): {dist:.0f} m, battery {self.battery:.0f}")

    def land(self):
        print(f"Landed with {self.battery:.0f} percent battery")


def run_mission(drone, mission):
    drone.arm()
    drone.takeoff(30)

    reached = 0
    for x, y in mission:
        home_cost = math.hypot(x, y) / 20
        needed = drone.cost_to(x, y) + home_cost
        if drone.battery - needed < RESERVE:
            print(f"Not enough battery for ({x}, {y}). Returning home.")
            break
        drone.goto(x, y)
        reached += 1

    drone.goto(0, 0)
    drone.land()
    print(f"Waypoints reached: {reached} of {len(mission)}")


drone = SimDrone("Falcon1")
mission = [(0, 300), (400, 300), (400, 600), (0, 600)]
run_mission(drone, mission)
