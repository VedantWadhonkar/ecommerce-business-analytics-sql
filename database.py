
import logging
from threading import Lock

from mysql.connector import pooling, Error
from config import Config


logger = logging.getLogger(__name__)

connection_pool = None
pool_lock = Lock()


def initialize_pool():
    """Initialize the MySQL connection pool."""

    global connection_pool

    with pool_lock:
        if connection_pool is None:
            Config.validate()

            connection_pool = pooling.MySQLConnectionPool(
                pool_name="ecommerce_pool",
                pool_size=Config.DB_POOL_SIZE,
                pool_reset_session=True,
                host=Config.DB_HOST,
                port=Config.DB_PORT,
                user=Config.DB_USER,
                password=Config.DB_PASSWORD,
                database=Config.DB_NAME,
                connection_timeout=10,
                autocommit=True
            )

            logger.info("Database connection pool initialized.")

    return connection_pool


def get_connection():
    """Get a connection from the pool."""

    pool = initialize_pool()
    return pool.get_connection()


def execute_query(query, params=None, fetch_one=False):
    """Execute a read-only SQL query."""

    connection = None
    cursor = None

    try:
        connection = get_connection()
        cursor = connection.cursor(dictionary=True)

        cursor.execute(
            query,
            params if params is not None else ()
        )

        if fetch_one:
            return cursor.fetchone()

        return cursor.fetchall()

    except Error:
        logger.exception("Database query failed.")
        raise

    finally:
        try:
            if cursor is not None:
                cursor.close()
        finally:
            if connection is not None:
                connection.close()


def test_connection():
    """Test database connectivity."""

    result = execute_query(
        """
        SELECT
            DATABASE() AS database_name,
            VERSION() AS mysql_version,
            CURRENT_USER() AS database_user
        """,
        fetch_one=True
    )

    return result


if __name__ == "__main__":
    logging.basicConfig(level=logging.INFO)

    result = test_connection()

    print("Database connection successful!")
    print("Database:", result["database_name"])
    print("MySQL Version:", result["mysql_version"])
    print("Database User:", result["database_user"])
    print("Connection Pool Size:", Config.DB_POOL_SIZE)
