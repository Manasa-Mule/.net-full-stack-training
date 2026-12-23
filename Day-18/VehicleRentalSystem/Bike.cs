namespace VehicleRentalSystem
{
    public class Bike : Vehicle
    {
        public int EngineCapacity { get; set; }
        public bool HelmetAvailable { get; set; }
        public int Mileage { get; set; }

        public Bike(int id, string name, decimal price,
                    int engine, bool helmet, int mileage)
            : base(id, name, price, "BIKE" + id)
        {
            EngineCapacity = engine;
            HelmetAvailable = helmet;
            Mileage = mileage;
        }

        public override decimal CalculateRental(int days)
        {
            return base.CalculateRental(days) + 100;
        }

        public override void DisplayVehicleDetails()
        {
            base.DisplayVehicleDetails();

            Console.WriteLine("Engine: " + EngineCapacity);
            Console.WriteLine("Helmet: " + HelmetAvailable);
            Console.WriteLine("Mileage: " + Mileage);
        }
    }
}