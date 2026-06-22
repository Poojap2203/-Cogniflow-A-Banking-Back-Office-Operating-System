import requests
from datetime import datetime
from fastapi import UploadFile, HTTPException
from app.db import SessionLocal
from app.models import Document
from app.config import OCR_URL, PREPROCESS_URL, EXTRACT_URL, CONFIDENCE_URL



def process_file(file: UploadFile):

    db = SessionLocal()

    try:
        files = {
            "file": (file.filename, file.file, file.content_type)
        }

        ocr_res = requests.post(OCR_URL, files=files)
        raw_text = ocr_res.json()["raw_text"]

        prep_res = requests.post(PREPROCESS_URL, json={"text": raw_text})
        clean_text = prep_res.json()["text"]

        extract_res = requests.post(EXTRACT_URL, json={"text": clean_text})
        entities = extract_res.json()["entities"]

        conf_res = requests.post(CONFIDENCE_URL, json={"entities": entities})
        confidence = conf_res.json()["confidence"]

        new_doc = Document(
            file_name=file.filename,
            customer_name=entities.get("customer_name"),
            document_date=entities.get("document_date"),
            amount=entities.get("amount"),
            id_number=entities.get("id_number"),
            confidence=confidence,
            created_at=datetime.utcnow()
        )

        db.add(new_doc)
        db.commit()

        return {
            "entities": entities,
            "confidence": confidence
        }

    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=str(e))

    finally:
        db.close()


def get_all_documents():
    db = SessionLocal()
    try:
        return db.query(Document).all()
    finally:
        db.close()


def get_document(doc_id: int):
    db = SessionLocal()
    try:
        return db.query(Document).filter(Document.id == doc_id).first()
    finally:
        db.close()
