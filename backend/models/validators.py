"""
validators.py — Request payload validation helpers.

Each function returns a tuple: (is_valid: bool, error_message: str | None).
Route handlers call these before touching the database.
"""


def validate_trip_payload(data: dict) -> tuple[bool, str | None]:
    """Validate payload for creating a trip."""
    if not data:
        return False, "Request body is missing."
    if not data.get("user_id"):
        return False, "user_id is required."
    if not data.get("trip_name") or not str(data["trip_name"]).strip():
        return False, "trip_name is required."
    if not data.get("start_date"):
        return False, "start_date is required."
    if not data.get("end_date"):
        return False, "end_date is required."
    return True, None


def validate_stop_payload(data: dict) -> tuple[bool, str | None]:
    """Validate payload for adding a stop to a trip."""
    if not data:
        return False, "Request body is missing."
    if not data.get("city_name") or not str(data["city_name"]).strip():
        return False, "city_name is required."
    if not data.get("arrival_date"):
        return False, "arrival_date is required."
    if not data.get("departure_date"):
        return False, "departure_date is required."
    return True, None


def validate_activity_payload(data: dict) -> tuple[bool, str | None]:
    """Validate payload for adding an activity to a stop."""
    if not data:
        return False, "Request body is missing."
    if not data.get("activity_name") or not str(data["activity_name"]).strip():
        return False, "activity_name is required."
    cost = data.get("estimated_cost", 0)
    try:
        if float(cost) < 0:
            return False, "estimated_cost cannot be negative."
    except (TypeError, ValueError):
        return False, "estimated_cost must be a number."
    return True, None
