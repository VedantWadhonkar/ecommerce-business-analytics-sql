
-- =====================================================
-- Project: E-Commerce Business Intelligence & Analytics
-- Module 03: Customer Analytics
-- Database: ecommerce_analytics_dev
-- Author: Vedant Anilrao Wadhonkar
-- =====================================================

USE ecommerce_analytics_dev;


-- Q1. Customer Performance Summary

SELECT
    c.customer_id,
    c.customer_name,
    c.city,
    c.region,
    COUNT(DISTINCT o.order_id) AS total_orders,
    COALESCE(SUM(i.quantity), 0) AS total_units,
    COALESCE(SUM(i.quantity * i.unit_price), 0)
        AS total_spending,
    COALESCE(
        ROUND(
            SUM(i.quantity * i.unit_price) /
            NULLIF(COUNT(DISTINCT o.order_id), 0), 2
        ), 0
    ) AS avg_order_value
FROM customers c
LEFT JOIN orders o
    ON c.customer_id = o.customer_id
LEFT JOIN order_items i
    ON o.order_id = i.order_id
GROUP BY
    c.customer_id,
    c.customer_name,
    c.city,
    c.region
ORDER BY total_spending DESC;


-- Q2. Top 10 Customer Spending Ranks

WITH customer_spending AS (
    SELECT
        c.customer_id,
        c.customer_name,
        SUM(i.quantity * i.unit_price) AS total_spending
    FROM customers c
    JOIN orders o
        ON c.customer_id = o.customer_id
    JOIN order_items i
        ON o.order_id = i.order_id
    GROUP BY c.customer_id, c.customer_name
),
ranked_customers AS (
    SELECT *,
        DENSE_RANK() OVER (
            ORDER BY total_spending DESC
        ) AS spending_rank
    FROM customer_spending
)

SELECT *
FROM ranked_customers
WHERE spending_rank <= 10
ORDER BY spending_rank, customer_id;


-- Q3. Customers Spending Above Average

WITH customer_spending AS (
    SELECT
        c.customer_id,
        c.customer_name,
        SUM(i.quantity * i.unit_price) AS total_spending
    FROM customers c
    JOIN orders o
        ON c.customer_id = o.customer_id
    JOIN order_items i
        ON o.order_id = i.order_id
    GROUP BY c.customer_id, c.customer_name
)

SELECT
    customer_id,
    customer_name,
    total_spending,
    ROUND(
        (SELECT AVG(total_spending)
         FROM customer_spending), 2
    ) AS avg_customer_spending
FROM customer_spending
WHERE total_spending > (
    SELECT AVG(total_spending)
    FROM customer_spending
)
ORDER BY total_spending DESC;


-- Q4. Customer Purchase History

SELECT
    c.customer_id,
    c.customer_name,
    COUNT(o.order_id) AS total_orders,
    MIN(o.order_date) AS first_order_date,
    MAX(o.order_date) AS latest_order_date,
    DATEDIFF(
        (SELECT MAX(order_date) FROM orders),
        MAX(o.order_date)
    ) AS days_since_last_order
FROM customers c
LEFT JOIN orders o
    ON c.customer_id = o.customer_id
GROUP BY c.customer_id, c.customer_name
ORDER BY latest_order_date DESC;


-- Q5. Customer Preferred Product by Quantity

WITH product_purchases AS (
    SELECT
        c.customer_id,
        c.customer_name,
        p.product_id,
        p.product_name,
        SUM(i.quantity) AS total_quantity
    FROM customers c
    JOIN orders o
        ON c.customer_id = o.customer_id
    JOIN order_items i
        ON o.order_id = i.order_id
    JOIN products p
        ON i.product_id = p.product_id
    GROUP BY
        c.customer_id,
        c.customer_name,
        p.product_id,
        p.product_name
),
ranked_products AS (
    SELECT *,
        DENSE_RANK() OVER (
            PARTITION BY customer_id
            ORDER BY total_quantity DESC
        ) AS product_rank
    FROM product_purchases
)

SELECT
    customer_id,
    customer_name,
    product_id,
    product_name,
    total_quantity
FROM ranked_products
WHERE product_rank = 1
ORDER BY customer_id, product_id;
