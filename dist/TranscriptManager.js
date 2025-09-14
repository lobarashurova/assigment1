"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.initialize = initialize;
exports.getAll = getAll;
exports.addStudent = addStudent;
exports.getTranscript = getTranscript;
exports.getStudentIDs = getStudentIDs;
exports.deleteStudent = deleteStudent;
exports.addGrade = addGrade;
exports.getGrade = getGrade;
let transcripts = [];
let nextStudentID = 1;
function initialize() {
    transcripts = [
        { student: { studentID: 1, studentName: 'Sardor' }, grades: [] },
        { student: { studentID: 2, studentName: 'Jasur' }, grades: [] },
        { student: { studentID: 3, studentName: 'Jasur' }, grades: [] },
        { student: { studentID: 4, studentName: 'Nigora' }, grades: [] }
    ];
    nextStudentID = 5;
}
function getAll() {
    return transcripts;
}
function addStudent(name) {
    const newStudent = { studentID: nextStudentID, studentName: name };
    const newTranscript = { student: newStudent, grades: [] };
    transcripts.push(newTranscript);
    return nextStudentID++;
}
function getTranscript(studentID) {
    return transcripts.find(t => t.student.studentID === studentID);
}
function getStudentIDs(studentName) {
    return transcripts
        .filter(t => t.student.studentName === studentName)
        .map(t => t.student.studentID);
}
function deleteStudent(studentID) {
    const index = transcripts.findIndex(t => t.student.studentID === studentID);
    if (index === -1) {
        throw new Error(`No student with id = ${studentID}`);
    }
    transcripts.splice(index, 1);
}
function addGrade(studentID, course, grade) {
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
function getGrade(studentID, course) {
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
