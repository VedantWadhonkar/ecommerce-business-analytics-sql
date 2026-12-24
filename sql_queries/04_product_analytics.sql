
-- =====================================================
-- Project: E-Commerce Business Intelligence & Analytics
-- Module 04: Product Analytics
-- Database: ecommerce_analytics_dev
-- Author: Vedant Anilrao Wadhonkar
-- =====================================================

USE ecommerce_analytics_dev;


-- Q1. Overall Product Performance

SELECT
    p.product_id,
    p.product_name,
    p.category,
    COUNT(DISTINCT i.order_id) AS total_orders,
    COALESCE(SUM(i.quantity), 0) AS total_units_sold,
    COALESCE(SUM(i.quantity * i.unit_price), 0)
        AS total_revenue
FROM products p
LEFT JOIN order_items i
    ON p.product_id = i.product_id
GROUP BY
    p.product_id,
    p.product_name,
    p.category
ORDER BY total_revenue DESC;


-- Q2. Category-wise Sales Performance

SELECT
    p.category,
    COUNT(DISTINCT p.product_id) AS total_products,
    COUNT(DISTINCT i.order_id) AS total_orders,
    COALESCE(SUM(i.quantity), 0) AS total_units_sold,
    COALESCE(SUM(i.quantity * i.unit_price), 0)
        AS total_revenue
FROM products p
LEFT JOIN order_items i
    ON p.product_id = i.product_id
GROUP BY p.category
ORDER BY total_revenue DESC;


-- Q3. Top 3 Products in Each Category by Revenue

WITH product_sales AS (
    SELECT
        p.product_id,
        p.product_name,
        p.category,
        SUM(i.quantity * i.unit_price) AS total_revenue
    FROM products p
    JOIN order_items i
        ON p.product_id = i.product_id
    GROUP BY
        p.product_id,
        p.product_name,
        p.category
),
ranked_products AS (
    SELECT *,
        DENSE_RANK() OVER (
            PARTITION BY category
            ORDER BY total_revenue DESC
        ) AS revenue_rank
    FROM product_sales
)

SELECT *
FROM ranked_products
WHERE revenue_rank <= 3
ORDER BY category, revenue_rank, product_id;


-- Q4. Product Revenue Contribution Percentage

WITH product_sales AS (
    SELECT
        p.product_id,
        p.product_name,
        p.category,
        COALESCE(SUM(i.quantity * i.unit_price), 0)
            AS total_revenue
    FROM products p
    LEFT JOIN order_items i
        ON p.product_id = i.product_id
    GROUP BY
        p.product_id,
        p.product_name,
        p.category
)

SELECT
    product_id,
    product_name,
    category,
    total_revenue,
    ROUND(
        total_revenue * 100.0 /
        NULLIF(SUM(total_revenue) OVER (), 0), 2
    ) AS revenue_contribution_percentage
FROM product_sales
ORDER BY total_revenue DESC;


-- Q5. Products Performing Above Category Average

WITH product_sales AS (
    SELECT
        p.product_id,
        p.product_name,
        p.category,
        COALESCE(SUM(i.quantity * i.unit_price), 0)
            AS total_revenue
    FROM products p
    LEFT JOIN order_items i
        ON p.product_id = i.product_id
    GROUP BY
        p.product_id,
        p.product_name,
        p.category
),
category_performance AS (
    SELECT
        category,
        AVG(total_revenue) AS avg_category_revenue
    FROM product_sales
    GROUP BY category
)

SELECT
    p.product_id,
    p.product_name,
    p.category,
    p.total_revenue,
    ROUND(c.avg_category_revenue, 2)
        AS avg_category_revenue,
    ROUND(
        p.total_revenue - c.avg_category_revenue, 2
    ) AS revenue_difference
FROM product_sales p
JOIN category_performance c
    ON p.category = c.category
WHERE p.total_revenue > c.avg_category_revenue
ORDER BY revenue_difference DESC;


-- Q6. Top 10 Best-Selling Products by Quantity

SELECT
    p.product_id,
    p.product_name,
    p.category,
    SUM(i.quantity) AS total_units_sold,
    SUM(i.quantity * i.unit_price) AS total_revenue
FROM products p
JOIN order_items i
    ON p.product_id = i.product_id
GROUP BY
    p.product_id,
    p.product_name,
    p.category
ORDER BY total_units_sold DESC, p.product_id
LIMIT 10;
