
import os
from dotenv import load_dotenv

load_dotenv()


class Config:
    """Application configuration."""

    DB_HOST = os.getenv("DB_HOST", "localhost")
    DB_PORT = int(os.getenv("DB_PORT", "3306"))
    DB_USER = os.getenv("DB_USER")
    DB_PASSWORD = os.getenv("DB_PASSWORD")
    DB_NAME = os.getenv("DB_NAME", "ecommerce_analytics_dev")
    DB_POOL_SIZE = int(os.getenv("DB_POOL_SIZE", "5"))

    DEBUG = os.getenv("FLASK_DEBUG", "False").lower() == "true"

    @classmethod
    def validate(cls):
        if not cls.DB_USER or not cls.DB_PASSWORD:
            raise ValueError("Database credentials are missing.")

        if not 1 <= cls.DB_POOL_SIZE <= 32:
            raise ValueError("Invalid database pool size.")
