# 🚀 Cogniflow Project - Run Instructions
---login credentials 
 username=Pooja12345
 password=Pooja@12
---


## 📌 Project Structure

This project contains 3 main components:

1. **Frontend (React)**
2. **Backend API (.NET Core)**
3. **Automation Backend (Python - OCR/AI)**

---

## ⚙️ Prerequisites

Make sure the following are installed:

* Node.js (v16+)
* .NET SDK (v6 or above)
* Python (v3.8+)
* pip

---

## ▶️ Step 1: Run .NET Backend (API)

1. Open Visual Studio
2. Open `backend-dotnet` project
3. Click **Run (▶️)**

OR via terminal:

cd backend-dotnet
dotnet restore
dotnet run

👉 Swagger will open automatically
Example: https://localhost:5001/swagger

---

## ▶️ Step 2: Run Python Automation Backend

Open terminal:

cd backend-automation

# Create virtual environment (first time only)

python -m venv venv

# Activate (Windows)

venv\Scripts\activate

# Install dependencies

pip install -r requirements.txt

# Run server

python app.py
# 🚀 Cogniflow - Run Guide

## 📌 Microservices

| Service Name            | Port |
| ----------------------- | ---- |
| Gateway Service         | 8000 |
| Confidence Service      | 8001 |
| Text Preprocess Service | 8002 |
| Extraction Service      | 8006 |
| OCR Service             | 8007 |

---

## ▶️ How to Run

### 1. Start Python Microservices

Open separate terminals and run:

OCR Service:
cd backend-automation/ocr-service
python -m uvicorn app.main:app --reload --port 8007

Extraction Service:
cd backend-automation/extraction-service
python -m uvicorn app.main:app --reload --port 8006

Preprocess Service:
cd backend-automation/preprocess-service
python -m uvicorn app.main:app --reload --port 8002

Confidence Service:
cd backend-automation/confidence-service
python -m uvicorn app.main:app --reload --port 8001

Gateway Service:
cd backend-automation/gateway
python -m uvicorn app.main:app --reload --port 8000

Gateway Swagger: http://127.0.0.1:8000/docs
remember to add /docs to http url


## 🌐 URLs

Frontend: http://localhost:3000
Gateway Swagger: http://127.0.0.1:8000/docs

---

## ⚠️ Important

* Start all microservices before using Gateway
* If any service is not running → error will occur
* Keep all terminals running

---


## ⚠️ Important Notes

* Ensure all 3 services are running simultaneously
* Check ports:

  * React → 3000
  * .NET → 5000/7000
  * Python → 8000
* Update API URLs in frontend if required



