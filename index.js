const express = require("express");
const app = express();
const path = require("path");



// app.get("/", (req, res) => {
//   res.send("Home Page");
// });

app.use(express.json());
// app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

const { v4: uuidv4 } = require("uuid");

let database = {};



app.post("/submit", (req, res) => {

    const id = uuidv4();

    database[id] = {
        data: req.body,
        status: "pending"
    };

    // simulate async processing
    setTimeout(() => {
        database[id].status = "completed";
        console.log("Task completed for ID:", id);
    }, 5000);


app.get("/status/:id", (req, res) => {

    const record = database[req.params.id];

    if (!record) {
        return res.status(404).json({ error: "Not found" });
    }

    res.json({ status: record.status });

});







    res.json({ id });

});






app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
