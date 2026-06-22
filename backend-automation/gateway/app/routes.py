from fastapi import APIRouter, UploadFile, File
from app.services import process_file, get_all_documents, get_document

router = APIRouter()


@router.post("/process")
def process_document(file: UploadFile = File(...)):
    return process_file(file)


@router.get("/documents")
def documents():
    return get_all_documents()


@router.get("/documents/{doc_id}")
def document(doc_id: int):
    return get_document(doc_id)


@router.get("/health")
def health():
    return {"status": "Gateway running"}
