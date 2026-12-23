namespace VehicleRentalSystem
{
    public class Vehicle
    {
        protected int vehicleId;
        protected bool isAvailable;
        protected string registrationNumber;

        public static string companyName = "Mule Rentals";
        public static int totalVehicles = 0;
        public static int totalBookings = 0;
        public static decimal totalRevenue = 0;

        public const int GST_RATE = 18;
        public const int MAX_RENTAL_DAYS = 30;

        public readonly DateTime registrationDate;

        public int VehicleId
        {
            get { return vehicleId; }
        }

        public string VehicleName { get; set; }
        public string VehicleColor { get; set; }

        public string RegistrationNumber { get; init; }

        private decimal rentalPricePerDay;

        public decimal RentalPricePerDay
        {
            get { return rentalPricePerDay; }
            set
            {
                if (value > 0)
                    rentalPricePerDay = value;
                else
                    Console.WriteLine("Invalid rental price");
            }
        }

        public bool IsAvailable
        {
            get { return isAvailable; }
        }

        public int RentalDays { get; set; }

        public decimal TotalRentalAmount =>
            RentalPricePerDay * RentalDays;

        public decimal GSTAmount =>
            TotalRentalAmount * GST_RATE / 100;

        static Vehicle()
        {
            Console.WriteLine("Vehicle class initialized");
        }

        public Vehicle() : this(0, "Unknown", 500)
        {
        }

        public Vehicle(int id, string name)
            : this(id, name, 500)
        {
        }

        public Vehicle(int id, string name, decimal price)
            : this(id, name, price, "REG" + id)
        {
        }

        protected Vehicle(int id, string name, decimal price, string reg)
        {
            vehicleId = id;
            VehicleName = name;
            RentalPricePerDay = price;
            registrationNumber = reg;
            RegistrationNumber = reg;

            VehicleColor = "White";
            isAvailable = true;
            registrationDate = DateTime.Now;

            totalVehicles++;
        }

        public Vehicle(Vehicle v)
            : this(totalVehicles + 100, v.VehicleName,
                   v.RentalPricePerDay)
        {
            VehicleColor = v.VehicleColor;
        }

        public static decimal CalculateGST(decimal amount)
        {
            return amount * GST_RATE / 100;
        }

        public static bool ValidateRentalDays(int days)
        {
            return days > 0 && days <= MAX_RENTAL_DAYS;
        }

        public static void DisplayCompanyDetails()
        {
            Console.WriteLine("Company: " + companyName);
        }

        public static void DisplayStatistics()
        {
            Console.WriteLine("Total Vehicles: " + totalVehicles);
            Console.WriteLine("Total Bookings: " + totalBookings);
            Console.WriteLine("Total Revenue: Rs. " + totalRevenue);
        }

        public static void CalculateRentalBill(
            decimal price, int days,
            out decimal amount, out decimal gst,
            out decimal finalAmount)
        {
            amount = price * days;
            gst = CalculateGST(amount);
            finalAmount = amount + gst;
        }

        public static void DisplayRentalPrice(in decimal price)
        {
            Console.WriteLine("Rental Price: Rs. " + price);
        }

        public virtual decimal CalculateRental(int days)
        {
            return RentalPricePerDay * days;
        }

        public virtual void DisplayVehicleDetails()
        {
            Console.WriteLine("\nVehicle ID: " + VehicleId);
            Console.WriteLine("Name: " + VehicleName);
            Console.WriteLine("Registration: " + RegistrationNumber);
            Console.WriteLine("Color: " + VehicleColor);
            Console.WriteLine("Price Per Day: Rs. " + RentalPricePerDay);
            Console.WriteLine("Available: " + isAvailable);
        }

        public void RentVehicle()
        {
            isAvailable = false;
        }

        public void ReturnVehicle()
        {
            isAvailable = true;
        }

        public void UpdateRentalPrice(decimal price)
        {
            RentalPricePerDay = price;
        }
    }
}