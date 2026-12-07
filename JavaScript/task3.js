let employees = [
    { id: 101, name: "Manasa", salary: 30000, experience: 2 },
    { id: 102, name: "Anusha", salary: 45000, experience: 4 },
    { id: 103, name: "Ammu", salary: 25000, experience: 1 },
    { id: 104, name: "Kavya", salary: 60000, experience: 5 }
];
function displayEmployees() {
    console.log("\nAll Employees:");
    employees.forEach(function(employee) {
        console.log(employee.id, employee.name, employee.salary);
    });
}
employees.push({
    id: 105,
    name: "Priya",
    salary: 35000,
    experience: 3
});
console.log("After Adding Employee:", employees);
let searchedEmployee = employees.find(function(employee) {
    return employee.id === 103;
});
console.log("\nSearched Employee:", searchedEmployee);
let eligibleEmployees = employees.filter(function(employee) {
    return employee.experience >= 3;
});
console.log("\nExperienced Employees:", eligibleEmployees);
let employeeNames = employees.map(function(employee) {
    return employee.name;
});
console.log("\nEmployee Names:", employeeNames);
let totalSalary = employees.reduce(function(total, employee) {
    return total + employee.salary;
}, 0);
console.log("\nTotal Salary:", totalSalary);
let sortedEmployees = [...employees].sort(function(a, b) {
    return a.salary - b.salary;
});
console.log("\nEmployees Sorted by Salary:", sortedEmployees);
let reversedEmployees = [...employees].reverse();
console.log("\nReversed Employees:", reversedEmployees);
let firstThree = employees.slice(0, 3);
console.log("\nFirst Three Employees:", firstThree);
employees.splice(1, 1);
console.log("\nAfter Removing Employee:", employees);
let names = employees.map(function(employee) {
    return employee.name;
});
console.log("\nEmployee List:", names.join(", "));
let employee = employees[0];
let promotion = employee.experience >= 3 && employee.salary >= 30000;
let status = promotion ? "Eligible for Promotion" : "Not Eligible";
console.log("\nPromotion Status:", status);
displayEmployees();