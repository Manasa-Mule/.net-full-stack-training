using CourierManagement.Exceptions;

namespace CourierManagement.Utilities
{
    public static class InputHelper
    {
        public static string ReadString(string message)
        {
            while (true)
            {
                Console.Write(message);
                string? value = Console.ReadLine();

                if (!string.IsNullOrWhiteSpace(value))
                    return value.Trim();

                Console.WriteLine("Input cannot be empty. Try again.");
            }
        }

        public static int ReadInt(string message)
        {
            while (true)
            {
                try
                {
                    Console.Write(message);
                    return int.Parse(Console.ReadLine()!);
                }
                catch (FormatException)
                {
                    Console.WriteLine("Please enter a valid integer.");
                }
                catch (OverflowException)
                {
                    Console.WriteLine("Number is outside the allowed range.");
                }
            }
        }

        public static double ReadWeight()
        {
            while (true)
            {
                try
                {
                    Console.Write("Enter Package Weight (kg): ");

                    double weight = double.Parse(Console.ReadLine()!);

                    if (weight <= 0 || weight > 50)
                    {
                        throw new InvalidWeightException(
                            "Package weight must be greater than 0 and not exceed 50 kg.");
                    }

                    return weight;
                }
                catch (FormatException)
                {
                    Console.WriteLine("Please enter a numeric weight.");
                }
                catch (OverflowException)
                {
                    Console.WriteLine("Weight is too large.");
                }
                catch (InvalidWeightException ex)
                {
                    Console.WriteLine(ex.Message);
                }
            }
        }

        public static decimal ReadDecimal(string message)
        {
            while (true)
            {
                try
                {
                    Console.Write(message);
                    return decimal.Parse(Console.ReadLine()!);
                }
                catch (FormatException)
                {
                    Console.WriteLine("Please enter a valid amount.");
                }
                catch (OverflowException)
                {
                    Console.WriteLine("Amount is too large.");
                }
            }
        }
    }
}