
import unittest
from decimal import Decimal

from app import app


class BackendTests(unittest.TestCase):

    def setUp(self):
        self.client = app.test_client()

    def get_data(self, endpoint):
        response = self.client.get(endpoint)

        self.assertEqual(response.status_code, 200)

        result = response.get_json()

        self.assertTrue(result["success"])
        self.assertIn("data", result)

        return result["data"]

    # Test 1: Homepage
    def test_homepage(self):
        response = self.client.get("/")
        self.assertEqual(response.status_code, 200)

    # Test 2: Database health
    def test_health(self):
        response = self.client.get("/api/health")

        self.assertEqual(response.status_code, 200)
        self.assertEqual(
            response.get_json()["database"],
            "connected"
        )

    # Test 3: All analytics endpoints
    def test_all_endpoints(self):
        endpoints = [
            "/api/kpis",
            "/api/monthly-sales",
            "/api/customers/overview",
            "/api/customers/top",
            "/api/products/top",
            "/api/categories",
            "/api/regions",
            "/api/cities",
            "/api/customers/retention",
            "/api/business-performance"
        ]

        for endpoint in endpoints:
            with self.subTest(endpoint=endpoint):
                data = self.get_data(endpoint)
                self.assertIsNotNone(data)

    # Test 4: Executive KPI accuracy
    def test_executive_kpis(self):
        data = self.get_data("/api/kpis")

        self.assertEqual(data["total_orders"], 5000)
        self.assertEqual(data["purchasing_customers"], 450)
        self.assertEqual(data["total_units_sold"], 21036)

        self.assertAlmostEqual(
            data["total_revenue"],
            256520110.00,
            places=2
        )

        self.assertAlmostEqual(
            data["avg_order_value"],
            51304.02,
            places=2
        )

    # Test 5: Customer consistency
    def test_customer_overview(self):
        data = self.get_data("/api/customers/overview")

        self.assertEqual(data["total_customers"], 500)
        self.assertEqual(data["purchasing_customers"], 450)
        self.assertEqual(data["never_purchased"], 50)

        self.assertEqual(
            data["purchasing_customers"]
            + data["never_purchased"],
            data["total_customers"]
        )

        self.assertEqual(
            data["one_time_customers"]
            + data["repeat_customers"],
            data["purchasing_customers"]
        )

    # Test 6: Monthly sales consistency
    def test_monthly_sales(self):
        monthly = self.get_data("/api/monthly-sales")
        kpis = self.get_data("/api/kpis")

        self.assertEqual(len(monthly), 12)

        self.assertEqual(
            sum(row["total_orders"] for row in monthly),
            kpis["total_orders"]
        )

        self.assertEqual(
            sum(row["total_units_sold"] for row in monthly),
            kpis["total_units_sold"]
        )

        self.assertAlmostEqual(
            sum(row["total_revenue"] for row in monthly),
            kpis["total_revenue"],
            places=2
        )

        self.assertIsNone(
            monthly[0]["revenue_growth_percentage"]
        )

    # Test 7: Regional revenue consistency
    def test_regional_revenue(self):
        regions = self.get_data("/api/regions")
        kpis = self.get_data("/api/kpis")

        self.assertEqual(len(regions), 5)

        self.assertAlmostEqual(
            sum(row["total_revenue"] for row in regions),
            kpis["total_revenue"],
            places=2
        )

    # Test 8: Category revenue consistency
    def test_category_revenue(self):
        categories = self.get_data("/api/categories")
        kpis = self.get_data("/api/kpis")

        self.assertEqual(len(categories), 5)

        self.assertAlmostEqual(
            sum(row["total_revenue"] for row in categories),
            kpis["total_revenue"],
            places=2
        )

    # Test 9: Customer retention consistency
    def test_customer_retention(self):
        segments = self.get_data("/api/customers/retention")
        customers = self.get_data("/api/customers/overview")

        self.assertEqual(
            sum(row["total_customers"] for row in segments),
            customers["total_customers"]
        )

        self.assertAlmostEqual(
            sum(row["customer_percentage"] for row in segments),
            100,
            delta=0.05
        )

    # Test 10: Top products and customers
    def test_top_rankings(self):
        products = self.get_data("/api/products/top")
        customers = self.get_data("/api/customers/top")

        self.assertEqual(len(products), 10)
        self.assertEqual(len(customers), 10)

        revenues = [
            row["total_revenue"] for row in products
        ]

        spending = [
            row["total_spending"] for row in customers
        ]

        self.assertEqual(
            revenues,
            sorted(revenues, reverse=True)
        )

        self.assertEqual(
            spending,
            sorted(spending, reverse=True)
        )

    # Test 11: Regional business contribution
    def test_business_performance(self):
        data = self.get_data("/api/business-performance")

        self.assertEqual(len(data), 5)

        self.assertAlmostEqual(
            sum(
                row["revenue_contribution_percentage"]
                for row in data
            ),
            100,
            delta=0.05
        )

    # Test 12: Invalid endpoint handling
    def test_invalid_endpoint(self):
        response = self.client.get("/api/invalid")

        self.assertEqual(response.status_code, 404)
        self.assertFalse(response.get_json()["success"])


if __name__ == "__main__":
    unittest.main(verbosity=2)
