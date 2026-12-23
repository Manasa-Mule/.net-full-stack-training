namespace VehicleRentalSystem
{
    public class Customer
    {
        public string CustomerName { get; set; }
        public string CustomerEmail { get; set; }
        public string PhoneNumber { get; set; }

        public int Age { get; set; }
        public string City { get; set; }

        private string customerPin;

        public string CustomerPin
        {
            set
            {
                if (value.Length == 4 &&
                    value.All(char.IsDigit))
                {
                    customerPin = value;
                    Console.WriteLine("PIN accepted");
                }
                else
                {
                    Console.WriteLine("PIN must contain 4 digits");
                }
            }
        }

        public Customer(string name, string email,
                        string phone, int age, string city)
        {
            CustomerName = name;
            CustomerEmail = email;
            PhoneNumber = phone;
            Age = age;
            City = city;
        }

        public void DisplayCustomer()
        {
            Console.WriteLine("Name: " + CustomerName);
            Console.WriteLine("Email: " + CustomerEmail);
            Console.WriteLine("Phone: " + PhoneNumber);
            Console.WriteLine("Age: " + Age);
            Console.WriteLine("City: " + City);
        }
    }
}