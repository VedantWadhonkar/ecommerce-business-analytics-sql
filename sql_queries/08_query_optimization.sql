
-- =====================================================
-- Project: E-Commerce Business Intelligence & Analytics
-- Module 08: Query Optimization
-- Database: ecommerce_analytics_dev
-- Author: Vedant Anilrao Wadhonkar
-- =====================================================

USE ecommerce_analytics_dev;


-- Q1. Inspect Existing Database Indexes

SHOW INDEX FROM customers;
SHOW INDEX FROM products;
SHOW INDEX FROM orders;
SHOW INDEX FROM order_items;


-- Q2. Analyze Regional Revenue Query

EXPLAIN
SELECT
    c.region,
    COUNT(DISTINCT o.order_id) AS total_orders,
    SUM(i.quantity * i.unit_price) AS total_revenue
FROM customers c
JOIN orders o
    ON c.customer_id = o.customer_id
JOIN order_items i
    ON o.order_id = i.order_id
WHERE c.region = 'West'
GROUP BY c.region;


-- Q3. Non-Sargable Date Filtering

EXPLAIN ANALYZE
SELECT
    COUNT(*) AS total_orders
FROM orders
WHERE YEAR(order_date) = 2026
  AND MONTH(order_date) = 6;


-- Q4. Optimized Date Filtering

EXPLAIN ANALYZE
SELECT
    COUNT(*) AS total_orders
FROM orders
WHERE order_date >= '2026-06-01'
  AND order_date < '2026-07-01';


-- Q5. Add Index for Date-Based Analytics
-- Execute only once.
-- Check existing indexes before creating.

CREATE INDEX idx_orders_date
ON orders(order_date);


-- Q6. Analyze Date Filtering After Indexing

EXPLAIN ANALYZE
SELECT
    COUNT(*) AS total_orders
FROM orders
WHERE order_date >= '2026-06-01'
  AND order_date < '2026-07-01';


-- Q7. Analyze Customer Spending Query

EXPLAIN ANALYZE
SELECT
    c.customer_id,
    c.customer_name,
    COUNT(DISTINCT o.order_id) AS total_orders,
    SUM(i.quantity * i.unit_price) AS total_spending
FROM customers c
JOIN orders o
    ON c.customer_id = o.customer_id
JOIN order_items i
    ON o.order_id = i.order_id
WHERE c.region = 'West'
  AND o.order_date >= '2026-01-01'
  AND o.order_date < '2027-01-01'
GROUP BY
    c.customer_id,
    c.customer_name
ORDER BY total_spending DESC;


-- Q8. Analyze Product Performance Query

EXPLAIN ANALYZE
SELECT
    p.product_id,
    p.product_name,
    SUM(i.quantity) AS total_units_sold,
    SUM(i.quantity * i.unit_price) AS total_revenue
FROM products p
JOIN order_items i
    ON p.product_id = i.product_id
WHERE p.category = 'Electronics'
GROUP BY
    p.product_id,
    p.product_name
ORDER BY total_revenue DESC;


-- Q9. Verify Final Index Configuration

SHOW INDEX FROM orders;
