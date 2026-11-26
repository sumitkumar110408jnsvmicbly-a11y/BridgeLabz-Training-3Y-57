"use strict";

class Student {
  constructor(name, marks) {
    this.name = name;
    this.marks = marks;
  }

  calculateAverage() {
    const total = this.marks.reduce((sum, mark) => sum + mark, 0);
    return total / this.marks.length;
  }

  getGrade() {
    const average = this.calculateAverage();
    if (average >= 80) return "A";
    if (average >= 60) return "B";
    if (average >= 40) return "C";
    return "F";
  }
}

const students = [
  new Student("Amit", [85, 90, 78, 92, 88]),
  new Student("Sara", [65, 70, 58, 62, 66]),
  new Student("Ravi", [35, 42, 28, 39, 31])
];

students.forEach(student => {
  console.log(`${student.name}: Marks = [${student.marks.join(", ")}] | Average = ${student.calculateAverage().toFixed(2)} | Grade = ${student.getGrade()}`);
});
