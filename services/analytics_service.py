
from database import execute_query


# =====================================================
# 1. Executive KPIs
# =====================================================

def get_executive_kpis():
    query = """
        SELECT
            COUNT(DISTINCT o.order_id) AS total_orders,
            COUNT(DISTINCT o.customer_id) AS purchasing_customers,
            COALESCE(SUM(i.quantity), 0) AS total_units_sold,
            COALESCE(SUM(i.quantity * i.unit_price), 0)
                AS total_revenue,
            COALESCE(
                ROUND(
                    SUM(i.quantity * i.unit_price) /
                    NULLIF(COUNT(DISTINCT o.order_id), 0), 2
                ), 0
            ) AS avg_order_value
        FROM orders o
        JOIN order_items i
            ON o.order_id = i.order_id
    """

    return execute_query(query, fetch_one=True)


# =====================================================
# 2. Monthly Sales Analytics
# =====================================================

def get_monthly_sales():
    query = """
        WITH monthly_sales AS (
            SELECT
                DATE_FORMAT(o.order_date, '%Y-%m')
                    AS sales_month,
                COUNT(DISTINCT o.order_id) AS total_orders,
                SUM(i.quantity) AS total_units_sold,
                SUM(i.quantity * i.unit_price)
                    AS total_revenue
            FROM orders o
            JOIN order_items i
                ON o.order_id = i.order_id
            GROUP BY sales_month
        ),
        monthly_comparison AS (
            SELECT *,
                LAG(total_revenue) OVER (
                    ORDER BY sales_month
                ) AS previous_revenue
            FROM monthly_sales
        )

        SELECT *,
            ROUND(
                (total_revenue - previous_revenue) * 100.0 /
                NULLIF(previous_revenue, 0), 2
            ) AS revenue_growth_percentage
        FROM monthly_comparison
        ORDER BY sales_month
    """

    return execute_query(query)


# =====================================================
# 3. Customer Analytics
# =====================================================

def get_customer_overview():
    query = """
        WITH customer_orders AS (
            SELECT
                c.customer_id,
                COUNT(o.order_id) AS total_orders
            FROM customers c
            LEFT JOIN orders o
                ON c.customer_id = o.customer_id
            GROUP BY c.customer_id
        )

        SELECT
            COUNT(*) AS total_customers,
            SUM(CASE WHEN total_orders > 0
                THEN 1 ELSE 0 END) AS purchasing_customers,
            SUM(CASE WHEN total_orders = 0
                THEN 1 ELSE 0 END) AS never_purchased,
            SUM(CASE WHEN total_orders = 1
                THEN 1 ELSE 0 END) AS one_time_customers,
            SUM(CASE WHEN total_orders >= 2
                THEN 1 ELSE 0 END) AS repeat_customers,
            ROUND(
                SUM(CASE WHEN total_orders >= 2
                    THEN 1 ELSE 0 END) * 100.0 /
                NULLIF(
                    SUM(CASE WHEN total_orders > 0
                        THEN 1 ELSE 0 END), 0
                ), 2
            ) AS repeat_customer_rate
        FROM customer_orders
    """

    return execute_query(query, fetch_one=True)


def get_top_customers():
    query = """
        SELECT
            c.customer_id,
            c.customer_name,
            c.region,
            COUNT(DISTINCT o.order_id) AS total_orders,
            SUM(i.quantity * i.unit_price)
                AS total_spending
        FROM customers c
        JOIN orders o
            ON c.customer_id = o.customer_id
        JOIN order_items i
            ON o.order_id = i.order_id
        GROUP BY
            c.customer_id,
            c.customer_name,
            c.region
        ORDER BY total_spending DESC, c.customer_id
        LIMIT 10
    """

    return execute_query(query)


# =====================================================
# 4. Product Analytics
# =====================================================

def get_top_products():
    query = """
        SELECT
            p.product_id,
            p.product_name,
            p.category,
            SUM(i.quantity) AS total_units_sold,
            SUM(i.quantity * i.unit_price)
                AS total_revenue
        FROM products p
        JOIN order_items i
            ON p.product_id = i.product_id
        GROUP BY
            p.product_id,
            p.product_name,
            p.category
        ORDER BY total_revenue DESC, p.product_id
        LIMIT 10
    """

    return execute_query(query)


def get_category_performance():
    query = """
        SELECT
            p.category,
            COUNT(DISTINCT p.product_id) AS total_products,
            COALESCE(SUM(i.quantity), 0) AS total_units_sold,
            COALESCE(SUM(i.quantity * i.unit_price), 0)
                AS total_revenue
        FROM products p
        LEFT JOIN order_items i
            ON p.product_id = i.product_id
        GROUP BY p.category
        ORDER BY total_revenue DESC
    """

    return execute_query(query)


# =====================================================
# 5. Regional Analytics
# =====================================================

def get_regional_performance():
    query = """
        SELECT
            c.region,
            COUNT(DISTINCT c.customer_id)
                AS total_customers,
            COUNT(DISTINCT o.order_id)
                AS total_orders,
            COALESCE(SUM(i.quantity * i.unit_price), 0)
                AS total_revenue
        FROM customers c
        LEFT JOIN orders o
            ON c.customer_id = o.customer_id
        LEFT JOIN order_items i
            ON o.order_id = i.order_id
        GROUP BY c.region
        ORDER BY total_revenue DESC
    """

    return execute_query(query)


def get_city_performance():
    query = """
        SELECT
            c.city,
            c.region,
            COUNT(DISTINCT o.order_id) AS total_orders,
            COALESCE(SUM(i.quantity * i.unit_price), 0)
                AS total_revenue
        FROM customers c
        LEFT JOIN orders o
            ON c.customer_id = o.customer_id
        LEFT JOIN order_items i
            ON o.order_id = i.order_id
        GROUP BY c.city, c.region
        ORDER BY total_revenue DESC
    """

    return execute_query(query)


# =====================================================
# 6. Customer Retention Analytics
# =====================================================

def get_customer_retention():
    query = """
        WITH customer_recency AS (
            SELECT
                c.customer_id,
                MAX(o.order_date) AS last_order_date,
                DATEDIFF(
                    (SELECT MAX(order_date) FROM orders),
                    MAX(o.order_date)
                ) AS recency_days
            FROM customers c
            LEFT JOIN orders o
                ON c.customer_id = o.customer_id
            GROUP BY c.customer_id
        ),
        customer_segments AS (
            SELECT *,
                CASE
                    WHEN last_order_date IS NULL
                        THEN 'Never Purchased'
                    WHEN recency_days <= 30
                        THEN 'Active'
                    WHEN recency_days <= 90
                        THEN 'At Risk'
                    ELSE 'Inactive'
                END AS customer_segment
            FROM customer_recency
        )

        SELECT
            customer_segment,
            COUNT(*) AS total_customers,
            ROUND(
                COUNT(*) * 100.0 /
                NULLIF(SUM(COUNT(*)) OVER (), 0), 2
            ) AS customer_percentage
        FROM customer_segments
        GROUP BY customer_segment
        ORDER BY total_customers DESC
    """

    return execute_query(query)


# =====================================================
# 7. Business Performance
# =====================================================

def get_business_performance():
    query = """
        WITH regional_sales AS (
            SELECT
                c.region,
                COALESCE(SUM(i.quantity * i.unit_price), 0)
                    AS total_revenue
            FROM customers c
            LEFT JOIN orders o
                ON c.customer_id = o.customer_id
            LEFT JOIN order_items i
                ON o.order_id = i.order_id
            GROUP BY c.region
        ),
        company_performance AS (
            SELECT
                AVG(total_revenue) AS avg_regional_revenue,
                SUM(total_revenue) AS company_revenue
            FROM regional_sales
        )

        SELECT
            r.region,
            r.total_revenue,
            ROUND(c.avg_regional_revenue, 2)
                AS avg_regional_revenue,
            ROUND(
                r.total_revenue * 100.0 /
                NULLIF(c.company_revenue, 0), 2
            ) AS revenue_contribution_percentage,
            DENSE_RANK() OVER (
                ORDER BY r.total_revenue DESC
            ) AS regional_rank,
            CASE
                WHEN r.total_revenue > c.avg_regional_revenue
                    THEN 'Above Average'
                WHEN r.total_revenue = c.avg_regional_revenue
                    THEN 'Average'
                ELSE 'Below Average'
            END AS performance_status
        FROM regional_sales r
        CROSS JOIN company_performance c
        ORDER BY regional_rank
    """

    return execute_query(query)
