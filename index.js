const express = require("express");
const app = express();

app.get('/', function(req, res) {
    res.send("Hello from API");
});

// Date & Time
app.get('/time', function(req, res) {
    const time = new Date().toLocaleTimeString();
    res.send(`Time is: ${time}`);
});

app.get('/date', function(req, res) {
    const date = new Date().toLocaleDateString();  // corrected
    res.send(`Date is: ${date}`);
});

// Displays name
app.get('/wishes/:name', function(req, res) {
    const name = req.params.name;
    res.send(`Hello ${name}, how are you?`);
});

// Mathematical Calculation
app.get('/square/:n', function(req, res) {
    const n = Number(req.params.n);   // convert to number
    res.send(`Square of ${n} is: ${n * n}`);
});

app.get('/addition/:a/:b', function(req, res) {
    const a = Number(req.params.a);
    const b = Number(req.params.b);
    const c = a + b;
    res.send(`Addition of ${a} and ${b} is: ${c}`);
});

app.listen(9000, function() {
    console.log("API started listening on port 9000...");
});
