
---

# 📘 **CodeReviewAgent – Documentation**

```markdown
# CodeReviewAgent

A CLI-based AI Code Review Agent using OpenAI's GPT models.  
It scans your project files, analyzes them in chunks, and generates structured code reviews.

---

## 🗂 Project Structure

```

CodeReviewAgent/
├── agent/
│   ├── analyze.js         # Main AI engine, handles file chunking, OpenAI calls, and review aggregation
│   └── reviewerPrompt.js  # Contains system prompt and chunk prompt template
├── utils/
│   ├── chunker.js         # Splits large files into smaller chunks
│   └── fileScanner.js     # Scans directories and reads code files
├── index.js               # CLI entry point
├── package.json           # Node.js project manifest
├── .env                   # Stores OPENAI_API_KEY
└── code-review-report.md  # Generated after running the agent

````

---

## 🔧 Libraries Used

- **openai** – To interact with GPT models  
- **inquirer** – CLI prompt for folder selection  
- **chalk** – Colored terminal output  
- **glob** – Recursive file scanning  
- **dotenv** – Load `.env` variables  

Install all dependencies:

```bash
npm install openai inquirer chalk glob dotenv
````

---

## 📝 File Breakdown

### 1️⃣ `index.js`

* Entry point for the CLI
* Asks the user which folder to review
* Calls `scanProjectFiles()` to gather all supported files
* Calls `analyzeProject()` to perform AI review
* Shows progress in terminal

### 2️⃣ `utils/fileScanner.js`

* Recursively scans folders for code files
* Supports `.js, .ts, .jsx, .tsx, .py, .java, .go, .rs, .php, .json`
* Ignores `node_modules`, `.git`, `dist`, `build`
* Returns an array of objects: `{ path, content }`

### 3️⃣ `utils/chunker.js`

* Splits large files into smaller chunks (~8000 chars by default)
* Returns array of objects: `{ index, content }`
* Ensures OpenAI context limits are respected

### 4️⃣ `agent/reviewerPrompt.js`

* Contains **SYSTEM_PROMPT** → defines AI role and structured output
* `buildUserPrompt()` → templates prompts for each chunk with file path and chunk index

### 5️⃣ `agent/analyze.js`

* Core AI engine
* Loops through files → chunks → sends to OpenAI → collects responses
* Prints review in terminal
* Saves final markdown report: `code-review-report.md`

---

## 🔄 Flow of the Project

1. **User Input (CLI)**

   * User chooses folder to review via `inquirer`

2. **File Scanning**

   * `fileScanner.js` finds all supported code files
   * Returns array of `{ path, content }`

3. **Chunking**

   * Each file is passed to `chunker.js`
   * Large files split into manageable chunks

4. **Prompt Generation**

   * `reviewerPrompt.js` creates structured prompts for GPT
   * Uses `SYSTEM_PROMPT` + chunk content

5. **AI Review**

   * `analyze.js` calls OpenAI’s API per chunk
   * Collects and merges reviews per file

6. **Output**

   * Prints review to terminal with colored formatting
   * Saves a markdown report: `code-review-report.md`

---

## 🚀 How to Test

1. Make sure you have a `.env` file with:

```
OPENAI_API_KEY=your_openai_api_key
```

2. Run the CLI:

```bash
node index.js
```

3. Select the folder to review (default is `./src`)
4. Wait for the agent to process all files (progress shown in terminal)
5. After completion:

   * Reviews appear in terminal
   * Full report saved as `code-review-report.md`

---

## ✅ Example Output (Terminal)

```
🚀 Code Review Agent
----------------------------------
📁 Which folder do you want to review? ./src

🔍 Scanning project files...

📄 Found 3 code files.

🤖 Sending files to AI for review...

📄 Reviewing file: src/app.js
   → Analyzing chunk 1/1...

✔ Finished reviewing: src/app.js

📄 Reviewing file: src/utils/helper.js
   → Analyzing chunk 1/1...

✔ Finished reviewing: src/utils/helper.js

✨ Review complete!
📘 Saved report: code-review-report.md
```
