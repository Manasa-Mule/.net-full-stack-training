using CourierManagement.Models;
using CourierManagement.Exceptions;
using CourierManagement.Interfaces;

namespace CourierManagement.Services
{
    public class ShipmentService
    {
        public Shipment[] Shipments = new Shipment[100];
        public Customer[] Customers = new Customer[100];

        public int ShipmentCount = 0;
        public int CustomerCount = 0;

        private int id = 1001;

        public void RegisterCustomer(Customer customer)
        {
            Customers[CustomerCount++] = customer;
            Console.WriteLine("Customer Registered Successfully");
        }

        public string GenerateId()
        {
            return "SH" + id++;
        }

        public void AddShipment(Shipment shipment)
        {
            if (ShipmentCount >= 20)
                throw new DeliveryLimitExceededException(
                    "Daily shipment booking limit exceeded.");

            Shipments[ShipmentCount++] = shipment;
            Console.WriteLine("Shipment Booked Successfully");
        }

        public Shipment FindShipment(string id)
        {
            for (int i = 0; i < ShipmentCount; i++)
            {
                if (Shipments[i].ShipmentId == id)
                    return Shipments[i];
            }

            throw new ShipmentNotFoundException(
                "Shipment not found. Please enter a valid shipment ID.");
        }

        public void DisplayAllShipments()
        {
            for (int i = 0; i < ShipmentCount; i++)
                Shipments[i].DisplayShipmentDetails();
        }

        // Method Overloading - Early Binding
        public decimal CalculateCharge(double weight)
        {
            return (decimal)weight * 50;
        }

        public decimal CalculateCharge(double weight, double distance)
        {
            return (decimal)(weight * distance * 0.5);
        }

        public decimal CalculateCharge(
            double weight, double distance, decimal insurance)
        {
            return CalculateCharge(weight, distance) + insurance;
        }

        // Named Tuple - Shipment Bill
        public (decimal Subtotal, decimal GST, decimal FinalAmount)
            CalculateShipmentBill(decimal delivery, decimal insurance, decimal customs)
        {
            decimal subtotal = delivery + insurance + customs;
            decimal gst = subtotal * 0.18m;

            return (subtotal, gst, subtotal + gst);
        }

        // Tuple - Shipment Statistics
        public (int Total, int Delivered, int Pending, int Cancelled)
            GetShipmentStatistics()
        {
            int delivered = 0, pending = 0, cancelled = 0;

            for (int i = 0; i < ShipmentCount; i++)
            {
                if (Shipments[i].DeliveryStatus == "Delivered")
                    delivered++;
                else if (Shipments[i].DeliveryStatus == "Cancelled")
                    cancelled++;
                else
                    pending++;
            }

            return (ShipmentCount, delivered, pending, cancelled);
        }

        public void DisplayStatistics()
        {
            var (total, delivered, pending, cancelled) =
                GetShipmentStatistics();

            Console.WriteLine($"Total: {total}");
            Console.WriteLine($"Delivered: {delivered}");
            Console.WriteLine($"Pending: {pending}");
            Console.WriteLine($"Cancelled: {cancelled}");
        }

        // Dynamic Type
        public void DisplayTrackingInformation(dynamic value)
        {
            Console.WriteLine(value);
            Console.WriteLine(value?.GetType().Name ?? "null");
        }

        // Interface Reference
        public void Track(ITrackable obj)
        {
            obj.TrackShipment();
            Console.WriteLine(obj.GetCurrentLocation());
        }

        public void Deliver(IDeliverable obj)
        {
            obj.DeliverShipment();
        }

        public void ShowInsurance(IInsurable obj)
        {
            obj.DisplayInsuranceDetails();
        }

        // Record Demonstration
        public void DemonstrateRecords()
        {
            Customer c1 = new Customer(
                1, "Ravi Kumar", "ravi@gmail.com",
                "9876543210", "Vijayawada");

            Customer c2 = c1 with { };

            Console.WriteLine(c1);
            Console.WriteLine("Equality: " + (c1 == c2));

            Customer c3 = c1 with { Address = "Hyderabad" };

            Console.WriteLine("Original: " + c1.Address);
            Console.WriteLine("Updated: " + c3.Address);
        }

        // Dynamic Runtime Error
        public void DemonstrateDynamicError()
        {
            dynamic value = 100;

            try
            {
                Console.WriteLine(value.InvalidMethod());
            }
            catch (Microsoft.CSharp.RuntimeBinder.RuntimeBinderException)
            {
                Console.WriteLine("Runtime Binding Error Handled");
            }
        }

        // Struct Demonstration
        public void DemonstrateStruct()
        {
            PackageDimensions p1 = new PackageDimensions(50, 40, 30);
            PackageDimensions p2 = p1;

            p2.Length = 100;

            Console.WriteLine("Original:");
            p1.DisplayDimensions();

            Console.WriteLine("Copied:");
            p2.DisplayDimensions();
        }
    }
}