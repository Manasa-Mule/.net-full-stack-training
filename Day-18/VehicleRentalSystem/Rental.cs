namespace VehicleRentalSystem
{
    public class Rental
    {
        public int BookingId { get; set; }
        public Customer Customer { get; set; }
        public Vehicle Vehicle { get; set; }
        public int RentalDays { get; set; }
        public decimal FinalAmount { get; set; }

        public Rental(int id, Customer customer,
                      Vehicle vehicle, int days,
                      decimal amount)
        {
            BookingId = id;
            Customer = customer;
            Vehicle = vehicle;
            RentalDays = days;
            FinalAmount = amount;
        }

        public void DisplayRental()
        {
            Console.WriteLine("\nBooking ID: " + BookingId);
            Console.WriteLine("Customer: " + Customer.CustomerName);
            Console.WriteLine("Vehicle: " + Vehicle.VehicleName);
            Console.WriteLine("Days: " + RentalDays);
            Console.WriteLine("Amount: Rs. " + FinalAmount);
        }
    }
}