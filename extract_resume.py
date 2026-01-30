import pdfplumber
import json

pdf_path = r"c:\Users\saurabh.nagaich\Downloads\DotNet_Developer_3Years_CSharp_SQL 1 1.pdf"

with pdfplumber.open(pdf_path) as pdf:
    text = ""
    for page in pdf.pages:
        text += page.extract_text() + "\n"

# Save to JSON
resume_data = {"resume_text": text}

with open("src/assets/resume.json", "w") as f:
    json.dump(resume_data, f, indent=4)

print("Resume extracted to src/assets/resume.json")