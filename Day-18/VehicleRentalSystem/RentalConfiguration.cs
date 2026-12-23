namespace VehicleRentalSystem
{
    public class RentalConfiguration
    {
        public int MaximumDays { get; set; }
        public decimal GST { get; set; }

        private RentalConfiguration()
        {
            MaximumDays = 30;
            GST = 18;
        }

        public static RentalConfiguration Create()
        {
            return new RentalConfiguration();
        }

        public void Display()
        {
            Console.WriteLine("Maximum Days: " + MaximumDays);
            Console.WriteLine("GST: " + GST + "%");
        }
    }
}