"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const db = __importStar(require("./TranscriptManager"));
const app = (0, express_1.default)();
const inputPort = 4001;
function initializeServer() {
    db.initialize();
    console.log('Initial list of transcripts:');
    console.log(JSON.stringify(db.getAll(), null, 1));
    console.log(`Express server now listening on localhost:${inputPort}`);
}
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
app.get('/transcripts', (req, res) => {
    console.log('Handling GET/transcripts');
    const data = db.getAll();
    console.log(data);
    res.status(200).send(data);
});
app.post('/transcripts', (req, res) => {
    const studentName = req.body.name;
    const studentID = db.addStudent(studentName);
    console.log(`Handling POST/transcripts name=${studentName}, id=${studentID}`);
    res.status(200).send({ studentID: studentID });
});
app.get('/transcripts/:id', (req, res) => {
    const id = req.params.id;
    console.log(`Handling GET /transcripts/:id id = ${id}`);
    const theTranscript = db.getTranscript(parseInt(id));
    if (theTranscript === undefined) {
        res.status(404).send(`No student with id = ${id}`);
    }
    else {
        res.status(200).send(theTranscript);
    }
});
app.delete('/transcripts/:id', (req, res) => {
    const id = parseInt(req.params.id);
    console.log(`Handling DEL /transcripts, id = ${id}`);
    try {
        db.deleteStudent(id);
        res.sendStatus(200);
    }
    catch (e) {
        const error = e;
        res.status(404).send(error.toString());
    }
});
app.get('/studentids', (req, res) => {
    const studentName = req.query.name;
    console.log(`Handling GET /studentids?name=${studentName}`);
    const ids = db.getStudentIDs(studentName);
    console.log(`ids = ${ids}`);
    res.status(200).send(ids);
});
app.post('/transcripts/:id/:course', (req, res) => {
    const studentID = parseInt(req.params.id);
    const course = req.params.course;
    const grade = parseInt(req.body.grade);
    console.log(`Handling POST /transcripts/${studentID}/${course} grade=${grade}`);
    try {
        db.addGrade(studentID, course, grade);
        res.status(200).send('OK');
    }
    catch (e) {
        const error = e;
        res.status(400).send(error.toString());
    }
});
app.get('/transcripts/:id/:course', (req, res) => {
    const studentID = parseInt(req.params.id);
    const course = req.params.course;
    console.log(`Handling GET /transcripts/${studentID}/${course}`);
    try {
        const grade = db.getGrade(studentID, course);
        res.status(200).send({ studentID, course, grade });
    }
    catch (e) {
        const error = e;
        res.status(404).send(error.toString());
    }
});
function defaultErrorMessage(method, request) {
    return `unknown ${method} request "${request}"`;
}
app.get('*', (req, res) => {
    console.log(defaultErrorMessage('GET', req.path));
    res.sendStatus(404);
});
app.post('*', (req, res) => {
    console.log(defaultErrorMessage('POST', req.path));
    res.sendStatus(404);
});
app.delete('*', (req, res) => {
    console.log(defaultErrorMessage('DELETE', req.path));
    res.sendStatus(404);
});
app.listen(inputPort, initializeServer);
