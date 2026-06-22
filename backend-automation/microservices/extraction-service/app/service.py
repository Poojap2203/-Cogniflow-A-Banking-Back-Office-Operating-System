import re
import spacy

nlp = spacy.load("en_core_web_sm")

BAD_PERSON_WORDS = [
    "store", "phone", "invoice", "gst", "total",
    "amount", "date", "payment", "manager", "scan",
    "electronics", "tax"
]


def extract_entities(text: str):

    if not text:
        return {
            "customer_name": None,
            "document_date": None,
            "amount": None,
            "id_number": None
        }

    original_text = text
    text_lower = text.lower()

    entities = {
        "customer_name": None,
        "document_date": None,
        "amount": None,
        "id_number": None
    }

    # ---------------- CUSTOMER NAME ----------------

    # 1️⃣ Strict: exactly two proper words after "Customer Name"
    name_match = re.search(
        r"customer\s*name\s*[:\-]?\s*([a-z]{2,}\s+[a-z]{2,})",
        text_lower
    )

    if name_match:
        candidate = name_match.group(1).strip()

        STOP_WORDS = [
            "item", "description", "address",
            "phone", "city", "invoice", "total"
        ]

        words = candidate.split()
        cleaned = []

        for w in words:
            if w in STOP_WORDS:
                break
            cleaned.append(w)

        entities["customer_name"] = " ".join(cleaned)

    else:
        # 2️⃣ OCR variation like "custoner"
        name_match_alt = re.search(
            r"cust\w*\s*name\s*[:\-]?\s*([a-z]{2,}\s+[a-z]{2,})",
            text_lower
        )

        if name_match_alt:
            entities["customer_name"] = name_match_alt.group(1).strip()

        else:
            # 3️⃣ Fallback using spaCy PERSON entity
            doc = nlp(original_text)
            for ent in doc.ents:
                if ent.label_ == "PERSON":
                    candidate = ent.text.lower().strip()
                    if not any(bad in candidate for bad in BAD_PERSON_WORDS):
                        entities["customer_name"] = candidate
                        break

    # ---------------- DATE ----------------
    date_patterns = [
        r"\d{1,2}/\d{1,2}/\d{4}",
        r"\d{4}-\d{2}-\d{2}",
        r"\d{1,2}-[A-Za-z]{3}-\d{4}"
    ]

    for pattern in date_patterns:
        match = re.search(pattern, original_text)
        if match:
            entities["document_date"] = match.group().lower()
            break

    # ---------------- INVOICE NUMBER ----------------
    id_match = re.search(
        r"(invoice\s*number|inv)[^\w]{0,5}([A-Za-z0-9\-]+)",
        original_text,
        re.I
    )

    if id_match:
        entities["id_number"] = id_match.group(2).strip().lower()

    # ---------------- AMOUNT ----------------
    amount_matches = re.findall(
        r"(grand\s*total|total)[^\d]{0,15}(₹?\s?[\d,]+)",
        original_text,
        re.I
    )

    if amount_matches:
        entities["amount"] = amount_matches[-1][1].replace(",", "").strip()

    return entities
