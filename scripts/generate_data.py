import random
from datetime import date, timedelta
from decimal import Decimal
from getpass import getpass

import mysql.connector
from faker import Faker

fake = Faker("en_IN")

random.seed(42)
Faker.seed(42)

# Database connection
connection = mysql.connector.connect(
    host="127.0.0.1",
    port=3306,
    user="root",
    password=getpass("Enter MySQL password: "),
    database="ecommerce_analytics_dev"
)

cursor = connection.cursor()

try:
    # Safety check: Only populate empty tables
    for table in ["customers", "products", "orders", "order_items"]:
        cursor.execute(f"SELECT COUNT(*) FROM {table}")

        if cursor.fetchone()[0] > 0:
            raise ValueError(f"Table {table} is not empty.")

    # 1. Generate customers
    cities = {
        "Mumbai": "West",
        "Pune": "West",
        "Nagpur": "West",
        "Ahmedabad": "West",
        "Delhi": "North",
        "Jaipur": "North",
        "Lucknow": "North",
        "Chennai": "South",
        "Bangalore": "South",
        "Hyderabad": "South",
        "Kolkata": "East",
        "Patna": "East",
        "Bhubaneswar": "East",
        "Bhopal": "Central",
        "Raipur": "Central",
        "Indore": "Central"
    }

    customers = []

    for customer_id in range(1, 501):
        city = random.choice(list(cities.keys()))

        customers.append((
            customer_id,
            fake.name()[:50],
            city,
            cities[city]
        ))

    cursor.executemany("""
        INSERT INTO customers
        (customer_id, customer_name, city, region)
        VALUES (%s, %s, %s, %s)
    """, customers)

    print("500 customers generated.")

    # 2. Generate products
    catalog = {
        "Electronics": [
            "Laptop", "Smartphone", "Tablet", "Monitor",
            "Smartwatch", "Camera", "Television",
            "Printer", "Router", "Speaker"
        ],
        "Accessories": [
            "Keyboard", "Mouse", "Headphones", "USB Cable",
            "Power Bank", "Laptop Bag", "Webcam",
            "USB Hub", "Charger", "Memory Card"
        ],
        "Home Appliances": [
            "Mixer", "Microwave", "Air Fryer", "Iron",
            "Vacuum Cleaner", "Water Purifier",
            "Electric Kettle", "Fan", "Toaster",
            "Coffee Maker"
        ],
        "Fashion": [
            "Shirt", "Jeans", "T-Shirt", "Jacket",
            "Shoes", "Watch", "Wallet",
            "Sunglasses", "Backpack", "Belt"
        ],
        "Sports": [
            "Cricket Bat", "Football", "Badminton Racket",
            "Yoga Mat", "Dumbbells", "Basketball",
            "Skipping Rope", "Tennis Racket",
            "Sports Shoes", "Gym Bag"
        ]
    }

    price_ranges = {
        "Electronics": (3000, 80000),
        "Accessories": (300, 5000),
        "Home Appliances": (1000, 25000),
        "Fashion": (400, 5000),
        "Sports": (300, 8000)
    }

    products = []
    product_prices = {}
    product_id = 1

    for category, names in catalog.items():
        for name in names:
            products.append((product_id, name, category))

            minimum, maximum = price_ranges[category]

            product_prices[product_id] = Decimal(
                random.randint(minimum, maximum)
            )

            product_id += 1

    cursor.executemany("""
        INSERT INTO products
        (product_id, product_name, category)
        VALUES (%s, %s, %s)
    """, products)

    print("50 products generated.")

    # 3. Generate orders
    orders = []

    start_date = date(2026, 1, 1)
    end_date = date(2026, 12, 24)

    total_days = (end_date - start_date).days

    # Reserve 50 customers who have never ordered
    active_customers = random.sample(
        range(1, 501), 450
    )

    order_dates = sorted([
        start_date + timedelta(
            days=random.randint(0, total_days)
        )
        for _ in range(5000)
    ])

    # Ensure each active customer has at least one order
    order_customers = active_customers.copy()

    order_customers.extend(
        random.choices(active_customers, k=4550)
    )

    random.shuffle(order_customers)

    for order_id, order_date in enumerate(order_dates, 1):
        orders.append((
            order_id,
            order_customers[order_id - 1],
            order_date
        ))

    cursor.executemany("""
        INSERT INTO orders
        (order_id, customer_id, order_date)
        VALUES (%s, %s, %s)
    """, orders)

    print("5000 orders generated.")

    # 4. Generate order items
    order_items = []
    order_item_id = 1

    for order_id in range(1, 5001):

        item_count = random.choices(
            [1, 2, 3, 4],
            weights=[20, 35, 30, 15],
            k=1
        )[0]

        selected_products = random.sample(
            range(1, 51), item_count
        )

        for product_id in selected_products:

            quantity = random.choices(
                [1, 2, 3, 4, 5],
                weights=[55, 25, 12, 5, 3],
                k=1
            )[0]

            unit_price = product_prices[product_id]

            order_items.append((
                order_item_id,
                order_id,
                product_id,
                quantity,
                unit_price
            ))

            order_item_id += 1

    cursor.executemany("""
        INSERT INTO order_items
        (order_item_id, order_id, product_id,
         quantity, unit_price)
        VALUES (%s, %s, %s, %s, %s)
    """, order_items)

    print(f"{len(order_items)} order items generated.")

    connection.commit()

    print("\nDataset generated successfully!")
    print("Database: ecommerce_analytics_dev")

except Exception as error:
    connection.rollback()
    print("Error:", error)

finally:
    cursor.close()
    connection.close()