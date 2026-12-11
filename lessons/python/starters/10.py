class Drone:
    def __init__(self, name):
        self.name = name
        self.battery = 100
        self.altitude = 0

    def takeoff(self, altitude):
        # 1. Set self.altitude to altitude, then print:
        #    Falcon1 taking off to 30 m
        pass

    def fly(self, minutes):
        # 2. Subtract minutes * 2 from self.battery
        pass

    def status(self):
        print(f"{self.name}: {self.altitude} m, battery {self.battery}")


# This part is done for you:
falcon = Drone("Falcon1")
falcon.takeoff(30)
falcon.fly(10)
falcon.status()
