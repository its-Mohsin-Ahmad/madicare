from app.config import settings


def get_db_connection():
    """Return a PostgreSQL/Supabase connection if DATABASE_URL is configured."""
    if not settings.DATABASE_URL:
        return None
    try:
        import psycopg2
        from psycopg2.extras import RealDictCursor

        return psycopg2.connect(settings.DATABASE_URL, cursor_factory=RealDictCursor)
    except Exception:
        return None


def is_db_available() -> bool:
    conn = get_db_connection()
    if conn is None:
        return False
    try:
        conn.close()
        return True
    except Exception:
        return False
