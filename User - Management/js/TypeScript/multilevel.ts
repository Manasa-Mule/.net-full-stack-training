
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

class GraduateStudent extends Student {
    researchTopic: string;

    constructor(
        name: string,
        age: number,
        rollNo: number,
        course: string,
        researchTopic: string
    ) {
        super(name, age, rollNo, course);
        this.researchTopic = researchTopic;
    }

    submitThesis(): void {
        console.log("Thesis submitted on:", this.researchTopic);
    }

    publishPaper(): void {
        console.log("Research paper published.");
    }
}

const graduate = new GraduateStudent(
    "Manasa", 21, 101, "IT", "Artificial Intelligence"
);

console.log("----- Multilevel Inheritance -----");
graduate.displayPerson();
console.log("Roll Number:", graduate.rollNo);
console.log("Course:", graduate.course);
graduate.attendClass();
console.log("Research Topic:", graduate.researchTopic);
graduate.submitThesis();
graduate.publishPaper();
