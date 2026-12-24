using CourierManagement.Models;
using CourierManagement.Interfaces;

namespace CourierManagement.Services
{
    public class DeliveryService
    {
        public void UpdateStatus(Shipment shipment, string status)
        {
            string[] statuses =
            {
                "Booked", "In Transit",
                "Out for Delivery", "Delivered", "Cancelled"
            };

            if (!statuses.Contains(status))
                throw new ArgumentException("Invalid Status");

            shipment.UpdateDeliveryStatus(status);
        }

        public void TrackShipment(ITrackable obj)
        {
            obj.TrackShipment();
            Console.WriteLine(obj.GetCurrentLocation());
        }

        public void DeliverShipment(IDeliverable obj)
        {
            obj.DeliverShipment();
        }

        public void CalculateInsurance(IInsurable obj)
        {
            obj.DisplayInsuranceDetails();
        }
    }
}