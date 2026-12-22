
using System;
using System.Collections.Generic;

class Transaction
{
    public int id;
    public string type;
    public decimal amount;
    public DateTime date;
    public decimal balance;

    public Transaction(int id, string type, decimal amount, decimal balance)
    {
        this.id = id;
        this.type = type;
        this.amount = amount;
        this.balance = balance;
        date = DateTime.Now;
    }
}

class BankAccount
{
    public long accountNumber;
    public string accountHolderName = "";
    public decimal balance;
    public string accountType = "";
    public int age;
    public char gender;
    public bool isActive = true;
    public string pin = "";

    public static string bankName = "ABC Bank";
    public static int totalAccounts = 0;
    public static int totalTransactions = 0;

    public const decimal MINIMUM_BALANCE = 500;
    public const decimal MAXIMUM_WITHDRAWAL = 25000;

    public readonly DateTime accountCreatedDate = DateTime.Now;

    public List<Transaction> transactions = new List<Transaction>();

    public void CreateAccount()
    {
        Console.Write("Account Number: ");
        accountNumber = Program.ReadLong();

        while (!Program.ValidateAccountNumber(accountNumber))
        {
            Console.Write("Enter valid Account Number: ");
            accountNumber = Program.ReadLong();
        }

        Console.Write("Account Holder Name: ");
        accountHolderName = Console.ReadLine()!;

        Console.Write("Age: ");
        age = Program.ReadInt();

        Console.Write("Gender (M/F): ");
        gender = char.ToUpper(Console.ReadLine()![0]);

        Console.WriteLine("1. Savings  2. Current  3. Salary");
        int choice = Program.ReadInt();

        switch (choice)
        {
            case 1: accountType = "Savings"; break;
            case 2: accountType = "Current"; break;
            case 3: accountType = "Salary"; break;
            default: accountType = "Other"; break;
        }

        Console.Write("Initial Balance: ");
        balance = Program.ReadDecimal();

        while (balance < MINIMUM_BALANCE)
        {
            Console.WriteLine("Minimum balance is Rs.500");
            balance = Program.ReadDecimal();
        }

        Console.Write("Create 4 digit PIN: ");
        pin = Console.ReadLine()!;

        while (pin.Length != 4 || !int.TryParse(pin, out _))
        {
            Console.Write("Enter valid PIN: ");
            pin = Console.ReadLine()!;
        }

        totalAccounts++;
        Console.WriteLine("Account Created Successfully!");
        DisplayAccountDetails();
    }

    public void Deposit(decimal amount)
    {
        if (!isActive)
            Console.WriteLine("Account is Inactive.");
        else if (amount > 0)
        {
            balance += amount;
            AddTransaction("Deposit", amount);
            Console.WriteLine("Deposit Successful!");
            Console.WriteLine($"Updated Balance: Rs.{balance}");
        }
        else
            Console.WriteLine("Invalid Deposit Amount.");
    }

    public void Withdraw(decimal amount)
    {
        if (!isActive)
            Console.WriteLine("Account is Inactive.");
        else if (amount > 0)
        {
            if (amount <= MAXIMUM_WITHDRAWAL)
            {
                if (balance >= amount)
                {
                    if (balance - amount >= MINIMUM_BALANCE)
                    {
                        balance -= amount;
                        AddTransaction("Withdrawal", amount);
                        Console.WriteLine("Withdrawal Successful!");
                        Console.WriteLine($"Remaining Balance: Rs.{balance}");
                    }
                    else
                        Console.WriteLine("Maintain minimum balance Rs.500.");
                }
                else
                    Console.WriteLine("Insufficient Balance.");
            }
            else
                Console.WriteLine("Maximum withdrawal is Rs.25000.");
        }
        else
            Console.WriteLine("Invalid Amount.");
    }

    public decimal CheckBalance()
    {
        if (!isActive)
            Console.WriteLine("Warning: Account is Inactive.");

        return balance;
    }

    public void DisplayAccountDetails()
    {
        Console.WriteLine("\n===== BANK ACCOUNT DETAILS =====");
        Console.WriteLine($"Bank Name: {bankName}");
        Console.WriteLine($"Account Number: {accountNumber}");
        Console.WriteLine($"Holder Name: {accountHolderName}");
        Console.WriteLine($"Account Type: {accountType}");
        Console.WriteLine($"Balance: Rs.{balance}");
        Console.WriteLine($"Age: {age}");
        Console.WriteLine($"Gender: {gender}");
        Console.WriteLine($"Status: {isActive}");
        Console.WriteLine($"Created Date: {accountCreatedDate}");
        Console.WriteLine($"Customer Category: {GetCustomerCategory()}");
    }

    public void AddTransaction(string type, decimal amount)
    {
        transactions.Add(new Transaction(
            transactions.Count + 1, type, amount, balance));

        totalTransactions++;
    }

    public void DisplayTransactions()
    {
        Console.WriteLine("\n===== TRANSACTION HISTORY =====");

        foreach (Transaction t in transactions)
        {
            Console.WriteLine($"ID: {t.id}");
            Console.WriteLine($"Type: {t.type}");
            Console.WriteLine($"Amount: Rs.{t.amount}");
            Console.WriteLine($"Date: {t.date}");
            Console.WriteLine($"Balance: Rs.{t.balance}");
            Console.WriteLine("----------------------");
        }

        if (transactions.Count == 0)
            Console.WriteLine("No Transactions.");
    }

    public string GetCustomerCategory()
    {
        if (balance >= 100000)
            return "Platinum";
        else if (balance >= 50000)
            return "Gold";
        else if (balance >= 10000)
            return "Silver";
        else
            return "Regular";
    }

    public void CalculateInterest()
    {
        decimal rate = accountType switch
        {
            "Savings" => 4m,
            "Current" => 0m,
            "Salary" => 3.5m,
            _ => 0m
        };

        decimal futureBalance = balance;

        Console.WriteLine($"Interest Rate: {rate}%");
        Console.WriteLine($"Annual Interest: Rs.{Program.CalculateAnnualInterest(balance, rate)}");

        for (int i = 1; i <= 5; i++)
        {
            futureBalance += Program.CalculateAnnualInterest(futureBalance, rate);
            Console.WriteLine($"Year {i}: Rs.{futureBalance:F2}");
        }
    }

    public void TransferAmount(BankAccount receiver, decimal amount)
    {
        if (isActive && receiver.isActive && amount > 0 &&
            accountNumber != receiver.accountNumber &&
            balance - amount >= MINIMUM_BALANCE)
        {
            balance -= amount;
            receiver.balance += amount;

            AddTransaction("Transfer Sent", amount);
            receiver.AddTransaction("Transfer Received", amount);

            Console.WriteLine("Transfer Successful!");
        }
        else
            Console.WriteLine("Transfer Failed. Check account or balance.");
    }
}

class Program
{
    static void Main()
    {
        List<BankAccount> accounts = new List<BankAccount>();

        DisplayBankName();

        for (int i = 1; i <= 2; i++)
        {
            Console.WriteLine($"\nCreate Account {i}");
            BankAccount account = new BankAccount();
            account.CreateAccount();
            accounts.Add(account);
        }

        Console.WriteLine("\nTwo objects created.");
        Console.WriteLine("Instance variables are separate.");
        Console.WriteLine("Static variables are shared.");

        DemonstrateParameters();

        int choice;

        do
        {
            Console.Clear();
            DisplayMenu();
            choice = ReadInt();

            if (choice == 1)
            {
                BankAccount account = new BankAccount();
                account.CreateAccount();
                accounts.Add(account);
            }
            else if (choice >= 2 && choice <= 8)
            {
                Console.Write("Enter Account Number: ");
                long number = ReadLong();

                BankAccount? selected = null;

                foreach (BankAccount a in accounts)
                {
                    if (a.accountNumber == number)
                    {
                        selected = a;
                        break;
                    }
                }

                if (selected == null)
                    Console.WriteLine("Account Not Found.");
                else if (AuthenticateAccount(selected))
                {
                    switch (choice)
                    {
                        case 2:
                            Console.Write("How many deposits? ");
                            int count = ReadInt();

                            for (int i = 0; i < count; i++)
                            {
                                Console.Write("Deposit Amount: ");

                                if (!decimal.TryParse(Console.ReadLine(), out decimal amount) || amount <= 0)
                                {
                                    Console.WriteLine("Invalid amount. Skipping.");
                                    continue;
                                }

                                selected.Deposit(amount);
                            }
                            break;

                        case 3:
                            Console.Write("Withdrawal Amount: ");
                            selected.Withdraw(ReadDecimal());
                            break;

                        case 4:
                            Console.WriteLine($"Balance: Rs.{selected.CheckBalance()}");
                            break;

                        case 5:
                            selected.DisplayAccountDetails();
                            break;

                        case 6:
                            selected.DisplayTransactions();
                            break;

                        case 7:
                            selected.CalculateInterest();
                            break;

                        case 8:
                            Console.Write("Receiver Account Number: ");
                            long receiverNumber = ReadLong();

                            BankAccount? receiver = null;

                            foreach (BankAccount a in accounts)
                            {
                                if (a.accountNumber == receiverNumber)
                                {
                                    receiver = a;
                                    break;
                                }
                            }

                            if (receiver == null)
                                Console.WriteLine("Receiver Not Found.");
                            else
                            {
                                Console.Write("Transfer Amount: ");
                                selected.TransferAmount(receiver, ReadDecimal());
                            }
                            break;
                    }
                }
            }
            else if (choice == 9)
                DisplayBankStatistics();
            else if (choice == 10)
                Console.WriteLine("Thank You for Using ABC Bank!");
            else
                Console.WriteLine("Invalid Choice.");

            if (choice != 10)
            {
                Console.WriteLine("\nPress any key to continue...");
                Console.ReadKey();
            }

        } while (choice != 10);

        Console.Write("Enter a character: ");
        int value = Console.Read();
        Console.WriteLine($"Integer value: {value}");

        Console.ReadKey();
    }

    public static void DisplayBankName()
    {
        Console.WriteLine("Welcome to " + BankAccount.bankName);
    }

    public static void DisplayMenu()
    {
        Console.WriteLine("\n===== BANKING MANAGEMENT SYSTEM =====");
        Console.WriteLine("1. Create Bank Account");
        Console.WriteLine("2. Deposit Amount");
        Console.WriteLine("3. Withdraw Amount");
        Console.WriteLine("4. Check Balance");
        Console.WriteLine("5. Display Account Details");
        Console.WriteLine("6. Display Transaction History");
        Console.WriteLine("7. Calculate Interest");
        Console.WriteLine("8. Transfer Amount");
        Console.WriteLine("9. Display Bank Statistics");
        Console.WriteLine("10. Exit");
        Console.Write("Enter Choice: ");
    }

    public static void DisplayBankStatistics()
    {
        Console.WriteLine($"Bank: {BankAccount.bankName}");
        Console.WriteLine($"Total Accounts: {BankAccount.totalAccounts}");
        Console.WriteLine($"Total Transactions: {BankAccount.totalTransactions}");
    }

    public static bool ValidateAccountNumber(long number)
    {
        return number > 0;
    }

    public static bool AuthenticateAccount(BankAccount account)
    {
        int attempts = 0;

        while (attempts < 3)
        {
            Console.Write("Enter PIN: ");

            if (Console.ReadLine() == account.pin)
            {
                Console.WriteLine("Login Successful!");
                break;
            }

            attempts++;
            Console.WriteLine("Wrong PIN.");
        }

        if (attempts == 3)
        {
            Console.WriteLine("Account Temporarily Locked.");
            return false;
        }

        return true;
    }

    public static decimal CalculateAnnualInterest(decimal balance, decimal rate)
    {
        return balance * rate / 100;
    }

    public static void UpdateBalance(ref decimal balance, decimal amount)
    {
        balance += amount;
    }

    public static void CalculateLoanDetails(
        decimal loan, decimal rate, int years,
        out decimal interest, out decimal repayment,
        out decimal monthly)
    {
        interest = loan * rate * years / 100;
        repayment = loan + interest;
        monthly = repayment / (years * 12);
    }

    public static void DemonstrateParameters()
    {
        decimal balance = 10000;

        Console.WriteLine("\nPass by Value");
        Console.WriteLine($"Interest: {CalculateAnnualInterest(balance, 4)}");
        Console.WriteLine($"Original Balance: {balance}");

        Console.WriteLine("\nRef Parameter");
        Console.WriteLine($"Before: {balance}");
        UpdateBalance(ref balance, 2000);
        Console.WriteLine($"After: {balance}");

        CalculateLoanDetails(100000, 10, 2,
            out decimal interest, out decimal repayment,
            out decimal monthly);

        Console.WriteLine("\nOut Parameter");
        Console.WriteLine($"Interest: {interest}");
        Console.WriteLine($"Repayment: {repayment}");
        Console.WriteLine($"Monthly Installment: {monthly}");
    }

    public static int ReadInt()
    {
        int value;

        while (!int.TryParse(Console.ReadLine(), out value))
            Console.Write("Enter valid number: ");

        return value;
    }

    public static long ReadLong()
    {
        long value;

        while (!long.TryParse(Console.ReadLine(), out value))
            Console.Write("Enter valid number: ");

        return value;
    }

    public static decimal ReadDecimal()
    {
        decimal value;

        while (!decimal.TryParse(Console.ReadLine(), out value))
            Console.Write("Enter valid amount: ");

        return value;
    }
}
