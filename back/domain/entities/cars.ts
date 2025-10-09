export class Cars {
    public constructor(
        public id: number,
        public brand: string,
        public model: string,
        public maxFuelCapacity: number = 100,
        public fuel: number = maxFuelCapacity
    ) {}

    public useFuel(fuel: number = 10) {
        if (fuel > this.fuel) {
            throw new Error('Not enough fuel');
        }
        this.fuel -= fuel;
    }

    public refuel() {
        this.fuel = this.maxFuelCapacity;
    }
}
