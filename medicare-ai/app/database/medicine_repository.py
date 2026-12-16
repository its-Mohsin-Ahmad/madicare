from typing import List, Optional, Dict, Any
from app.database.connection import get_db_connection


def search_medicines_db(query: str, limit: int = 20) -> List[Dict[str, Any]]:
    conn = get_db_connection()
    if conn is None:
        return []
    try:
        with conn.cursor() as cur:
            like_q = f"%{query.strip().lower()}%"
            cur.execute(
                """
                SELECT id, brand_name, generic_name, active_ingredients, strength,
                       dosage_form, manufacturer, barcode, description, source, verification_status
                FROM medicines
                WHERE LOWER(brand_name) LIKE %s
                   OR LOWER(generic_name) LIKE %s
                   OR LOWER(active_ingredients) LIKE %s
                   OR barcode = %s
                LIMIT %s
                """,
                (like_q, like_q, like_q, query.strip(), limit),
            )
            return [dict(r) for r in cur.fetchall()]
    finally:
        conn.close()


def get_medicine_by_barcode(barcode: str) -> Optional[Dict[str, Any]]:
    conn = get_db_connection()
    if conn is None:
        return None
    try:
        with conn.cursor() as cur:
            cur.execute(
                """
                SELECT id, brand_name, generic_name, active_ingredients, strength,
                       dosage_form, manufacturer, barcode, description, source, verification_status
                FROM medicines
                WHERE barcode = %s
                LIMIT 1
                """,
                (barcode.strip(),),
            )
            row = cur.fetchone()
            return dict(row) if row else None
    finally:
        conn.close()


def get_medicine_by_id(medicine_id: str) -> Optional[Dict[str, Any]]:
    conn = get_db_connection()
    if conn is None:
        return None
    try:
        with conn.cursor() as cur:
            cur.execute(
                """
                SELECT id, brand_name, generic_name, active_ingredients, strength,
                       dosage_form, manufacturer, barcode, description, source, verification_status
                FROM medicines
                WHERE id = %s
                LIMIT 1
                """,
                (medicine_id,),
            )
            row = cur.fetchone()
            return dict(row) if row else None
    finally:
        conn.close()
