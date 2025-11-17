
//Assignment constructor
function Assignment(title, dueDate) {
  this.title = title;
  this.dueDate = dueDate;
}

//Prints one assignment line
Assignment.prototype.printAssignment = function () {
  console.log('   Title: ' + this.title + ' | Due Date: ' + this.dueDate);
};

//Course constructor
function Course(courseName, instructor, creditHours, assignments) {
  this.courseName = courseName;
  this.instructor = instructor;
  this.creditHours = creditHours;

//Assignment arguments property is always an array
  this.assignments = Array.isArray(assignments) ? assignments : [];
}

//Logs course info then prints each assignment 
Course.prototype.courseInfo = function () {
  console.log(
    'Course: ' + this.courseName +
    ' | Instructor: ' + this.instructor +
    ' | Credit Hours: ' + this.creditHours
  );

  console.log('Assignments >>>');

  //Delegates display logic to Assignment.printAssignment()
  for (const a of this.assignments) {
    a.printAssignment();
  }
};

//Assignment instances
const projectProposal = new Assignment('Project Proposal', 'Jan 15');
const midtermReport = new Assignment('Midterm Report', 'Feb 20');
const finalProject = new Assignment('Final Project', 'Mar 30');
const presentationSlides = new Assignment('Presentation Slides', 'Apr 10');

//Course instances 
let c1 = new Course('Software Engineering', 'Dr. Pepper', 3, [projectProposal, midtermReport]);
let c2 = new Course('Data Science', 'Dr. Evil', 6, [finalProject, presentationSlides]);

//Output
c1.courseInfo();
c2.courseInfo();
