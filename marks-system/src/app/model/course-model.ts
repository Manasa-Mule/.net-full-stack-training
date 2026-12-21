export interface CourseType {
  id: number;
  courseName: string;
  courseDetails: string;
  startTime: string;
  endTime: string;
  duration: string;
  fees: number;
}

export const courses: CourseType[] = [
  { id: 1, courseName: 'Angular', courseDetails: 'Frontend Web Development', startTime: '09:00 AM', endTime: '11:00 AM', duration: '3 Months', fees: 8000 },
  { id: 2, courseName: 'React JS', courseDetails: 'Modern UI Development', startTime: '11:00 AM', endTime: '01:00 PM', duration: '2 Months', fees: 12000 },
  { id: 3, courseName: 'Java', courseDetails: 'Core Java and OOP Concepts', startTime: '09:00 AM', endTime: '12:00 PM', duration: '4 Months', fees: 18000 },
  { id: 4, courseName: '.NET', courseDetails: 'Full Stack Development', startTime: '02:00 PM', endTime: '04:00 PM', duration: '5 Months', fees: 25000 },
  { id: 5, courseName: 'Python', courseDetails: 'Python Programming', startTime: '10:00 AM', endTime: '12:00 PM', duration: '3 Months', fees: 9500 },
  { id: 6, courseName: 'SQL', courseDetails: 'Database Management', startTime: '01:00 PM', endTime: '03:00 PM', duration: '2 Months', fees: 15000 },
  { id: 7, courseName: 'Web Design', courseDetails: 'HTML, CSS and JavaScript', startTime: '09:00 AM', endTime: '11:00 AM', duration: '2 Months', fees: 7000 },
  { id: 8, courseName: 'Data Science', courseDetails: 'Data Analysis and Visualization', startTime: '03:00 PM', endTime: '05:00 PM', duration: '6 Months', fees: 30000 },
  { id: 9, courseName: 'C Programming', courseDetails: 'Programming Fundamentals', startTime: '10:00 AM', endTime: '12:00 PM', duration: '2 Months', fees: 6000 },
  { id: 10, courseName: 'TypeScript', courseDetails: 'Advanced JavaScript Development', startTime: '02:00 PM', endTime: '04:00 PM', duration: '2 Months', fees: 11000 }
];
