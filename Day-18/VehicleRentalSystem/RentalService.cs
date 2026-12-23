namespace VehicleRentalSystem
{
    public class RentalService
    {
        List<Vehicle> vehicles = new List<Vehicle>();
        List<Customer> customers = new List<Customer>();
        List<Rental> rentals = new List<Rental>();

        int bookingId = 1001;

        public RentalService()
        {
            vehicles.Add(new Car(101, "Hyundai Creta", 1500, 5, "Petrol", true));
            vehicles.Add(new Car(102, "Swift", 1200, 5, "Diesel", false));

            vehicles.Add(new Bike(201, "Royal Enfield", 500, 350, true, 35));
            vehicles.Add(new Bike(202, "Pulsar", 400, 150, true, 45));

            vehicles.Add(new Truck(301, "Tata Truck", 3000, 5000, 6, 10000));
            vehicles.Add(new Truck(302, "Ashok Leyland", 3500, 6000, 8, 12000));
        }

        public void DisplayAllVehicles()
        {
            foreach (Vehicle v in vehicles)
            {
                v.DisplayVehicleDetails();
            }
        }

        public void DisplayAvailableVehicles()
        {
            foreach (Vehicle v in vehicles)
            {
                if (v.IsAvailable)
                    v.DisplayVehicleDetails();
            }
        }

        public void AddVehicle(Vehicle v)
        {
            vehicles.Add(v);
            Console.WriteLine("Vehicle added successfully");
        }

        // Customer registration using named arguments
        public void RegisterCustomer(string customerName,
            string email, string phoneNumber, int age, string city)
        {
            Customer c = new Customer(
                customerName, email, phoneNumber, age, city);

            customers.Add(c);

            Console.WriteLine("Customer registered successfully");
        }

        // Method overloading - SearchVehicle
        public void SearchVehicle(int id)
        {
            Vehicle v = vehicles.Find(x => x.VehicleId == id);

            if (v != null)
                v.DisplayVehicleDetails();
            else
                Console.WriteLine("Vehicle not found");
        }

        public void SearchVehicle(string name)
        {
            Vehicle v = vehicles.Find(
                x => x.VehicleName.ToLower() == name.ToLower());

            if (v != null)
                v.DisplayVehicleDetails();
            else
                Console.WriteLine("Vehicle not found");
        }

        public void SearchVehicle(decimal price)
        {
            foreach (Vehicle v in vehicles)
            {
                if (v.RentalPricePerDay <= price)
                    v.DisplayVehicleDetails();
            }
        }

        // params parameter
        public decimal CalculateTotalAdditionalCharges(params decimal[] charges)
        {
            decimal total = 0;

            foreach (decimal charge in charges)
                total += charge;

            return total;
        }

        // Optional parameters
        public void BookVehicle(int id, string customerName,
            int rentalDays = 1, bool insuranceRequired = false,
            decimal discountPercentage = 0)
        {
            Vehicle v = vehicles.Find(x => x.VehicleId == id);

            if (v == null || !v.IsAvailable)
            {
                Console.WriteLine("Vehicle not available");
                return;
            }

            if (!Vehicle.ValidateRentalDays(rentalDays))
            {
                Console.WriteLine("Invalid rental days");
                return;
            }

            Customer c = customers.Find(
                x => x.CustomerName.ToLower() == customerName.ToLower());

            if (c == null)
            {
                c = new Customer(customerName,
                    "sample@gmail.com", "9999999999", 22, "Ongole");

                customers.Add(c);
            }

            decimal amount = v.CalculateRental(rentalDays);

            if (insuranceRequired)
                amount += 500;

            decimal discount = amount * discountPercentage / 100;
            decimal taxableAmount = amount - discount;
            decimal gst = Vehicle.CalculateGST(taxableAmount);

            decimal finalAmount = taxableAmount + gst;

            v.RentVehicle();

            Rental r = new Rental(
                bookingId++, c, v, rentalDays, finalAmount);

            rentals.Add(r);

            Vehicle.totalBookings++;
            Vehicle.totalRevenue += finalAmount;

            Console.WriteLine("\nVehicle Booked Successfully!");
            r.DisplayRental();

            Console.WriteLine("Discount: Rs. " + discount);
            Console.WriteLine("GST: Rs. " + gst);
            Console.WriteLine("Final Amount: Rs. " + finalAmount);
        }

        public void ReturnVehicle(int id)
        {
            Vehicle v = vehicles.Find(x => x.VehicleId == id);

            if (v != null && !v.IsAvailable)
            {
                v.ReturnVehicle();
                Console.WriteLine("Vehicle returned successfully");
            }
            else
            {
                Console.WriteLine("Invalid vehicle ID");
            }
        }

        // Static method overloading
        public static decimal CalculateBill(decimal price)
        {
            return price;
        }

        public static decimal CalculateBill(decimal price, int days)
        {
            return price * days;
        }

        public static decimal CalculateBill(
            decimal price, int days, decimal discount)
        {
            decimal amount = price * days;
            return amount - (amount * discount / 100);
        }

        // Method overloading - parameter order
        public void DisplayBooking(int id, string name)
        {
            Console.WriteLine("Booking ID: " + id);
            Console.WriteLine("Customer: " + name);
        }

        public void DisplayBooking(string name, int id)
        {
            Console.WriteLine("Customer: " + name);
            Console.WriteLine("Booking ID: " + id);
        }

        public void DisplayBookingHistory()
        {
            if (rentals.Count == 0)
            {
                Console.WriteLine("No bookings available");
                return;
            }

            foreach (Rental r in rentals)
                r.DisplayRental();
        }

        public void DisplayStatistics()
        {
            Vehicle.DisplayStatistics();
        }

        public void CalculateBillForVehicle(int id, int days)
        {
            Vehicle v = vehicles.Find(x => x.VehicleId == id);

            if (v == null)
            {
                Console.WriteLine("Vehicle not found");
                return;
            }

            decimal amount = v.CalculateRental(days);
            decimal gst = Vehicle.CalculateGST(amount);

            Console.WriteLine("Rental Amount: Rs. " + amount);
            Console.WriteLine("GST: Rs. " + gst);
            Console.WriteLine("Final Amount: Rs. " + (amount + gst));
        }

        // Demonstrating params and method overloading
        public void DemonstrateMethods()
        {
            Console.WriteLine("\nMethod Overloading:");

            Console.WriteLine(CalculateBill(1000));
            Console.WriteLine(CalculateBill(1000, 3));
            Console.WriteLine(CalculateBill(1000, 3, 10));

            Console.WriteLine("\nAdditional Charges:");

            Console.WriteLine(CalculateTotalAdditionalCharges());
            Console.WriteLine(CalculateTotalAdditionalCharges(100, 500));
            Console.WriteLine(CalculateTotalAdditionalCharges(100, 500, 200));
            Console.WriteLine(CalculateTotalAdditionalCharges(100, 200, 300, 400, 500));

            DisplayBooking(1001, "Ravi");
            DisplayBooking("Ravi", 1001);
        }

        // Type casting and polymorphism
        public void DemonstrateCasting()
        {
            byte b = 10;
            int i = b;

            long l = i;
            double d = i;
            char ch = 'A';
            int charValue = ch;

            Console.WriteLine("\nImplicit Casting:");
            Console.WriteLine(i);
            Console.WriteLine(l);
            Console.WriteLine(d);
            Console.WriteLine(charValue);

            double a = 25.75;
            int x = (int)a;

            decimal m = 100.50m;
            int n = (int)m;

            long big = 5000;
            int small = (int)big;

            int number = 65;
            char letter = (char)number;

            Console.WriteLine("\nExplicit Casting:");
            Console.WriteLine(x);
            Console.WriteLine(n);
            Console.WriteLine(small);
            Console.WriteLine(letter);

            Console.WriteLine("\nUpcasting and Downcasting:");

            Vehicle v = new Car(901, "Demo Car", 1000, 5, "Petrol", true);
            v.DisplayVehicleDetails();

            if (v is Car car)
                Console.WriteLine("Car Seats: " + car.NumberOfSeats);

            Vehicle bikeVehicle = new Bike(902, "Demo Bike", 500, 150, true, 40);

            if (bikeVehicle is Bike bike)
                Console.WriteLine("Bike Mileage: " + bike.Mileage);

            Vehicle truckVehicle = new Truck(903, "Demo Truck", 2000, 5000, 6, 10000);

            if (truckVehicle is Truck truck)
                Console.WriteLine("Truck Wheels: " + truck.NumberOfWheels);
        }
    }
}