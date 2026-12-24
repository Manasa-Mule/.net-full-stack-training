using CourierManagement.Interfaces;

namespace CourierManagement.Models
{
    public class InternationalShipment : Shipment,
        ITrackable, IInsurable, IDeliverable
    {
        public string DestinationCountry { get; set; }
        public decimal CustomsCharge { get; set; }
        public decimal InternationalShippingCharge { get; set; }

        public InternationalShipment(
            string shipmentId,
            string senderName,
            string receiverName,
            string source,
            string destination,
            double weight,
            string destinationCountry,
            decimal customsCharge,
            decimal internationalShippingCharge)
            : base(shipmentId, senderName, receiverName,
                  source, destination, weight)
        {
            DestinationCountry = destinationCountry;
            CustomsCharge = customsCharge;
            InternationalShippingCharge = internationalShippingCharge;
        }

        public override decimal CalculateDeliveryCharge()
        {
            return ((decimal)Weight * 500) + CustomsCharge
                   + InternationalShippingCharge;
        }

        public override void DisplayShipmentDetails()
        {
            base.DisplayShipmentDetails();

            Console.WriteLine("Shipment Type : International");
            Console.WriteLine($"Country       : {DestinationCountry}");
            Console.WriteLine($"Customs       : Rs. {CustomsCharge}");
            Console.WriteLine($"International Shipping: Rs. {InternationalShippingCharge}");
        }

        public void TrackShipment()
        {
            Console.WriteLine($"Tracking international shipment: {ShipmentId}");
            Console.WriteLine($"Current Status: {DeliveryStatus}");
        }

        public string GetCurrentLocation()
        {
            return Destination;
        }

        public decimal CalculateInsurance()
        {
            return (decimal)Weight * 10;
        }

        public void DisplayInsuranceDetails()
        {
            Console.WriteLine($"Insurance Charge: Rs. {CalculateInsurance()}");
        }

        public void DeliverShipment()
        {
            UpdateDeliveryStatus("Delivered");
        }
    }
}