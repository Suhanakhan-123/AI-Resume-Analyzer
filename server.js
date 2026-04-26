const express = require("express");
const app = express();
app.get("/", (req, res) => {
    res.send(`
<!DOCTYPE html>
<html>
<head>
<style>
body {
    font-family: 'Segoe UI', sans-serif;
    background: linear-gradient(135deg, #667eea, #764ba2);
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
}
.container {
    background: white;
    padding: 30px;
    width: 420px;
    border-radius: 15px;
    text-align: center;
    box-shadow: 0 10px 25px rgba(0,0,0,0.2);
}
</style>
</head>

<body>
<div class="container">
<h1>Upload Resume</h1>

<input type="file" id="fileInput" />
<button onclick="uploadFile()">Upload</button>

<h2>Result:</h2>
<div id="result"></div>
</div>

<script>
async function uploadFile() {
    const file = document.getElementById("fileInput").files[0];

    if (!file) {
        alert("Please select a file!");
        return;
    }

    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch("http://127.0.0.1:5000/upload", {
        method: "POST",
        body: formData
    });

    const data = await response.json();

    document.getElementById("result").innerHTML = \`"Analyzing resume.....";
    <p style="font-size:22px; color:#2ecc71;"><b>Score:</b> \${data.score}%</p>
    <p><b>Skills:</b>
${data.skills.map(skill => `<span style="
    background:#0072ff;
    color:white;
    padding:5px 10px;
    margin:3px;
    border-radius:8px;
    display:inline-block;
">${skill}</span>`).join("")}
</p>
    <p><b>Experience:</b> \${data.experience.join(", ")}</p>
    <p style="color:red;"><b>Suggestions:</b> \${data.suggestions.join(", ")}</p>
    <p><b>Summary:</b> \${data.summary || "No summary available"}</p>
    \`;
}
</script>

</body>
</html>
    `);
});
    
app.listen(3000,()=>{
    console.log("Server running on http://localhost:3000");
});