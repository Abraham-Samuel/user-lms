const KEY = "students";

function studentsData(student) {
  return {
    ...student,
    id: student.id,
  };
}

export function getStudents() {
  const students = JSON.parse(localStorage.getItem(KEY)) || [];
  return students.map(studentsData);
}

export function saveStudents(students) {
  localStorage.setItem(KEY, JSON.stringify(students.map(studentsData)));
}