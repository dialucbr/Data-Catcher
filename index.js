// At the top of your index.js file, add the 'fs' module right below express:
const express = require('express');
const fs = require('fs'); // <--- ADD THIS LINE
const app = express();
const PORT = 3000;

app.use(express.json());

// UPDATE YOUR POST ROUTE TO LOOK LIKE THIS:
app.post('/submit-form', (req, res) => {
    const formData = req.body;

    console.log("--- Caught New Form Data! ---");
    console.log(formData);

    // 1. Define where we want to save our database file
    const filePath = './submissions.json';

    // 2. Read the existing file first so we don't overwrite old data
    fs.readFile(filePath, 'utf8', (err, data) => {
        let existingRecords = [];

        // If the file already exists and isn't empty, parse the old data into a JS array
        if (!err && data) {
            existingRecords = JSON.parse(data);
        }

        // 3. Add the brand new form submission into our array
        existingRecords.push(formData);

        // 4. Save the updated array back onto your hard drive
        // JSON.stringify turns the JavaScript array back into clean text format
        fs.writeFile(filePath, JSON.stringify(existingRecords, null, 2), (writeErr) => {
            if (writeErr) {
                console.error("Failed to save data:", writeErr);
                return res.status(500).json({ error: "Could not save data." });
            }

            // 5. Send the success response ONLY after the file is securely saved
            res.status(200).json({
                message: "Data caught and securely saved to the database!",
                totalSubmissions: existingRecords.length
            });
        });
    });
});

app.listen(PORT, () => {
    console.log(`Server is running and listening on http://localhost:${PORT}`);
});