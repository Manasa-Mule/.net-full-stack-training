
using System;
using System.IO;
using System.Linq;
using CourierManagement.Models;
using CourierManagement.Services;
using CourierManagement.Exceptions;
using CourierManagement.Utilities;
using CourierManagement.Interfaces;

namespace CourierManagementSystem
{
    class Program
    {
        static ShipmentService service = new ShipmentService();
        static DeliveryService deliveryService = new DeliveryService();

        static void Main(string[] args)
        {
            int choice;

            do
            {
                Console.WriteLine("\n===== COURIER MANAGEMENT SYSTEM =====");
                Console.WriteLine("1. Register Customer");
                Console.WriteLine("2. Book Domestic Shipment");
                Console.WriteLine("3. Book International Shipment");
                Console.WriteLine("4. Book Express Shipment");
                Console.WriteLine("5. Display All Shipments");
                Console.WriteLine("6. Track Shipment");
                Console.WriteLine("7. Calculate Charges");
                Console.WriteLine("8. Package Dimensions");
                Console.WriteLine("9. Update Status");
                Console.WriteLine("10. Cancel Shipment");
                Console.WriteLine("11. Statistics");
                Console.WriteLine("12. Exit");

                choice = InputHelper.ReadInt("Enter choice: ");

                try
                {
                    switch (choice)
                    {
                        case 1: RegisterCustomer(); break;
                        case 2: BookShipment(1); break;
                        case 3: BookShipment(2); break;
                        case 4: BookShipment(3); break;
                        case 5: service.DisplayAllShipments(); break;
                        case 6: TrackShipment(); break;
                        case 7: CalculateCharges(); break;
                        case 8: CalculateDimensions(); break;
                        case 9: UpdateStatus(); break;
                        case 10: CancelShipment(); break;
                        case 11: service.DisplayStatistics(); break;
                        case 12:
                            Console.WriteLine("Thank you!");
                            break;
                        default:
                            Console.WriteLine("Invalid choice");
                            break;
                    }
                }
                catch (Exception ex)
                {
                    Console.WriteLine("Error: " + ex.Message);
                }

            } while (choice != 12);
        }

        static void RegisterCustomer()
        {
            int id = service.CustomerCount + 1;

            Customer customer = new Customer(
                id,
                InputHelper.ReadString("Name: "),
                InputHelper.ReadString("Email: "),
                InputHelper.ReadString("Phone: "),
                InputHelper.ReadString("Address: "));

            service.RegisterCustomer(customer);
        }

        static void BookShipment(int type)
        {
            string sender = InputHelper.ReadString("Sender: ");
            string receiver = InputHelper.ReadString("Receiver: ");
            string source = InputHelper.ReadString("Source: ");
            string destination = InputHelper.ReadString("Destination: ");

            if (source.Equals(destination, StringComparison.OrdinalIgnoreCase))
                throw new InvalidDestinationException("Source and destination cannot be same.");

            double weight = InputHelper.ReadWeight();
            string id = service.GenerateId();

            Shipment shipment;
            decimal insurance = 0, customs = 0;

            if (type == 1)
            {
                double distance = InputHelper.ReadInt("Distance: ");
                string state = InputHelper.ReadString("State: ");

                shipment = new DomesticShipment(
                    id, sender, receiver, source, destination,
                    weight, distance, state);
            }
            else if (type == 2)
            {
                string country = InputHelper.ReadString("Country: ");
                customs = InputHelper.ReadDecimal("Customs charge: ");
                decimal charge = InputHelper.ReadDecimal("Shipping charge: ");

                InternationalShipment international =
                    new InternationalShipment(
                        id, sender, receiver, source, destination,
                        weight, country, customs, charge);

                shipment = international;
                insurance = international.CalculateInsurance();
            }
            else
            {
                double distance = InputHelper.ReadInt("Distance: ");
                string state = InputHelper.ReadString("State: ");
                string priority = InputHelper.ReadString("Priority: ");
                int hours = InputHelper.ReadInt("Expected hours: ");

                shipment = new ExpressShipment(
                    id, sender, receiver, source, destination,
                    weight, distance, state, priority, hours);

                insurance = (decimal)weight * 10;
            }

            service.AddShipment(shipment);
            shipment.DisplayShipmentDetails();

            var bill = service.CalculateShipmentBill(
                shipment.CalculateDeliveryCharge(), insurance, customs);

            Console.WriteLine("Subtotal: " + bill.Subtotal);
            Console.WriteLine("GST: " + bill.GST);
            Console.WriteLine("Final Amount: " + bill.FinalAmount);

            Console.WriteLine("Tracking ID: " + id);
        }

        static void TrackShipment()
        {
            string id = InputHelper.ReadString("Shipment ID: ");
            Shipment shipment = service.FindShipment(id);

            if (shipment is ITrackable trackable)
                deliveryService.TrackShipment(trackable);
            else
                Console.WriteLine("Location: " + shipment.Source);

            if (shipment is IInsurable insurable)
                deliveryService.CalculateInsurance(insurable);

            Console.WriteLine("Status: " + shipment.DeliveryStatus);
        }

        static void CalculateCharges()
        {
            double weight = InputHelper.ReadWeight();
            double distance = InputHelper.ReadInt("Distance: ");

            Console.WriteLine(service.CalculateCharge(weight));
            Console.WriteLine(service.CalculateCharge(weight, distance));
            Console.WriteLine(service.CalculateCharge(weight, distance, 100));

            Shipment domestic = new DomesticShipment(
                "T1", "Ravi", "Sai", "Vijayawada",
                "Hyderabad", 10, 270, "Andhra Pradesh");

            Console.WriteLine("Late Binding: " + domestic.CalculateDeliveryCharge());

            service.DemonstrateRecords();
            service.DemonstrateDynamicError();
            service.DisplayTrackingInformation("Courier System");
        }

        static void CalculateDimensions()
        {
            PackageDimensions dimensions =
                new PackageDimensions(
                    InputHelper.ReadInt("Length: "),
                    InputHelper.ReadInt("Width: "),
                    InputHelper.ReadInt("Height: "));

            IMeasurable measurable = dimensions;

            dimensions.DisplayDimensions();
            Console.WriteLine("Volume: " + measurable.CalculateVolume());
            Console.WriteLine("Volumetric Weight: " +
                measurable.CalculateVolumetricWeight());

            PackageDimensions copy = dimensions;
            copy.Length = 100;

            Console.WriteLine("Original:");
            dimensions.DisplayDimensions();

            Console.WriteLine("Copy:");
            copy.DisplayDimensions();
        }

        static void UpdateStatus()
        {
            Shipment shipment = service.FindShipment(
                InputHelper.ReadString("Shipment ID: "));

            Console.WriteLine("1.Booked 2.In Transit 3.Out for Delivery 4.Delivered");
            int choice = InputHelper.ReadInt("Select status: ");

            string status = choice switch
            {
                1 => "Booked",
                2 => "In Transit",
                3 => "Out for Delivery",
                4 => "Delivered",
                _ => throw new ArgumentException("Invalid status")
            };

            deliveryService.UpdateStatus(shipment, status);
            Console.WriteLine("Status Updated");
        }

        static void CancelShipment()
        {
            Shipment shipment = service.FindShipment(
                InputHelper.ReadString("Shipment ID: "));

            if (shipment.DeliveryStatus == "Delivered")
            {
                Console.WriteLine("Already delivered");
                return;
            }

            shipment.UpdateDeliveryStatus("Cancelled");
            Console.WriteLine("Shipment Cancelled");
        }
    }
}
