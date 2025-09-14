import express from 'express';
import cors from 'cors';
import * as db from './TranscriptManager';

const app: express.Application = express();
const inputPort = 4001;

function initializeServer(): void {
    db.initialize();
    console.log('Initial list of transcripts:');
    console.log(JSON.stringify(db.getAll(), null, 1));
    console.log(`Express server now listening on localhost:${inputPort}`);
}

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/transcripts', (req, res) => {
    console.log('Handling GET/transcripts');
    const data = db.getAll();
    console.log(data);
    res.status(200).send(data);
});

app.post('/transcripts', (req, res) => {
    const studentName: string = req.body.name;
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
    } else {
        res.status(200).send(theTranscript);
    }
});

app.delete('/transcripts/:id', (req, res) => {
    const id = parseInt(req.params.id);
    console.log(`Handling DEL /transcripts, id = ${id}`);
    try {
        db.deleteStudent(id);
        res.sendStatus(200);
    } catch (e) {
        const error = e as Error;
        res.status(404).send(error.toString());
    }
});

app.get('/studentids', (req, res) => {
    const studentName = req.query.name as string;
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
    } catch (e) {
        const error = e as Error;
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
    } catch (e) {
        const error = e as Error;
        res.status(404).send(error.toString());
    }
});

function defaultErrorMessage(method: string, request: string): string {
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