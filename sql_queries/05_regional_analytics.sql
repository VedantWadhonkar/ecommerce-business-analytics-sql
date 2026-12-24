
-- =====================================================
-- Project: E-Commerce Business Intelligence & Analytics
-- Module 05: Regional Analytics
-- Database: ecommerce_analytics_dev
-- Author: Vedant Anilrao Wadhonkar
-- =====================================================

USE ecommerce_analytics_dev;


-- Q1. Regional Sales Performance

SELECT
    c.region,
    COUNT(DISTINCT c.customer_id) AS total_customers,
    COUNT(DISTINCT o.customer_id) AS purchasing_customers,
    COUNT(DISTINCT o.order_id) AS total_orders,
    COALESCE(SUM(i.quantity), 0) AS total_units_sold,
    COALESCE(SUM(i.quantity * i.unit_price), 0)
        AS total_revenue,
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
GROUP BY c.region
ORDER BY total_revenue DESC;


-- Q2. City-wise Sales Performance

SELECT
    c.region,
    c.city,
    COUNT(DISTINCT c.customer_id) AS total_customers,
    COUNT(DISTINCT o.order_id) AS total_orders,
    COALESCE(SUM(i.quantity * i.unit_price), 0)
        AS total_revenue
FROM customers c
LEFT JOIN orders o
    ON c.customer_id = o.customer_id
LEFT JOIN order_items i
    ON o.order_id = i.order_id
GROUP BY c.region, c.city
ORDER BY total_revenue DESC;


-- Q3. Regional Revenue Contribution and Ranking

WITH regional_sales AS (
    SELECT
        c.region,
        SUM(i.quantity * i.unit_price) AS total_revenue
    FROM customers c
    JOIN orders o
        ON c.customer_id = o.customer_id
    JOIN order_items i
        ON o.order_id = i.order_id
    GROUP BY c.region
)

SELECT
    region,
    total_revenue,
    ROUND(
        total_revenue * 100.0 /
        NULLIF(SUM(total_revenue) OVER (), 0), 2
    ) AS revenue_contribution_percentage,
    DENSE_RANK() OVER (
        ORDER BY total_revenue DESC
    ) AS regional_rank
FROM regional_sales
ORDER BY regional_rank;


-- Q4. Top 3 Customers in Each Region

WITH customer_spending AS (
    SELECT
        c.customer_id,
        c.customer_name,
        c.region,
        SUM(i.quantity * i.unit_price) AS total_spending
    FROM customers c
    JOIN orders o
        ON c.customer_id = o.customer_id
    JOIN order_items i
        ON o.order_id = i.order_id
    GROUP BY
        c.customer_id,
        c.customer_name,
        c.region
),
ranked_customers AS (
    SELECT *,
        DENSE_RANK() OVER (
            PARTITION BY region
            ORDER BY total_spending DESC
        ) AS customer_rank
    FROM customer_spending
)

SELECT *
FROM ranked_customers
WHERE customer_rank <= 3
ORDER BY region, customer_rank, customer_id;


-- Q5. Customers Spending Above Regional Average

WITH customer_spending AS (
    SELECT
        c.customer_id,
        c.customer_name,
        c.region,
        SUM(i.quantity * i.unit_price) AS total_spending
    FROM customers c
    JOIN orders o
        ON c.customer_id = o.customer_id
    JOIN order_items i
        ON o.order_id = i.order_id
    GROUP BY
        c.customer_id,
        c.customer_name,
        c.region
),
regional_average AS (
    SELECT
        region,
        AVG(total_spending) AS avg_regional_spending
    FROM customer_spending
    GROUP BY region
)

SELECT
    c.customer_id,
    c.customer_name,
    c.region,
    c.total_spending,
    ROUND(r.avg_regional_spending, 2)
        AS avg_regional_spending,
    ROUND(
        c.total_spending - r.avg_regional_spending, 2
    ) AS spending_difference
FROM customer_spending c
JOIN regional_average r
    ON c.region = r.region
WHERE c.total_spending > r.avg_regional_spending
ORDER BY spending_difference DESC;


-- Q6. Monthly Regional Revenue Trends

SELECT
    DATE_FORMAT(o.order_date, '%Y-%m') AS sales_month,
    c.region,
    COUNT(DISTINCT o.order_id) AS total_orders,
    SUM(i.quantity) AS total_units_sold,
    SUM(i.quantity * i.unit_price) AS total_revenue
FROM customers c
JOIN orders o
    ON c.customer_id = o.customer_id
JOIN order_items i
    ON o.order_id = i.order_id
GROUP BY sales_month, c.region
ORDER BY sales_month, c.region;
