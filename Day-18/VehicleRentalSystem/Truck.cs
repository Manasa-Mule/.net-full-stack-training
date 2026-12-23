namespace VehicleRentalSystem
{
    public class Truck : Vehicle
    {
        public int LoadingCapacity { get; set; }
        public int NumberOfWheels { get; set; }
        public int MaximumLoad { get; set; }

        public Truck(int id, string name, decimal price,
                     int capacity, int wheels, int load)
            : base(id, name, price, "TRUCK" + id)
        {
            LoadingCapacity = capacity;
            NumberOfWheels = wheels;
            MaximumLoad = load;
        }

        public override decimal CalculateRental(int days)
        {
            return base.CalculateRental(days) + 1000;
        }

        public override void DisplayVehicleDetails()
        {
            base.DisplayVehicleDetails();

            Console.WriteLine("Loading Capacity: " + LoadingCapacity);
            Console.WriteLine("Wheels: " + NumberOfWheels);
            Console.WriteLine("Maximum Load: " + MaximumLoad);
        }
    }
}