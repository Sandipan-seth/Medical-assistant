# 🩺 Medical Information Chatbot (RAG-based)

An AI-powered medical assistant that retrieves accurate information from uploaded medical documents using **Retrieval-Augmented Generation (RAG)**.

---

## 🚀 Overview

This project allows users to upload medical PDFs, process them into embeddings, store them in a vector database, and query them using natural language. The system retrieves relevant chunks and generates answers using an LLM.

---

## 🧠 Architecture

The system works in **3 phases**:

### 📌 Phase 1: Indexing (Offline)

* Upload medical PDFs
* Extract text
* Split into chunks
* Generate embeddings
* Store in Vector Database

### 📌 Phase 2: Retrieval (Query Time)

* User inputs a query
* Convert query into embedding
* Perform similarity search in Vector DB
* Retrieve top relevant chunks

### 📌 Phase 3: Generation (LLM Response)

* Pass retrieved context + query to LLM
* Generate final answer

---

## ⚙️ Tech Stack

* **Language:** Python
* **Framework:** LangChain
* **Embedding Model:** (e.g., OpenAI / HuggingFace)
* **Vector DB:** FAISS / Pinecone / Chroma
* **LLM:** OpenAI / Gemini / Local LLM
* **Frontend:** React / Next.js (optional)

---

## 📂 Project Structure

```
project-root/
│
├── data/                  # Uploaded PDFs
├── vectorstore/           # Stored embeddings
│
├── index.py               # Indexing pipeline
├── query.py               # Query + retrieval logic
├── app.py                 # Backend server (optional)
│
├── requirements.txt
└── README.md
```

---

## 🔧 Installation

### 1. Clone the repo

```bash
git clone https://github.com/your-username/medical-chatbot.git
cd medical-chatbot
```

### 2. Create virtual environment

```bash
python -m venv .venv
.venv\Scripts\activate
```

### 3. Install dependencies

```bash
pip install -r requirements.txt
```

---

## 📥 Phase 1: Indexing (Run Once)

```bash
python index.py
```

### What it does:

* Loads PDFs from `/data`
* Splits into chunks
* Generates embeddings
* Stores in vector database

---

## 💬 Phase 2: Querying

```bash
python query.py
```

### Flow:

1. User enters a question
2. Query is embedded
3. Similar chunks retrieved
4. LLM generates response

---

## 🌐 Phase 3: UI (Optional)

You can build a frontend using:

* React / Next.js
* Chat interface (like ChatGPT)

Backend API can be connected via:

* Flask / FastAPI

---

## 🧪 Example Query

```
What are the symptoms of diabetes?
```

### Output:

* Retrieved relevant document chunks
* LLM-generated answer based on context

---

## ⚠️ Disclaimer

This project is for **educational purposes only**.
It should NOT be used as a substitute for professional medical advice.

---

## 🔥 Future Improvements

* ✅ Add chat memory
* ✅ Support multiple documents
* ✅ Add citations (source tracking)
* ✅ Use hybrid search (BM25 + embeddings)
* ✅ Deploy with Docker

---

## 👨‍💻 Author

Your Name
GitHub: https://github.com/your-username

---

## ⭐ Contribute

Feel free to fork this repo and improve it!

---

## 📜 License

MIT License
