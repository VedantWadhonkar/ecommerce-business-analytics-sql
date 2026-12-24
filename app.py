
import logging

from flask import Flask, jsonify, render_template

from config import Config
from database import execute_query
from routes.analytics_routes import analytics_bp


def create_app():
    """Create and configure the Flask application."""

    Config.validate()

    app = Flask(__name__)
    app.config.from_object(Config)

    logging.basicConfig(
        level=logging.INFO,
        format="%(asctime)s - %(levelname)s - %(message)s"
    )

    # Register analytics API routes
    app.register_blueprint(analytics_bp)

    # Dashboard homepage
    @app.route("/")
    def dashboard():
        return render_template("index.html")

    # Application and database health check
    @app.route("/api/health")
    def health_check():
        try:
            execute_query(
                "SELECT 1 AS status",
                fetch_one=True
            )

            return jsonify({
                "status": "healthy",
                "application": "E-Commerce Analytics",
                "database": "connected",
                "version": "1.0.0"
            }), 200

        except Exception:
            app.logger.exception("Health check failed.")

            return jsonify({
                "status": "unhealthy",
                "database": "unavailable"
            }), 503

    # Handle invalid URLs
    @app.errorhandler(404)
    def not_found(error):
        return jsonify({
            "success": False,
            "message": "Requested resource not found."
        }), 404

    # Handle internal server errors
    @app.errorhandler(500)
    def internal_error(error):
        return jsonify({
            "success": False,
            "message": "Internal server error."
        }), 500

    return app


app = create_app()


if __name__ == "__main__":
    app.run(
        host="127.0.0.1",
        port=5000,
        debug=Config.DEBUG
    )
