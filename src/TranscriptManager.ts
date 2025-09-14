export type StudentID = number;
export type Student = { studentID: number; studentName: string };
export type Course = string;
export type CourseGrade = { course: Course; grade: number };
export type Transcript = { student: Student; grades: CourseGrade[] };

let transcripts: Transcript[] = [];
let nextStudentID = 1;

export function initialize(): void {
    transcripts = [
        { student: { studentID: 1, studentName: 'Sardor' }, grades: [] },
        { student: { studentID: 2, studentName: 'Jasur' }, grades: [] },
        { student: { studentID: 3, studentName: 'Jasur' }, grades: [] },
        { student: { studentID: 4, studentName: 'Nigora' }, grades: [] }
    ];
    nextStudentID = 5;
}

export function getAll(): Transcript[] {
    return transcripts;
}

export function addStudent(name: string): StudentID {
    const newStudent: Student = { studentID: nextStudentID, studentName: name };
    const newTranscript: Transcript = { student: newStudent, grades: [] };
    transcripts.push(newTranscript);
    return nextStudentID++;
}

export function getTranscript(studentID: number): Transcript | undefined {
    return transcripts.find(t => t.student.studentID === studentID);
}

export function getStudentIDs(studentName: string): StudentID[] {
    return transcripts
        .filter(t => t.student.studentName === studentName)
        .map(t => t.student.studentID);
}

export function deleteStudent(studentID: StudentID): void {
    const index = transcripts.findIndex(t => t.student.studentID === studentID);
    if (index === -1) {
        throw new Error(`No student with id = ${studentID}`);
    }
    transcripts.splice(index, 1);
}

export function addGrade(studentID: StudentID, course: Course, grade: number): void {
    const transcript = getTranscript(studentID);
    if (!transcript) {
        throw new Error(`No student with id = ${studentID}`);
    }

    const existingGrade = transcript.grades.find(g => g.course === course);
    if (existingGrade) {
        throw new Error(`Student ${studentID} already has a grade in course ${course}`);
    }

    transcript.grades.push({ course, grade });
}

export function getGrade(studentID: StudentID, course: Course): number {
    const transcript = getTranscript(studentID);
    if (!transcript) {
        throw new Error(`No student with id = ${studentID}`);
    }

    const courseGrade = transcript.grades.find(g => g.course === course);
    if (!courseGrade) {
        throw new Error(`No grade found for student ${studentID} in course ${course}`);
    }

    return courseGrade.grade;
}