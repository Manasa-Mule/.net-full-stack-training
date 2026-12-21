
class Person {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }

    displayPerson(): void {
        console.log("Name:", this.name);
        console.log("Age:", this.age);
    }
}

class Student extends Person {
    rollNo: number;
    course: string;

    constructor(name: string, age: number, rollNo: number, course: string) {
        super(name, age);
        this.rollNo = rollNo;
        this.course = course;
    }

    attendClass(): void {
        console.log(this.name, "is attending class.");
    }
}

const student = new Student("Manasa", 21, 101, "Information Technology");

console.log("----- Single Inheritance -----");
student.displayPerson();
console.log("Roll Number:", student.rollNo);
console.log("Course:", student.course);
student.attendClass();
