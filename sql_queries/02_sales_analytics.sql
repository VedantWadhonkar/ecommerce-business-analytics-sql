
-- =====================================================
-- Project: E-Commerce Business Intelligence & Analytics
-- Module 02: Sales Analytics
-- Database: ecommerce_analytics_dev
-- Author: Vedant Anilrao Wadhonkar
-- =====================================================

USE ecommerce_analytics_dev;


-- Q1. Monthly Sales Performance

SELECT
    DATE_FORMAT(o.order_date, '%Y-%m') AS sales_month,
    COUNT(DISTINCT o.order_id) AS total_orders,
    COUNT(DISTINCT o.customer_id) AS purchasing_customers,
    SUM(i.quantity) AS total_units_sold,
    SUM(i.quantity * i.unit_price) AS total_revenue,
    ROUND(
        SUM(i.quantity * i.unit_price) /
        NULLIF(COUNT(DISTINCT o.order_id), 0), 2
    ) AS avg_order_value
FROM orders o
JOIN order_items i
    ON o.order_id = i.order_id
GROUP BY sales_month
ORDER BY sales_month;


-- Q2. Month-over-Month Revenue Growth

WITH monthly_sales AS (
    SELECT
        DATE_FORMAT(o.order_date, '%Y-%m') AS sales_month,
        SUM(i.quantity * i.unit_price) AS total_revenue
    FROM orders o
    JOIN order_items i
        ON o.order_id = i.order_id
    GROUP BY sales_month
),
previous_sales AS (
    SELECT
        sales_month,
        total_revenue,
        LAG(total_revenue) OVER (
            ORDER BY sales_month
        ) AS previous_revenue
    FROM monthly_sales
)

SELECT
    sales_month,
    total_revenue,
    previous_revenue,
    ROUND(
        (total_revenue - previous_revenue) * 100.0 /
        NULLIF(previous_revenue, 0), 2
    ) AS growth_percentage
FROM previous_sales
ORDER BY sales_month;


-- Q3. Cumulative Monthly Revenue

WITH monthly_sales AS (
    SELECT
        DATE_FORMAT(o.order_date, '%Y-%m') AS sales_month,
        SUM(i.quantity * i.unit_price) AS total_revenue
    FROM orders o
    JOIN order_items i
        ON o.order_id = i.order_id
    GROUP BY sales_month
)

SELECT
    sales_month,
    total_revenue,
    SUM(total_revenue) OVER (
        ORDER BY sales_month
        ROWS BETWEEN UNBOUNDED PRECEDING
        AND CURRENT ROW
    ) AS cumulative_revenue
FROM monthly_sales
ORDER BY sales_month;


-- Q4. Quarterly Sales Performance

SELECT
    YEAR(o.order_date) AS sales_year,
    QUARTER(o.order_date) AS sales_quarter,
    COUNT(DISTINCT o.order_id) AS total_orders,
    SUM(i.quantity) AS total_units_sold,
    SUM(i.quantity * i.unit_price) AS total_revenue
FROM orders o
JOIN order_items i
    ON o.order_id = i.order_id
GROUP BY sales_year, sales_quarter
ORDER BY sales_year, sales_quarter;


-- Q5. Monthly Revenue Ranking

WITH monthly_sales AS (
    SELECT
        DATE_FORMAT(o.order_date, '%Y-%m') AS sales_month,
        SUM(i.quantity * i.unit_price) AS total_revenue
    FROM orders o
    JOIN order_items i
        ON o.order_id = i.order_id
    GROUP BY sales_month
)

SELECT
    sales_month,
    total_revenue,
    DENSE_RANK() OVER (
        ORDER BY total_revenue DESC
    ) AS revenue_rank
FROM monthly_sales
ORDER BY revenue_rank;
