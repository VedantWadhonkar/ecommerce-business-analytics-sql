
-- =====================================================
-- Project: E-Commerce Business Intelligence & Analytics
-- Module 06: Customer Retention Analytics
-- Database: ecommerce_analytics_dev
-- Author: Vedant Anilrao Wadhonkar
-- =====================================================

USE ecommerce_analytics_dev;


-- Q1. Customers Without Any Orders

SELECT
    c.customer_id,
    c.customer_name,
    c.city,
    c.region
FROM customers c
WHERE NOT EXISTS (
    SELECT 1
    FROM orders o
    WHERE o.customer_id = c.customer_id
)
ORDER BY c.customer_id;


-- Q2. Customer Purchase Behaviour Segmentation

WITH customer_orders AS (
    SELECT
        c.customer_id,
        c.customer_name,
        c.region,
        COUNT(o.order_id) AS total_orders,
        MIN(o.order_date) AS first_order_date,
        MAX(o.order_date) AS last_order_date
    FROM customers c
    LEFT JOIN orders o
        ON c.customer_id = o.customer_id
    GROUP BY
        c.customer_id,
        c.customer_name,
        c.region
)

SELECT *,
    CASE
        WHEN total_orders = 0 THEN 'Never Purchased'
        WHEN total_orders = 1 THEN 'One-Time Customer'
        ELSE 'Repeat Customer'
    END AS customer_segment
FROM customer_orders
ORDER BY total_orders DESC, customer_id;


-- Q3. Repeat Customer Rate

WITH customer_orders AS (
    SELECT
        customer_id,
        COUNT(order_id) AS total_orders
    FROM orders
    GROUP BY customer_id
)

SELECT
    COUNT(*) AS purchasing_customers,
    SUM(CASE WHEN total_orders = 1
        THEN 1 ELSE 0 END) AS one_time_customers,
    SUM(CASE WHEN total_orders >= 2
        THEN 1 ELSE 0 END) AS repeat_customers,
    ROUND(
        SUM(CASE WHEN total_orders >= 2
            THEN 1 ELSE 0 END) * 100.0 /
        NULLIF(COUNT(*), 0), 2
    ) AS repeat_customer_rate
FROM customer_orders;


-- Q4. Customer Recency Segmentation

WITH customer_recency AS (
    SELECT
        c.customer_id,
        c.customer_name,
        c.region,
        MAX(o.order_date) AS last_order_date,
        DATEDIFF(
            (SELECT MAX(order_date) FROM orders),
            MAX(o.order_date)
        ) AS days_since_last_order
    FROM customers c
    LEFT JOIN orders o
        ON c.customer_id = o.customer_id
    GROUP BY
        c.customer_id,
        c.customer_name,
        c.region
)

SELECT *,
    CASE
        WHEN last_order_date IS NULL
            THEN 'Never Purchased'
        WHEN days_since_last_order <= 30
            THEN 'Active'
        WHEN days_since_last_order <= 90
            THEN 'At Risk'
        ELSE 'Inactive'
    END AS recency_segment
FROM customer_recency
ORDER BY days_since_last_order DESC;


-- Q5. Customer Purchase Frequency Distribution

WITH customer_orders AS (
    SELECT
        c.customer_id,
        COUNT(o.order_id) AS total_orders
    FROM customers c
    LEFT JOIN orders o
        ON c.customer_id = o.customer_id
    GROUP BY c.customer_id
),
customer_segments AS (
    SELECT
        customer_id,
        CASE
            WHEN total_orders = 0 THEN 'No Orders'
            WHEN total_orders = 1 THEN '1 Order'
            WHEN total_orders <= 5 THEN '2-5 Orders'
            WHEN total_orders <= 10 THEN '6-10 Orders'
            ELSE '11+ Orders'
        END AS purchase_frequency
    FROM customer_orders
)

SELECT
    purchase_frequency,
    COUNT(*) AS total_customers,
    ROUND(
        COUNT(*) * 100.0 /
        NULLIF(SUM(COUNT(*)) OVER (), 0), 2
    ) AS customer_percentage
FROM customer_segments
GROUP BY purchase_frequency
ORDER BY FIELD(
    purchase_frequency,
    'No Orders',
    '1 Order',
    '2-5 Orders',
    '6-10 Orders',
    '11+ Orders'
);


-- Q6. RFM Customer Analytics
-- Recency, Frequency and Monetary Value

SELECT
    c.customer_id,
    c.customer_name,
    c.region,
    DATEDIFF(
        (SELECT MAX(order_date) FROM orders),
        MAX(o.order_date)
    ) AS recency_days,
    COUNT(DISTINCT o.order_id) AS frequency,
    SUM(i.quantity * i.unit_price) AS monetary_value
FROM customers c
JOIN orders o
    ON c.customer_id = o.customer_id
JOIN order_items i
    ON o.order_id = i.order_id
GROUP BY
    c.customer_id,
    c.customer_name,
    c.region
ORDER BY monetary_value DESC;
