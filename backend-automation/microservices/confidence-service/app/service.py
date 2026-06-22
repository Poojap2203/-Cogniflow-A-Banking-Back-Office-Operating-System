def calculate_confidence(entities: dict):

    score = 0.0

    if entities.get("customer_name"):
        score += 0.25

    if entities.get("document_date"):
        score += 0.25

    if entities.get("amount"):
        score += 0.25

    if entities.get("id_number"):
        score += 0.25

    score = round(score, 2)

    status = "AUTO_APPROVED"

    if score < 0.75:
        status = "HITL_REQUIRED"

    return {
        "confidence_score": score,
        "status": status
    }