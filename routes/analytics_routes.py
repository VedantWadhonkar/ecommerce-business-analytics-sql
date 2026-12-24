
from decimal import Decimal
from datetime import date, datetime

from flask import Blueprint, jsonify, current_app

from services import analytics_service as analytics


analytics_bp = Blueprint(
    "analytics",
    __name__,
    url_prefix="/api"
)


def serialize_data(data):
    """Convert database values into JSON-compatible values."""

    if isinstance(data, Decimal):
        return float(data)

    if isinstance(data, (date, datetime)):
        return data.isoformat()

    if isinstance(data, dict):
        return {
            key: serialize_data(value)
            for key, value in data.items()
        }

    if isinstance(data, (list, tuple)):
        return [serialize_data(item) for item in data]

    return data


def api_response(service_function):
    """Generate a consistent API response."""

    try:
        data = service_function()

        return jsonify({
            "success": True,
            "data": serialize_data(data)
        }), 200

    except Exception:
        current_app.logger.exception(
            "Analytics API request failed."
        )

        return jsonify({
            "success": False,
            "message": "Unable to retrieve analytics data."
        }), 500


# =====================================================
# 1. Executive KPIs
# =====================================================

@analytics_bp.route("/kpis", methods=["GET"])
def executive_kpis():
    return api_response(
        analytics.get_executive_kpis
    )


# =====================================================
# 2. Sales Analytics
# =====================================================

@analytics_bp.route("/monthly-sales", methods=["GET"])
def monthly_sales():
    return api_response(
        analytics.get_monthly_sales
    )


# =====================================================
# 3. Customer Analytics
# =====================================================

@analytics_bp.route("/customers/overview", methods=["GET"])
def customer_overview():
    return api_response(
        analytics.get_customer_overview
    )


@analytics_bp.route("/customers/top", methods=["GET"])
def top_customers():
    return api_response(
        analytics.get_top_customers
    )


# =====================================================
# 4. Product Analytics
# =====================================================

@analytics_bp.route("/products/top", methods=["GET"])
def top_products():
    return api_response(
        analytics.get_top_products
    )


@analytics_bp.route("/categories", methods=["GET"])
def category_performance():
    return api_response(
        analytics.get_category_performance
    )


# =====================================================
# 5. Regional Analytics
# =====================================================

@analytics_bp.route("/regions", methods=["GET"])
def regional_performance():
    return api_response(
        analytics.get_regional_performance
    )


@analytics_bp.route("/cities", methods=["GET"])
def city_performance():
    return api_response(
        analytics.get_city_performance
    )


# =====================================================
# 6. Customer Retention
# =====================================================

@analytics_bp.route("/customers/retention", methods=["GET"])
def customer_retention():
    return api_response(
        analytics.get_customer_retention
    )


# =====================================================
# 7. Business Performance
# =====================================================

@analytics_bp.route("/business-performance", methods=["GET"])
def business_performance():
    return api_response(
        analytics.get_business_performance
    )
