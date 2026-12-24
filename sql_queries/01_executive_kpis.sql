
-- =====================================================
-- Project: E-Commerce Business Intelligence & Analytics
-- Module 01: Executive KPIs
-- Database: ecommerce_analytics_dev
-- Author: Vedant Anilrao Wadhonkar
-- =====================================================

USE ecommerce_analytics_dev;

-- Q1. Overall Business Performance

SELECT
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
    ON o.order_id = i.order_id;


-- Q2. Customer Overview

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
        THEN 1 ELSE 0 END) AS customers_without_orders,
    SUM(CASE WHEN total_orders >= 2
        THEN 1 ELSE 0 END) AS repeat_customers,
    ROUND(
        SUM(CASE WHEN total_orders > 0
            THEN 1 ELSE 0 END) * 100.0 /
        NULLIF(COUNT(*), 0), 2
    ) AS customer_purchase_rate
FROM customer_orders;


-- Q3. Product Catalog Overview

SELECT
    COUNT(*) AS total_products,
    COUNT(DISTINCT category) AS total_categories
FROM products;


-- Q4. Reporting Period

SELECT
    MIN(order_date) AS first_order_date,
    MAX(order_date) AS last_order_date,
    COUNT(DISTINCT DATE_FORMAT(order_date, '%Y-%m'))
        AS total_months
FROM orders;
