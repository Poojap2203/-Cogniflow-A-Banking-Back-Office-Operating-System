from fastapi import FastAPI
from pydantic import BaseModel
from app.service import calculate_confidence

app = FastAPI(title="Confidence Service")

# -------- Request Model --------

class EntityRequest(BaseModel):
    customer_name: str | None = None
    document_date: str | None = None
    amount: str | None = None
    id_number: str | None = None


# -------- In-Memory Storage (Demo) --------

documents = {}

# -------- Calculate Confidence --------

@app.post("/confidence")
def get_confidence(data: EntityRequest):

    entities = data.dict()

    result = calculate_confidence(entities)

    doc_id = len(documents) + 1

    documents[doc_id] = {
        "doc_id": doc_id,
        "customer_name": entities.get("customer_name"),
        "document_date": entities.get("document_date"),
        "amount": entities.get("amount"),
        "id_number": entities.get("id_number"),
        "confidence_score": result["confidence_score"],
        "status": result["status"]
    }

    return documents[doc_id]


# -------- HITL Review API --------

@app.get("/hitl/review/{doc_id}")
def get_review(doc_id: int):

    if doc_id not in documents:
        return {"error": "Document not found"}

    return documents[doc_id]


# -------- Save Edits --------

@app.post("/hitl/save/{doc_id}")
def save_edits(doc_id: int, data: EntityRequest):

    if doc_id not in documents:
        return {"error": "Document not found"}

    documents[doc_id].update(data.dict())

    return {
        "message": "Changes saved",
        "document": documents[doc_id]
    }


# -------- Approve Document --------

@app.post("/hitl/approve/{doc_id}")
def approve_document(doc_id: int):

    if doc_id not in documents:
        return {"error": "Document not found"}

    documents[doc_id]["status"] = "APPROVED"

    return {
        "message": "Document approved",
        "document": documents[doc_id]
    }


# -------- Reject Document --------

@app.post("/hitl/reject/{doc_id}")
def reject_document(doc_id: int):

    if doc_id not in documents:
        return {"error": "Document not found"}

    documents[doc_id]["status"] = "REJECTED"

    return {
        "message": "Document rejected",
        "document": documents[doc_id]
    }