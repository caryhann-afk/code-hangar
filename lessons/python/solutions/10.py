class Drone:
    def __init__(self, name):
        self.name = name
        self.battery = 100
        self.altitude = 0

    def takeoff(self, altitude):
        self.altitude = altitude
        print(f"{self.name} taking off to {altitude} m")

    def fly(self, minutes):
        self.battery -= minutes * 2

    def status(self):
        print(f"{self.name}: {self.altitude} m, battery {self.battery}")


# This part is done for you:
falcon = Drone("Falcon1")
falcon.takeoff(30)
falcon.fly(10)
falcon.status()
