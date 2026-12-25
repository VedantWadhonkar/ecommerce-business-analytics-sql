# CommerceBI | E-Commerce Business Intelligence & Analytics

![Python](https://img.shields.io/badge/Python-3.14%2B-3776AB?logo=python&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-8.x-4479A1?logo=mysql&logoColor=white)
![Flask](https://img.shields.io/badge/Flask-REST_API-000000?logo=flask)
![Chart.js](https://img.shields.io/badge/Chart.js-Visualization-FF6384?logo=chartdotjs&logoColor=white)
![AWS](https://img.shields.io/badge/AWS-Deployed-FF9900)
![Tests](https://img.shields.io/badge/Tests-12%2F12-brightgreen)
![HTTPS](https://img.shields.io/badge/HTTPS-Enabled-success)
![License](https://img.shields.io/badge/License-MIT-green)

## Overview

CommerceBI is an end-to-end E-Commerce Business Intelligence and Analytics platform that transforms relational transaction data into actionable business insights using advanced SQL, Python, Flask REST APIs, MySQL, and interactive Chart.js dashboards.

The platform provides comprehensive sales, customer, product, regional, retention, and business performance analytics through a centralized interactive dashboard.

## Live Demo

[![Launch CommerceBI](https://img.shields.io/badge/Launch-CommerceBI_Dashboard-2563EB?style=for-the-badge&logo=googlechrome&logoColor=white)](https://commercebi.duckdns.org)

**Live Application:** [https://commercebi.duckdns.org](https://commercebi.duckdns.org)

**Deployment Status:** Live on AWS EC2

**Access:** Public dashboard with no login required.

## Project at a Glance

| Metric | Details |
|---|---:|
| Customers | 500 |
| Products | 50 |
| Orders | 5,000 |
| Total Database Records | 17,537 |
| SQL Analytics Modules | 8 |
| SQL Analytics Tasks | 46 |
| Dashboard Sections | 7 |
| Interactive Charts | 18 |
| Backend Tests Passed | 12/12 |

## Cloud Deployment & Security

CommerceBI is deployed on AWS EC2 using a production application server and reverse proxy architecture.

- AWS EC2 with Ubuntu Linux
- Gunicorn production application server
- Nginx reverse proxy
- MySQL relational database
- HTTPS encryption using Let's Encrypt
- Automatic SSL certificate renewal
- DuckDNS dynamic DNS updates
- AWS Security Groups and UFW firewall
- Fail2ban SSH monitoring
- API rate limiting
- Content Security Policy (CSP)
- HTTP security headers
- Automatic application restart using systemd
- Read-only database access
- Local database backup

> This project uses synthetic e-commerce data for demonstration, learning, and business analytics purposes.


## Executive dashboard

![Executive overview](screenshots/01_executive_overview.png)

## Project highlights

| Metric | Value |
|---|---:|
| Database records | 17,537 |
| Customers | 500 |
| Products | 50 |
| Orders | 5,000 |
| Order items | 11,987 |
| SQL analytics tasks | 46 |
| SQL modules | 8 |
| Analytics REST APIs | 10 |
| Interactive charts | 18 |
| Dashboard sections | 7 |
| CSV reports | 7 |
| Automated backend tests | 12/12 passed locally |

## Business KPIs

| KPI | Value |
|---|---:|
| Total revenue | ₹25,65,20,110 |
| Average order value | ₹51,304.02 |
| Purchasing customers | 450 |
| Customer purchase rate | 90% |
| Units sold | 21,036 |
| Customers without orders | 50 |

> All figures are derived from synthetic data, not actual commercial results. The reporting window is January 1 to December 24, 2026.

## Dashboard gallery

<details>
<summary>Overview charts</summary>

![Overview charts](screenshots/02_overview_charts.png)

</details>

<details>
<summary>Sales analytics</summary>

![Sales analytics](screenshots/03_sales_analytics.png)

</details>

<details>
<summary>Customer analytics</summary>

![Customer analytics](screenshots/04_customer_analytics.png)

</details>

<details>
<summary>Product analytics</summary>

![Product analytics](screenshots/05_product_analytics.png)

</details>

<details>
<summary>Regional analytics</summary>

![Regional analytics](screenshots/06_regional_analytics.png)

</details>

<details>
<summary>Customer retention</summary>

![Customer retention](screenshots/07_customer_retention.png)

</details>

<details>
<summary>Business performance</summary>

![Business performance](screenshots/08_business_performance.png)

</details>

## Technology stack

| Layer | Technology |
|---|---|
| Database and analytics | MySQL 8.0, advanced SQL |
| Backend | Python, Flask, MySQL Connector |
| Frontend | HTML, CSS, JavaScript, Chart.js |
| Data generation | Faker |
| Configuration | python-dotenv |
| WSGI servers | Waitress (Windows), Gunicorn (planned Linux deployment) |
| Testing | unittest |
| Version control | Git, GitHub |
| Cloud | AWS EC2 (planned) |

## System architecture

```mermaid
flowchart TD
    A[Browser dashboard] --> B[Flask REST API]
    B --> C[Analytics service layer]
    C --> D[MySQL connection pool]
    D --> E[(MySQL database)]
    F[Synthetic data generator] --> E
    G[SQL analytics scripts] --> E
```

## Database design

```mermaid
erDiagram
    CUSTOMERS ||--o{ ORDERS : places
    ORDERS ||--o{ ORDER_ITEMS : contains
    PRODUCTS ||--o{ ORDER_ITEMS : includes
    CUSTOMERS {
        int customer_id PK
        varchar customer_name
        varchar city
        varchar region
    }
    PRODUCTS {
        int product_id PK
        varchar product_name
        varchar category
    }
    ORDERS {
        int order_id PK
        int customer_id FK
        date order_date
    }
    ORDER_ITEMS {
        int order_item_id PK
        int order_id FK
        int product_id FK
        int quantity
        decimal unit_price
    }
```

The diagram represents the intended relationships in the synthetic dataset. See [database documentation](documentation/database_documentation.md) for further details.

The dataset covers 16 Indian cities, five geographic regions and five product categories: Electronics, Accessories, Home Appliances, Fashion and Sports. Revenue is calculated from order-item quantity multiplied by unit price, in INR.

## SQL analytics modules

| Module | Business objective |
|---|---|
| [Executive KPIs](sql_queries/01_executive_kpis.sql) | Revenue, orders, customers and AOV |
| [Sales analytics](sql_queries/02_sales_analytics.sql) | Monthly and quarterly trends, growth, cumulative revenue |
| [Customer analytics](sql_queries/03_customer_analytics.sql) | Spending, rankings, purchase history and preferred products |
| [Product analytics](sql_queries/04_product_analytics.sql) | Product rankings and category contribution |
| [Regional analytics](sql_queries/05_regional_analytics.sql) | Regional and city-level performance |
| [Customer retention](sql_queries/06_customer_retention.sql) | Recency, frequency, segmentation and RFM metrics |
| [Business performance](sql_queries/07_business_performance.sql) | Benchmarking, revenue concentration and scorecards |
| [Query optimization](sql_queries/08_query_optimization.sql) | Indexes, execution plans and date-range filtering |

### Advanced SQL techniques

- JOINs, GROUP BY, HAVING and conditional aggregation
- Common table expressions and correlated subqueries
- ROW_NUMBER, DENSE_RANK, LAG and running totals
- EXISTS, NOT EXISTS and CASE expressions
- Revenue contribution and month-over-month growth
- Composite indexes, EXPLAIN and EXPLAIN ANALYZE

### Example: Monthly revenue growth

```sql
WITH monthly_sales AS (
    SELECT DATE_FORMAT(o.order_date, '%Y-%m') AS sales_month,
           SUM(oi.quantity * oi.unit_price) AS revenue
    FROM orders o
    JOIN order_items oi ON o.order_id = oi.order_id
    GROUP BY DATE_FORMAT(o.order_date, '%Y-%m')
), growth AS (
    SELECT sales_month, revenue,
           LAG(revenue) OVER (ORDER BY sales_month) AS previous_revenue
    FROM monthly_sales
)
SELECT sales_month, revenue, previous_revenue,
       ROUND(100 * (revenue - previous_revenue)
             / NULLIF(previous_revenue, 0), 2) AS growth_percentage
FROM growth
ORDER BY sales_month;
```

## Interactive features

- Seven analytics sections and 18 interactive charts
- Searchable and sortable tables with CSV exports
- Responsive layout and persistent light/dark theme
- Dashboard refresh, database health indicator and error handling

## REST API reference

All endpoints use GET.

| Endpoint | Purpose |
|---|---|
| `/api/health` | Application and database health |
| `/api/kpis` | Executive metrics |
| `/api/monthly-sales` | Monthly sales |
| `/api/customers/overview` | Customer summary |
| `/api/customers/top` | Top customers |
| `/api/products/top` | Top products |
| `/api/categories` | Category performance |
| `/api/regions` | Regional performance |
| `/api/cities` | City performance |
| `/api/customers/retention` | Retention segments |
| `/api/business-performance` | Business benchmarking |

## Project structure

```text
ecommerce-business-analytics-sql/
├── database/ecommerce_analytics_dev.sql
├── documentation/database_documentation.md
├── routes/analytics_routes.py
├── services/analytics_service.py
├── scripts/generate_data.py
├── sql_queries/                  # Eight analytics modules
├── static/css/dashboard.css
├── static/js/dashboard.js
├── templates/index.html
├── screenshots/                  # Eight dashboard images
├── tests/test_backend.py
├── app.py
├── config.py
├── database.py
├── .env.example
├── .gitignore
├── requirements.txt
├── LICENSE
└── README.md
```

## Local installation

Tested locally with Python 3.15.0 and MySQL 8.0.46. Compatibility with other Python versions and Linux has not yet been validated.

### 1. Clone the repository

```bash
git clone https://github.com/VedantWadhonkar/ecommerce-business-analytics-sql.git
cd ecommerce-business-analytics-sql
python -m venv venv
```

Activate on Windows CMD:

```cmd
venv\Scripts\activate
```

On Linux:

```bash
source venv/bin/activate
```

### 2. Install dependencies

```bash
pip install -r requirements.txt
```

### 3. Import the synthetic database

Use a fresh MySQL environment or back up existing data first. The dump may replace existing tables in the development database.

```bash
mysql -u root -p < database/ecommerce_analytics_dev.sql
```

Alternatively, import the SQL file using MySQL Workbench.

### 4. Create a read-only application account

```sql
CREATE USER 'ecommerce_app'@'localhost' IDENTIFIED BY 'YOUR_STRONG_PASSWORD';
GRANT SELECT ON ecommerce_analytics_dev.* TO 'ecommerce_app'@'localhost';
```

### 5. Configure environment variables

Copy `.env.example` to `.env` and supply your own database password. Never commit `.env`.

```ini
DB_HOST=localhost
DB_PORT=3306
DB_USER=ecommerce_app
DB_PASSWORD=your_database_password
DB_NAME=ecommerce_analytics_dev
DB_POOL_SIZE=5
FLASK_DEBUG=False
```

### 6. Verify and run

```bash
python database.py
python -m unittest discover -s tests -v
waitress-serve --listen=127.0.0.1:5000 --threads=4 app:app
```

Open [http://127.0.0.1:5000/](http://127.0.0.1:5000/).

## Testing and security

- 12 automated backend tests passed locally, covering endpoints, KPIs, revenue reconciliation and rankings.
- All 10 analytics endpoints returned HTTP 200 during local testing.
- `pip check` reported no broken requirements.
- A local Python dependency audit reported no known vulnerabilities at the time of testing; this is not a comprehensive security assessment.
- Read-only database access, environment-based credentials, connection pooling and disabled debug mode.
- Private credentials, virtual environments and the original database backup are excluded from version control.

## Business insights

The generated dataset illustrates revenue analysis, customer conversion to purchasing status, customer spending and geographic performance. July recorded the highest monthly revenue, while October recorded approximately 27.71% month-over-month growth. Fifty customers have no orders. These results demonstrate analytics methods rather than real-world market behavior.

## AWS deployment

**Status: Planned.** Linux dependency compatibility and deployment remain to be validated.

```mermaid
flowchart TD
    A[Browser] --> B[Nginx on AWS EC2]
    B --> C[Gunicorn]
    C --> D[Flask application]
    D --> E[(Local MySQL)]
```

## Limitations and future work

- Synthetic data does not establish real commercial trends or seasonality.
- December is a partial month.
- Repeat purchasing is influenced by the generation logic.
- Retention segments use recency rules, not validated churn predictions.
- Costs, profit, returns and refunds are not modeled.
- Future work: cloud deployment, date filters, forecasting, ETL automation and Power BI integration.

## Author

**Vedant Anilrao Wadhonkar**  
Final-year B.Tech Computer Engineering student  
Government College of Engineering, Yavatmal

Focus: Data Analytics, Business Intelligence, SQL, Python and Cloud Technologies.

## License

Released under the [MIT License](LICENSE).
