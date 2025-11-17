
//Assignment model
class Assignment {
  constructor(title, dueDate) {
    this.title = title;
    this.dueDate = dueDate;
  }

  printAssignment() {
    console.log('   Title: ' + this.title + ' | Due Date: ' + this.dueDate);
  }
}

//Metadata + assignment collection.
class Course {
  constructor(courseName, instructor, creditHours, assignments) {
    this.courseName = courseName;
    this.instructor = instructor;
    this.creditHours = creditHours;

    //Keep assignments as an array.
    this.assignments = Array.isArray(assignments) ? assignments : [];
  }

  //Logs course details then prints each assignment 
  courseInfo() {
    console.log(
      'Course: ' + this.courseName +
      ' | Instructor: ' + this.instructor +
      ' | Credit Hours: ' + this.creditHours
    );
    console.log('Assignments >>>');
    for (const a of this.assignments) a.printAssignment();
  }
}

//Object creation
const hw1 = new Assignment('Project Proposal', 'Jan 15');
const hw2 = new Assignment('Midterm Report', 'Feb 20');
const hw3 = new Assignment('Final Project', 'Mar 30');
const hw4 = new Assignment('Presentation Slides', 'Apr 10');

//Required identifiers 
let c1 = new Course('Software Engineering', 'Dr. Pepper', 3, [hw1, hw2]);
let c2 = new Course('Data Science', 'Dr. Evil', 6, [hw3, hw4]);

//Output
c1.courseInfo();
c2.courseInfo();
