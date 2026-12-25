Nova AI Bot — Local Knowledge Memory
Nova is a lightweight website chatbot that answers questions using a local knowledge.json file. This version is designed to work without an external AI API.
Files
knowledge.json — Nova's local question-and-answer knowledge.
index.html — the website interface (if included in your project).
server.js / package.json — optional server files, if your project uses Node.js.
Keep knowledge.json in the location expected by your website code. If your website loads it from the same folder as index.html, place it there.
Install the 6 MiB knowledge file
Download knowledge_6mb_download.zip.
Extract the ZIP archive.
Find the file named knowledge.json.
Copy it into your website project's expected location.
If prompted, replace the old knowledge.json after keeping a backup.
Reload the website and test Nova with questions such as:
Who are you?
What is Android?
What is eFootball?
What is photosynthesis?
Important: what “6 MB memory” means
The supplied JSON file is exactly 6 MiB (6,291,456 bytes). It contains 131 question-and-answer entries. The file is padded with whitespace to reach the requested file size; the padding does not add knowledge, intelligence, or conversation memory.
Nova's answers come from the entries in the JSON file. A local keyword-matching chatbot does not automatically learn from conversations and cannot answer every question like a large language model.
Add or edit knowledge
Each knowledge entry uses this structure:
{
  "keywords": [
    "example question",
    "another way to ask"
  ],
  "answer": "This is Nova's answer."
}
To add an entry:
Open knowledge.json in a text or code editor.
Add a new object inside the outer JSON array.
Give it one or more useful keywords.
Write the answer in the answer field.
Save the file and reload the website.
JSON formatting rules:
Use double quotes around property names and text values.
Separate entries with commas.
Do not put a comma after the final entry.
Keep the outer [ and ] array brackets.
Troubleshooting
Nova does not answer a question
Try a shorter question with a keyword that exists in the knowledge file.
Add more keywords that match the ways people might ask the question.
Check that the website is loading the correct knowledge.json file.
The website cannot load the file
Confirm the filename is exactly knowledge.json.
Confirm it is in the path used by the website's code.
If using a web server, check the browser console and server logs for file-loading errors.
The JSON file will not load
Check that the JSON syntax is valid.
Make sure the file was extracted from the ZIP before placing it in the project.
Privacy and security
The knowledge file is plain text and can be read by anyone who can access it through your website. Do not put passwords, private tokens, API keys, or personal information in it. Keep server secrets in protected server-side environment variables, not in public website files.
License and customization
This README does not assign a software licence to Nova or to any third-party assets used by your project. Check the licences for any code, images, fonts, or other assets before redistributing them.
