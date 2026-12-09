abstract class Person {
    name?: string;
    age?: number;
    email?: string;
    constructor(name: string, age: number, email: string) {
        this.name=name;
        this.age=age;
        this.email=email;
    }
    abstract displayDetails(): void;
}

class Student extends Person {
    constructor(name: string, age: number, email: string) {
        super(name, age, email)
    }
    displayDetails(): void {
        console.log("Name : ", this.name);
        console.log("Email : ", this.email);
        console.log("Age : ", this.age);
    }
    study():void{
        console.log(`Student studied Well...`);
    }
    writeExam(){
        console.log(`student done their Exam...`);
    }
}

 let std1=new Student("Geeta",25,"geeta@gmail.com");
 std1.displayDetails()
 std1.study()
 std1.writeExam()


 let std2=new Student("Kavya",22, "kavya@gmail.com")
 std2.displayDetails();
 std2.study();
 std2.writeExam()
 class Staff extends Person {
    constructor(name: string, age: number, email: string) {
        super(name, age, email);
    }

    displayDetails(): void {
        console.log("Name : ", this.name);
        console.log("Email : ", this.email);
        console.log("Age : ", this.age);
    }

    teach(): void {
        console.log(`student is Teaching...`);
    }

    evaluate(): void {
        console.log(`student is Evaluating Papers...`);
    }
}

class Principle extends Person {
    constructor(name: string, age: number, email: string) {
        super(name, age, email);
    }

    displayDetails(): void {
        console.log("Name : ", this.name);
        console.log("Email : ", this.email);
        console.log("Age : ", this.age);
    }

    manageCollege(): void {
        console.log(`student is Managing the College...`);
    }
}

let staff1 = new Staff("Ram", 35, "ram@gmail.com");
staff1.displayDetails();
staff1.teach();
staff1.evaluate();

let principle1 = new Principle("Surii", 45, "surii@gmail.com");
principle1.displayDetails();
principle1.manageCollege();