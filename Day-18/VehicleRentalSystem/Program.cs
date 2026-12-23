namespace VehicleRentalSystem
{
    class Program
    {
        static void Main(string[] args)
        {
            RentalService service = new RentalService();

            RentalConfiguration config =
                RentalConfiguration.Create();

            Console.WriteLine("VEHICLE RENTAL MANAGEMENT SYSTEM");

            Vehicle.DisplayCompanyDetails();
            config.Display();

            service.DemonstrateMethods();
            service.DemonstrateCasting();

            int choice;

            do
            {
                Console.WriteLine("\n========== MAIN MENU ==========");
                Console.WriteLine("1. Add Vehicle");
                Console.WriteLine("2. Display All Vehicles");
                Console.WriteLine("3. Display Available Vehicles");
                Console.WriteLine("4. Register Customer");
                Console.WriteLine("5. Search Vehicle");
                Console.WriteLine("6. Book Vehicle");
                Console.WriteLine("7. Return Vehicle");
                Console.WriteLine("8. Calculate Rental Bill");
                Console.WriteLine("9. Display Booking History");
                Console.WriteLine("10. Display Company Statistics");
                Console.WriteLine("11. Exit");

                Console.Write("Enter your choice: ");

                if (!int.TryParse(Console.ReadLine(), out choice))
                {
                    Console.WriteLine("Enter a valid number");
                    choice = 0;
                    continue;
                }

                switch (choice)
                {
                    case 1:
                        AddVehicle(service);
                        break;

                    case 2:
                        service.DisplayAllVehicles();
                        break;

                    case 3:
                        service.DisplayAvailableVehicles();
                        break;

                    case 4:
                        RegisterCustomer(service);
                        break;

                    case 5:
                        SearchVehicle(service);
                        break;

                    case 6:
                        BookVehicle(service);
                        break;

                    case 7:
                        Console.Write("Enter Vehicle ID: ");

                        if (int.TryParse(Console.ReadLine(), out int returnId))
                            service.ReturnVehicle(returnId);
                        else
                            Console.WriteLine("Invalid ID");

                        break;

                    case 8:
                        Console.Write("Enter Vehicle ID: ");
                        int billId;

                        Console.Write("Enter Rental Days: ");
                        int days;

                        if (int.TryParse(Console.ReadLine(), out billId) &&
                            int.TryParse(Console.ReadLine(), out days))
                        {
                            service.CalculateBillForVehicle(billId, days);
                        }
                        else
                        {
                            Console.WriteLine("Invalid input");
                        }

                        break;

                    case 9:
                        service.DisplayBookingHistory();
                        break;

                    case 10:
                        service.DisplayStatistics();
                        break;

                    case 11:
                        Console.WriteLine("Thank you!");
                        break;

                    default:
                        Console.WriteLine("Invalid choice");
                        break;
                }

            } while (choice != 11);
        }

        static void AddVehicle(RentalService service)
        {
            Console.WriteLine("1. Car");
            Console.WriteLine("2. Bike");
            Console.WriteLine("3. Truck");

            Console.Write("Select vehicle type: ");

            if (!int.TryParse(Console.ReadLine(), out int type))
                return;

            Console.Write("Enter ID: ");
            if (!int.TryParse(Console.ReadLine(), out int id))
                return;

            Console.Write("Enter Name: ");
            string name = Console.ReadLine() ?? "New Vehicle";

            Console.Write("Enter Daily Price: ");
            if (!decimal.TryParse(Console.ReadLine(), out decimal price) ||
                price <= 0)
            {
                Console.WriteLine("Invalid price");
                return;
            }

            if (type == 1)
            {
                service.AddVehicle(
                    new Car(id, name, price, 5, "Petrol", true));
            }
            else if (type == 2)
            {
                service.AddVehicle(
                    new Bike(id, name, price, 150, true, 40));
            }
            else if (type == 3)
            {
                service.AddVehicle(
                    new Truck(id, name, price, 5000, 6, 10000));
            }
            else
            {
                Console.WriteLine("Invalid type");
            }
        }

        static void RegisterCustomer(RentalService service)
        {
            Console.Write("Enter Customer Name: ");
            string name = Console.ReadLine() ?? "";

            Console.Write("Enter Email: ");
            string email = Console.ReadLine() ?? "";

            Console.Write("Enter Phone: ");
            string phone = Console.ReadLine() ?? "";

            Console.Write("Enter Age: ");
            if (!int.TryParse(Console.ReadLine(), out int age))
                return;

            Console.Write("Enter City: ");
            string city = Console.ReadLine() ?? "";

            service.RegisterCustomer(
                customerName: name,
                email: email,
                phoneNumber: phone,
                age: age,
                city: city
            );

            Customer c = new Customer(name, email, phone, age, city);

            Console.Write("Enter four-digit PIN: ");
            c.CustomerPin = Console.ReadLine() ?? "";
        }

        static void SearchVehicle(RentalService service)
        {
            Console.WriteLine("1. Search by ID");
            Console.WriteLine("2. Search by Name");
            Console.WriteLine("3. Search by Maximum Price");

            if (!int.TryParse(Console.ReadLine(), out int option))
                return;

            if (option == 1)
            {
                Console.Write("Enter ID: ");

                if (int.TryParse(Console.ReadLine(), out int id))
                    service.SearchVehicle(id);
            }
            else if (option == 2)
            {
                Console.Write("Enter Name: ");
                service.SearchVehicle(Console.ReadLine() ?? "");
            }
            else if (option == 3)
            {
                Console.Write("Enter Maximum Price: ");

                if (decimal.TryParse(Console.ReadLine(), out decimal price))
                    service.SearchVehicle(price);
            }
        }

        static void BookVehicle(RentalService service)
        {
            Console.Write("Enter Vehicle ID: ");

            if (!int.TryParse(Console.ReadLine(), out int id))
                return;

            Console.Write("Enter Customer Name: ");
            string name = Console.ReadLine() ?? "";

            Console.Write("Enter Rental Days: ");

            if (!int.TryParse(Console.ReadLine(), out int days))
                return;

            Console.Write("Insurance Required? (yes/no): ");
            bool insurance = (Console.ReadLine() ?? "").ToLower() == "yes";

            Console.Write("Enter Discount Percentage: ");

            if (!decimal.TryParse(Console.ReadLine(), out decimal discount))
                return;

            if (discount < 0 || discount > 100)
            {
                Console.WriteLine("Invalid discount");
                return;
            }

            service.BookVehicle(
                id, name, days, insurance, discount);
        }
    }
}