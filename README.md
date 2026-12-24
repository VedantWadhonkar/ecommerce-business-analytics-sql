

\# CommerceBI | E-Commerce Business Intelligence \& Analytics



!\[Python](https://img.shields.io/badge/Python-3.15-blue?logo=python)

!\[MySQL](https://img.shields.io/badge/MySQL-8.0-orange?logo=mysql)

!\[Flask](https://img.shields.io/badge/Flask-Web\_Framework-black?logo=flask)

!\[SQL](https://img.shields.io/badge/SQL-Advanced-blue)

!\[Chart.js](https://img.shields.io/badge/Chart.js-Visualization-FF6384?logo=chartdotjs)

!\[Tests](https://img.shields.io/badge/Tests-12%2F12\_Passed-brightgreen)

!\[AWS](https://img.shields.io/badge/AWS-Deployment\_Planned-orange)

![License](https://img.shields.io/badge/License-MIT-green.svg)




\## Project Overview



CommerceBI is an end-to-end E-Commerce Business Intelligence and Analytics platform developed using MySQL, Python, Flask and Chart.js.



The platform transforms relational e-commerce transaction data into actionable business insights through advanced SQL queries, REST APIs and interactive dashboards.



It enables users to analyze sales performance, customer purchasing behavior, product performance, regional revenue, customer retention and overall business performance.



The project demonstrates practical skills in SQL, database management, data analytics, backend development, data visualization and business reporting.



\## Project Highlights



| Metric | Value |

|---|---:|

| Database Records | 17,537 |

| Customers | 500 |

| Products | 50 |

| Orders | 5,000 |

| Order Items | 11,987 |

| SQL Analytics Tasks | 46 |

| SQL Modules | 8 |

| Analytics REST APIs | 10 |

| Interactive Charts | 18 |

| Dashboard Sections | 7 |

| Downloadable Reports | 7 |

| Automated Backend Tests | 12/12 Passed |



\## Dashboard Preview



\### Executive Overview



!\[Executive Overview](screenshots/01\_executive\_overview.png)



\### Business Overview Charts



!\[Overview Charts](screenshots/02\_overview\_charts.png)



\### Sales Analytics



!\[Sales Analytics](screenshots/03\_sales\_analytics.png)



\### Customer Analytics



!\[Customer Analytics](screenshots/04\_customer\_analytics.png)



\### Product Analytics



!\[Product Analytics](screenshots/05\_product\_analytics.png)



\### Regional Analytics



!\[Regional Analytics](screenshots/06\_regional\_analytics.png)



\### Customer Retention



!\[Customer Retention](screenshots/07\_customer\_retention.png)



\### Business Performance



!\[Business Performance](screenshots/08\_business\_performance.png)



\## Business Objectives



\- Monitor revenue, orders and average order value.

\- Analyze monthly and quarterly sales trends.

\- Identify high-value customers and top-performing products.

\- Evaluate product category performance.

\- Compare regional and city-level business performance.

\- Analyze customer purchase frequency and recency.

\- Identify customers who have never purchased.

\- Measure customer revenue concentration.

\- Support data-driven business decisions.



\## Key Business Metrics



| KPI | Value |

|---|---:|

| Total Revenue | ₹25,65,20,110 |

| Total Orders | 5,000 |

| Total Customers | 500 |

| Purchasing Customers | 450 |

| Average Order Value | ₹51,304.02 |

| Total Units Sold | 21,036 |

| Customer Purchase Rate | 90% |

| Customers Without Orders | 50 |



> All metrics are calculated using a synthetic e-commerce dataset for educational and portfolio demonstration purposes.



\## Technology Stack



| Layer | Technologies |

|---|---|

| Database | MySQL 8.0 |

| Data Analytics | Advanced SQL |

| Programming | Python |

| Data Generation | Faker |

| Backend | Flask |

| Database Connectivity | MySQL Connector |

| Frontend | HTML5, CSS3, JavaScript |

| Visualization | Chart.js |

| API Architecture | REST APIs |

| Configuration | Python-dotenv |

| Production Server | Waitress, Gunicorn |

| Testing | Python unittest |

| Version Control | Git and GitHub |

| Cloud Deployment | AWS EC2 (Planned) |



\## System Architecture



```mermaid

flowchart TD

&#x20;   A\[User] --> B\[Interactive Dashboard]

&#x20;   B --> C\[Flask REST API]

&#x20;   C --> D\[Analytics Service Layer]

&#x20;   D --> E\[Database Connection Pool]

&#x20;   E --> F\[(MySQL Database)]

&#x20;   G\[Synthetic Data Generator] --> F

&#x20;   H\[SQL Analytics Modules] --> F

&#x20;   F --> E

&#x20;   E --> D

&#x20;   D --> C

&#x20;   C --> B

```



The application follows a layered architecture that separates frontend presentation, API routing, business analytics and database connectivity.



\## Database Design



The project uses a relational database consisting of four core tables.



| Table | Records | Purpose |

|---|---:|---|

| customers | 500 | Customer and geographic information |

| products | 50 | Product and category information |

| orders | 5,000 | Customer transaction records |

| order\_items | 11,987 | Product-level transaction details |



\### Entity Relationship Diagram



```mermaid

erDiagram

&#x20;   CUSTOMERS ||--o{ ORDERS : places

&#x20;   ORDERS ||--o{ ORDER\_ITEMS : contains

&#x20;   PRODUCTS ||--o{ ORDER\_ITEMS : includes



&#x20;   CUSTOMERS {

&#x20;       int customer\_id PK

&#x20;       varchar customer\_name

&#x20;       varchar city

&#x20;       varchar region

&#x20;   }



&#x20;   PRODUCTS {

&#x20;       int product\_id PK

&#x20;       varchar product\_name

&#x20;       varchar category

&#x20;   }



&#x20;   ORDERS {

&#x20;       int order\_id PK

&#x20;       int customer\_id FK

&#x20;       date order\_date

&#x20;   }



&#x20;   ORDER\_ITEMS {

&#x20;       int order\_item\_id PK

&#x20;       int order\_id FK

&#x20;       int product\_id FK

&#x20;       int quantity

&#x20;       decimal unit\_price

&#x20;   }

```



For detailed database documentation, refer to:



\[Database Documentation](documentation/database\_documentation.md)



\## Dataset Information



The dataset was generated using Python and Faker to simulate an e-commerce business operating across multiple Indian cities.



\- Reporting period: January 1 to December 24, 2026

\- Customers: 500

\- Products: 50

\- Orders: 5,000

\- Order items: 11,987

\- Geographic regions: 5

\- Cities: 16

\- Product categories: 5

\- Currency: INR

\- Dataset type: Synthetic



\### Geographic Regions



\- North

\- South

\- East

\- West

\- Central



\### Product Categories



\- Electronics

\- Accessories

\- Home Appliances

\- Fashion

\- Sports



\## SQL Analytics Modules



| Module | Description |

|---|---|

| 01 - Executive KPIs | Revenue, orders, customers and business metrics |

| 02 - Sales Analytics | Monthly trends, growth and cumulative revenue |

| 03 - Customer Analytics | Customer spending, rankings and purchase history |

| 04 - Product Analytics | Product performance and category contribution |

| 05 - Regional Analytics | Regional and city-level business analysis |

| 06 - Customer Retention | Purchase frequency, recency and segmentation |

| 07 - Business Performance | Revenue concentration and performance benchmarking |

| 08 - Query Optimization | Indexing, execution plans and query analysis |



All SQL scripts are available in the \[sql\_queries](sql\_queries/) directory.



\## Advanced SQL Concepts



The project implements the following SQL concepts:



\- INNER JOIN and LEFT JOIN

\- Aggregate functions

\- GROUP BY and HAVING

\- Common Table Expressions (CTEs)

\- Nested and correlated subqueries

\- Window functions

\- ROW\_NUMBER and DENSE\_RANK

\- LAG and running totals

\- Conditional aggregation

\- CASE expressions

\- EXISTS and NOT EXISTS

\- Customer segmentation

\- Revenue contribution analysis

\- Month-over-month growth calculations

\- RFM analysis

\- Database indexing

\- EXPLAIN and EXPLAIN ANALYZE

\- Date-range filtering

\- Query optimization techniques



\### Example: Monthly Revenue Growth



```sql

WITH monthly\_sales AS (

&#x20;   SELECT

&#x20;       DATE\_FORMAT(o.order\_date, '%Y-%m') AS sales\_month,

&#x20;       SUM(oi.quantity \* oi.unit\_price) AS revenue

&#x20;   FROM orders o

&#x20;   JOIN order\_items oi

&#x20;       ON o.order\_id = oi.order\_id

&#x20;   GROUP BY DATE\_FORMAT(o.order\_date, '%Y-%m')

),

sales\_growth AS (

&#x20;   SELECT

&#x20;       sales\_month,

&#x20;       revenue,

&#x20;       LAG(revenue) OVER (

&#x20;           ORDER BY sales\_month

&#x20;       ) AS previous\_revenue

&#x20;   FROM monthly\_sales

)

SELECT

&#x20;   sales\_month,

&#x20;   revenue,

&#x20;   previous\_revenue,

&#x20;   ROUND(

&#x20;       (revenue - previous\_revenue)

&#x20;       / NULLIF(previous\_revenue, 0) \* 100,

&#x20;       2

&#x20;   ) AS growth\_percentage

FROM sales\_growth

ORDER BY sales\_month;

```



\## Dashboard Features



\### Executive Overview



\- Total revenue

\- Total orders

\- Total customers

\- Average order value

\- Total units sold

\- Customer purchase rate



\### Sales Analytics



\- Monthly revenue trends

\- Month-over-month growth

\- Monthly order volume

\- Units sold analysis

\- Average order value



\### Customer Analytics



\- Customer purchasing behavior

\- Top customers by revenue

\- Repeat customer analysis

\- Customer spending patterns



\### Product Analytics



\- Top-performing products

\- Category-level revenue

\- Product revenue contribution

\- Units sold analysis



\### Regional Analytics



\- Region-wise revenue

\- Regional order volume

\- City-level performance

\- Geographic business comparisons



\### Customer Retention



\- Active customers

\- At-risk customers

\- Inactive customers

\- Customers without purchases

\- Purchase frequency and recency



\### Business Performance



\- Regional benchmarking

\- Revenue contribution

\- Business performance comparisons

\- Performance scorecards



\## Interactive Features



\- 18 interactive Chart.js visualizations

\- Responsive dashboard layout

\- Light and dark mode

\- Persistent theme preference

\- Interactive chart tooltips

\- Searchable data tables

\- Column sorting

\- CSV report downloads

\- Dashboard refresh functionality

\- Database health indicator

\- Loading and error handling

\- Mobile-friendly navigation



\## REST API Documentation



| Method | Endpoint | Description |

|---|---|---|

| GET | /api/health | Application and database health |

| GET | /api/kpis | Executive business metrics |

| GET | /api/monthly-sales | Monthly sales performance |

| GET | /api/customers/overview | Customer summary |

| GET | /api/customers/top | Top customers |

| GET | /api/products/top | Top-performing products |

| GET | /api/categories | Category performance |

| GET | /api/regions | Regional performance |

| GET | /api/cities | City-level performance |

| GET | /api/customers/retention | Customer retention metrics |

| GET | /api/business-performance | Business performance metrics |



\### Example API Response



Endpoint: `GET /api/kpis`



```json

{

&#x20;   "success": true,

&#x20;   "data": {

&#x20;       "total\_orders": 5000,

&#x20;       "purchasing\_customers": 450,

&#x20;       "total\_units\_sold": 21036,

&#x20;       "total\_revenue": 256520110.00,

&#x20;       "avg\_order\_value": 51304.02

&#x20;   }

}

```



The API response above illustrates the KPI payload.



\## Project Structure



```text

ecommerce-business-analytics-sql/

│

├── database/

│   └── ecommerce\_analytics\_dev.sql

│

├── documentation/

│   └── database\_documentation.md

│

├── routes/

│   ├── \_\_init\_\_.py

│   └── analytics\_routes.py

│

├── services/

│   ├── \_\_init\_\_.py

│   └── analytics\_service.py

│

├── scripts/

│   └── generate\_data.py

│

├── sql\_queries/

│   ├── 01\_executive\_kpis.sql

│   ├── 02\_sales\_analytics.sql

│   ├── 03\_customer\_analytics.sql

│   ├── 04\_product\_analytics.sql

│   ├── 05\_regional\_analytics.sql

│   ├── 06\_customer\_retention.sql

│   ├── 07\_business\_performance.sql

│   └── 08\_query\_optimization.sql

│

├── static/

│   ├── css/

│   ├── js/

│   └── images/

│

├── templates/

├── screenshots/

│

├── tests/

│   └── test\_backend.py

│

├── app.py

├── config.py

├── database.py

├── .env.example

├── .gitignore

├── requirements.txt

└── README.md

```



\## Installation and Local Setup



\### Prerequisites



\- Python 3.15 or a compatible Python environment

\- MySQL Server 8.0

\- Git

\- pip



The project was developed and tested locally using Python 3.15.0 and MySQL 8.0.46.



\### 1. Clone the Repository



```bash

git clone https://github.com/VedantWadhonkar/ecommerce-business-analytics-sql.git

cd ecommerce-business-analytics-sql

```



\### 2. Create a Virtual Environment



```bash

python -m venv venv

```



Windows:



```cmd

venv\\Scripts\\activate

```



Linux:



```bash

source venv/bin/activate

```



\### 3. Install Dependencies



```bash

pip install -r requirements.txt

```



\### 4. Import the Database



Import the following SQL file using MySQL Workbench or the MySQL command-line client:



```text

database/ecommerce\_analytics\_dev.sql

```



Using the command-line client:



```bash

mysql -u root -p < database/ecommerce\_analytics\_dev.sql

```



Use a fresh MySQL environment or back up any existing database before importing.



\### 5. Create a Read-Only Application User



```sql

CREATE USER 'ecommerce\_app'@'localhost'

IDENTIFIED BY 'YOUR\_STRONG\_PASSWORD';



GRANT SELECT ON ecommerce\_analytics\_dev.\*

TO 'ecommerce\_app'@'localhost';

```



\### 6. Configure Environment Variables



Create a `.env` file using `.env.example` as a template.



```ini

DB\_HOST=localhost

DB\_PORT=3306

DB\_USER=ecommerce\_app

DB\_PASSWORD=your\_database\_password

DB\_NAME=ecommerce\_analytics\_dev

DB\_POOL\_SIZE=5

FLASK\_DEBUG=False

```



Replace the placeholder password with your own database password.



Never commit the actual `.env` file to GitHub.



\### 7. Verify Database Connectivity



```bash

python database.py

```



\### 8. Run the Application



Development server:



```bash

python app.py

```



Windows production WSGI server:



```bash

waitress-serve --listen=127.0.0.1:5000 --threads=4 app:app

```



Linux production WSGI server:



```bash

gunicorn --workers 2 --bind 127.0.0.1:5000 app:app

```



Open the dashboard:



http://127.0.0.1:5000/



The Windows Waitress server has been tested locally. Linux Gunicorn deployment and dependency compatibility remain to be validated.



\## Testing and Validation



The project includes automated backend tests using Python's unittest framework.



Run the tests:



```bash

python -m unittest discover -s tests -v

```



\### Test Coverage Areas



\- Application homepage

\- Database health endpoint

\- REST API endpoints

\- Executive KPI calculations

\- Monthly sales aggregation

\- Customer overview

\- Product and customer rankings

\- Category revenue reconciliation

\- Regional revenue reconciliation

\- Customer retention

\- Business performance

\- Invalid endpoint handling



\### Validation Results



| Validation | Result |

|---|---|

| Automated Backend Tests | 12/12 Passed |

| Analytics API Endpoints | 10/10 Passed |

| Database Connectivity | Passed |

| Dependency Compatibility | Passed Locally |

| Python Dependency Security Audit | No Known Vulnerabilities Found |

| Waitress Server Startup | Passed |



\## Security and Reliability



\- Environment-based database configuration

\- Read-only MySQL application user

\- Database connection pooling

\- Parameterized query support

\- Centralized database connectivity

\- Application error handling

\- Disabled Flask debug mode

\- Sensitive file exclusion through `.gitignore`

\- Dependency compatibility verification

\- Python dependency vulnerability auditing



\## Business Insights



The synthetic dataset demonstrates the following analytical findings:



\- Total generated revenue is approximately ₹25.65 crore.

\- 450 out of 500 customers have placed orders.

\- The customer purchase rate is 90%.

\- Average order value is ₹51,304.02.

\- A total of 21,036 product units were sold.

\- July recorded the highest monthly revenue in the generated dataset.

\- October recorded approximately 27.71% month-over-month revenue growth.

\- Fifty customers have not placed any orders.



These findings demonstrate analytical capabilities and should not be interpreted as actual commercial business results.



\## Query Optimization



The project explores database performance through:



\- Primary and foreign key relationships

\- Single-column and composite indexes

\- Indexed JOIN operations

\- EXPLAIN execution plans

\- EXPLAIN ANALYZE

\- Date-range filtering instead of applying functions to indexed date columns

\- Query execution analysis

\- Database connection pooling



\## AWS Cloud Deployment



Status: Planned



Proposed deployment architecture:



```mermaid

flowchart TD

&#x20;   A\[User Browser] --> B\[AWS EC2]

&#x20;   B --> C\[Nginx Reverse Proxy]

&#x20;   C --> D\[Gunicorn WSGI Server]

&#x20;   D --> E\[Flask Application]

&#x20;   E --> F\[(MySQL Database)]

```



Planned deployment components:



\- AWS EC2

\- Ubuntu Linux

\- Nginx

\- Gunicorn

\- MySQL

\- Environment-based configuration

\- Restricted security group rules



The live dashboard URL will be added after successful deployment.



\## Project Limitations



\- The dataset is synthetic and does not represent a real business.

\- December contains partial-month data.

\- Repeat customer behavior is influenced by the data generation logic.

\- Customer retention categories are based on rule-based recency thresholds.

\- Retention categories do not represent validated churn predictions.

\- Profit analysis is not included because product costs are unavailable.

\- Returns, refunds and marketing expenses are not included.



\## Future Enhancements



\- Sales forecasting using machine learning

\- Customer lifetime value analysis

\- Predictive customer churn modeling

\- Automated ETL pipelines

\- Date-range dashboard filters

\- Power BI dashboard integration

\- AWS cloud deployment

\- Role-based authentication

\- Automated reporting

\- Docker containerization

\- CI/CD using GitHub Actions



\## Skills Demonstrated



\- Data Analytics

\- Advanced SQL

\- Business Intelligence

\- Relational Database Design

\- Data Modeling

\- Data Visualization

\- Exploratory Data Analysis

\- Business KPI Reporting

\- Python Programming

\- REST API Development

\- Backend Development

\- Query Optimization

\- Software Testing

\- Git and Version Control



\## Author



\*\*Vedant Anilrao Wadhonkar\*\*



Final-Year B.Tech Computer Engineering Student



Government College of Engineering, Yavatmal



Interested in Data Analytics, Business Intelligence, SQL, Python and Cloud Technologies.




## License

This project is licensed under the MIT License.

See the [LICENSE](LICENSE) file for details.



If you find this project useful, consider giving the repository a star.



\*\*CommerceBI | Turning Transaction Data into Business Insights\*\*



