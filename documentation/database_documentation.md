

\# Database Documentation



\## Project Overview



\*\*Project:\*\* E-Commerce Business Intelligence \& Analytics  

\*\*Author:\*\* Vedant Anilrao Wadhonkar  

\*\*Database:\*\* ecommerce\_analytics\_dev  

\*\*Database Engine:\*\* MySQL 8.0  

\*\*Dataset Type:\*\* Synthetic E-Commerce Dataset  



\## 1. Database Overview



The database supports e-commerce business intelligence

through sales analysis, customer behaviour analysis,

product performance, regional analytics, customer

retention and business performance benchmarking.



\## 2. Dataset Summary



| Table | Records |

|-------|--------:|

| customers | 500 |

| products | 50 |

| orders | 5000 |

| order\_items | 11987 |

| Total | 17537 |



The synthetic dataset was generated using Python,

Faker and MySQL Connector.



The reporting period covers January to December 2026,

with December data limited to December 24.



\## 3. Data Dictionary



\### Customers Table



| Column | Data Type | Description |

|--------|-----------|-------------|

| customer\_id | INT | Primary key |

| customer\_name | VARCHAR(50) | Customer name |

| city | VARCHAR(50) | Customer city |

| region | VARCHAR(30) | Geographical region |



\### Products Table



| Column | Data Type | Description |

|--------|-----------|-------------|

| product\_id | INT | Primary key |

| product\_name | VARCHAR(50) | Product name |

| category | VARCHAR(50) | Product category |



\### Orders Table



| Column | Data Type | Description |

|--------|-----------|-------------|

| order\_id | INT | Primary key |

| customer\_id | INT | Foreign key referencing customers |

| order\_date | DATE | Purchase date |



\### Order Items Table



| Column | Data Type | Description |

|--------|-----------|-------------|

| order\_item\_id | INT | Primary key |

| order\_id | INT | Foreign key referencing orders |

| product\_id | INT | Foreign key referencing products |

| quantity | INT | Purchased quantity |

| unit\_price | DECIMAL(10,2) | Price per unit |



\## 4. Entity Relationships



\- Customers to Orders: One-to-Many

\- Orders to Order Items: One-to-Many

\- Products to Order Items: One-to-Many



\## 5. Entity Relationship Diagram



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



\## 6. SQL Analytics Modules



| Module | SQL Tasks |

|--------|----------:|

| Executive KPIs | 4 |

| Sales Analytics | 5 |

| Customer Analytics | 5 |

| Product Analytics | 6 |

| Regional Analytics | 6 |

| Customer Retention | 6 |

| Business Performance | 5 |

| Query Optimization | 9 |

| Total | 46 |



\## 7. Business Metrics



\- Total Revenue = SUM(quantity \* unit\_price)

\- Total Orders = COUNT(DISTINCT order\_id)

\- Average Order Value = Total Revenue / Total Orders

\- Revenue Contribution = Segment Revenue / Total Revenue \* 100

\- Repeat Customer Rate = Repeat Customers / Purchasing Customers \* 100

\- Customer Recency = Latest Dataset Date - Last Purchase Date

\- Monthly Revenue Growth = (Current Revenue - Previous Revenue) / Previous Revenue \* 100



\## 8. Database Optimization



The database uses primary keys, foreign keys and

composite indexes to support analytical queries.



Optimization techniques include:



\- Index-based filtering

\- Sargable date conditions

\- Execution plan analysis

\- EXPLAIN and EXPLAIN ANALYZE

\- Efficient joins and aggregations



Performance improvements require measured execution

results before they can be reported.



\## 9. Data Limitations



\- The dataset is synthetic and does not represent

&#x20; actual commercial transactions.

\- December is a partial reporting month.

\- Customer inactivity thresholds are rule-based.

\- Repeat purchase behaviour is influenced by the

&#x20; synthetic data generation process.

\- Revenue is expressed in assumed Indian Rupees.

\- Profit cannot be calculated without product cost data.

\- The dataset does not include returns or refunds.



\## 10. Technology Stack



\- MySQL

\- Python

\- Faker

\- MySQL Connector

\- SQL

\- MySQL Workbench



