from flask import Flask, request, jsonify
from flask_cors import CORS
import PyPDF2
app = Flask(__name__)
CORS(app)
@app.route('/')
def home():
    return "Server is running!"

@app.route('/upload', methods=['POST'])
def upload_file():
    file = request.files['file']
    reader = PyPDF2.PdfReader(file)

    text = ""
    for page in reader.pages:
        text += page.extract_text() or ""

    skills = ["python","java","react","mysql","javascript","css","devops"]
    found_skills = [skill for skill in skills if skill in text.lower()]

    experience_keywords = ["intern","experience","project","worked"]
    found_exp = [word for word in experience_keywords if word in text.lower()]

    score = round((len(found_skills) / len(skills)) * 100,2)
    suggestions = []

    if "python" not in found_skills:
        suggestions.append("Learn Python")

    if "mysql" not in found_skills:
        suggestions.append("Learn MySQL")

    if "javascript" in found_skills:
        suggestions.append("learn advanced frameworks like react or node.js")

    if len(found_exp) == 0:
        suggestions.append("Add some project experience")

    summary = "Your resume has" + str (len(found_skills)) +"skills."

    return jsonify({
        "skills": found_skills,
        "score": score,
        "experience": found_exp,
        "suggestions": suggestions,
        "summary":summary
    })

if __name__ == "__main__":
    app.run(debug=True)
