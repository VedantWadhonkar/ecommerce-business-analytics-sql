"use strict";

/* =========================================
   CommerceBI - Dashboard JavaScript
   ========================================= */

// 1. API Configuration

const API_ENDPOINTS = {
    kpis: "/api/kpis",
    monthlySales: "/api/monthly-sales",
    customerOverview: "/api/customers/overview",
    topCustomers: "/api/customers/top",
    topProducts: "/api/products/top",
    categories: "/api/categories",
    regions: "/api/regions",
    cities: "/api/cities",
    retention: "/api/customers/retention",
    performance: "/api/business-performance"
};

let dashboardData = {};
let isLoading = false;


// 2. Formatting Utilities

function formatNumber(value) {
    if (value === null || value === undefined) {
        return "--";
    }

    return new Intl.NumberFormat("en-IN", {
        maximumFractionDigits: 0
    }).format(value);
}


function formatCurrency(value) {
    if (value === null || value === undefined) {
        return "--";
    }

    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(value);
}


function formatCompactCurrency(value) {
    if (value === null || value === undefined) {
        return "--";
    }

    if (Math.abs(value) >= 10000000) {
        return `₹${(value / 10000000).toFixed(2)} Cr`;
    }

    if (Math.abs(value) >= 100000) {
        return `₹${(value / 100000).toFixed(2)} L`;
    }

    return formatCurrency(value);
}


function formatPercentage(value) {
    if (value === null || value === undefined) {
        return "--";
    }

    return `${Number(value).toFixed(2)}%`;
}


function formatMonth(value) {
    if (!value) {
        return "--";
    }

    const [year, month] = value.split("-");

    return new Date(
        Number(year),
        Number(month) - 1,
        1
    ).toLocaleDateString("en-IN", {
        month: "short",
        year: "numeric"
    });
}


function setText(id, value) {
    const element = document.getElementById(id);

    if (element) {
        element.textContent = value;
    }
}


// 3. Fetch API Data

async function fetchAPI(endpoint) {
    const response = await fetch(endpoint, {
        method: "GET",
        cache: "no-store",
        headers: {
            "Accept": "application/json"
        }
    });

    if (!response.ok) {
        throw new Error(
            `Request failed: ${endpoint} (${response.status})`
        );
    }

    const result = await response.json();

    if (!result.success) {
        throw new Error(
            result.message || "Unable to retrieve data."
        );
    }

    return result.data;
}


// 4. Database Health Check

async function checkSystemHealth() {
    const statusDot = document.getElementById("statusDot");

    try {
        const response = await fetch("/api/health", {
            cache: "no-store"
        });

        if (!response.ok) {
            throw new Error("Health check failed.");
        }

        const result = await response.json();

        if (result.status !== "healthy") {
            throw new Error("Database unavailable.");
        }

        statusDot?.classList.remove("offline");
        statusDot?.classList.add("online");

        setText("systemStatus", "Database connected");

    } catch (error) {
        statusDot?.classList.remove("online");
        statusDot?.classList.add("offline");

        setText("systemStatus", "Database unavailable");

        console.error(error);
    }
}


// 5. Loading and Error States

function setLoading(loading) {
    isLoading = loading;

    const loadingState = document.getElementById("loadingState");
    if (loadingState) loadingState.hidden = !loading;

    const refreshButton = document.getElementById(
        "refreshButton"
    );

    if (!refreshButton) return;
    refreshButton.disabled = loading;

    const icon = refreshButton.querySelector("i");

    icon?.classList.toggle("fa-spin", loading);
}


function showError(message) {
    const errorState = document.getElementById("errorState");

    if (!errorState) return;
    errorState.textContent = message;
    errorState.hidden = false;
}


function clearError() {
    const errorState = document.getElementById("errorState");

    if (!errorState) return;
    errorState.hidden = true;
    errorState.textContent = "";
}


// 6. Executive KPI Cards

function renderKPIs() {
    const kpis = dashboardData.kpis;
    const customers = dashboardData.customerOverview;

    const purchaseRate = customers.total_customers > 0
        ? (
            customers.purchasing_customers /
            customers.total_customers
        ) * 100
        : 0;

    setText(
        "totalRevenue",
        formatCompactCurrency(kpis.total_revenue)
    );

    const revenueElement = document.getElementById("totalRevenue");
    if (revenueElement) revenueElement.title = formatCurrency(kpis.total_revenue);

    setText(
        "totalOrders",
        formatNumber(kpis.total_orders)
    );

    setText(
        "totalCustomers",
        formatNumber(customers.total_customers)
    );

    setText(
        "avgOrderValue",
        formatCurrency(kpis.avg_order_value)
    );

    setText(
        "totalUnits",
        formatNumber(kpis.total_units_sold)
    );

    setText(
        "purchaseRate",
        formatPercentage(purchaseRate)
    );
}


// 7. Customer KPI Cards

function renderCustomerKPIs() {
    const customers = dashboardData.customerOverview;

    setText(
        "purchasingCustomers",
        formatNumber(customers.purchasing_customers)
    );

    setText(
        "neverPurchased",
        formatNumber(customers.never_purchased)
    );

    setText(
        "repeatCustomers",
        formatNumber(customers.repeat_customers)
    );

    setText(
        "repeatCustomerRate",
        formatPercentage(customers.repeat_customer_rate)
    );
}


// 8. Reusable Table Renderer

function renderTable(bodyId, rows, columns) {
    const tbody = document.getElementById(bodyId);

    if (!tbody) {
        return;
    }

    tbody.replaceChildren();

    if (!rows.length) {
        const tr = document.createElement("tr");
        const td = document.createElement("td");

        td.colSpan = columns.length;
        td.textContent = "No data available.";

        tr.appendChild(td);
        tbody.appendChild(tr);

        return;
    }

    const fragment = document.createDocumentFragment();

    rows.forEach(row => {
        const tr = document.createElement("tr");

        columns.forEach(column => {
            const td = document.createElement("td");
            const value = row[column.key];

            td.textContent = column.format
                ? column.format(value)
                : value ?? "--";

            td.dataset.value = value ?? "";

            if (column.className) {
                td.className = column.className(value);
            }

            tr.appendChild(td);
        });

        fragment.appendChild(tr);
    });

    tbody.appendChild(fragment);
}


// 9. Growth and Performance Styling

function growthClass(value) {
    if (value === null || value === undefined) {
        return "neutral";
    }

    if (value > 0) {
        return "positive";
    }

    if (value < 0) {
        return "negative";
    }

    return "neutral";
}


function performanceClass(value) {
    if (value === "Above Average") {
        return "positive";
    }

    if (value === "Below Average") {
        return "negative";
    }

    return "neutral";
}


// 10. Monthly Sales Table

function renderSalesTable() {
    renderTable(
        "salesTableBody",
        dashboardData.monthlySales,
        [
            { key: "sales_month", format: formatMonth },
            { key: "total_orders", format: formatNumber },
            { key: "total_units_sold", format: formatNumber },
            { key: "total_revenue", format: formatCurrency },
            { key: "previous_revenue", format: formatCurrency },
            {
                key: "revenue_growth_percentage",
                format: formatPercentage,
                className: growthClass
            }
        ]
    );
}


// 11. Top Customers Table

function renderCustomersTable() {
    renderTable(
        "customersTableBody",
        dashboardData.topCustomers,
        [
            { key: "customer_id" },
            { key: "customer_name" },
            { key: "region" },
            { key: "total_orders", format: formatNumber },
            { key: "total_spending", format: formatCurrency }
        ]
    );
}


// 12. Top Products Table

function renderProductsTable() {
    renderTable(
        "productsTableBody",
        dashboardData.topProducts,
        [
            { key: "product_id" },
            { key: "product_name" },
            { key: "category" },
            { key: "total_units_sold", format: formatNumber },
            { key: "total_revenue", format: formatCurrency }
        ]
    );
}


// 13. Regional Performance Table

function renderRegionsTable() {
    renderTable(
        "regionsTableBody",
        dashboardData.regions,
        [
            { key: "region" },
            { key: "total_customers", format: formatNumber },
            { key: "total_orders", format: formatNumber },
            { key: "total_revenue", format: formatCurrency }
        ]
    );
}


// 14. City Performance Table

function renderCitiesTable() {
    renderTable(
        "citiesTableBody",
        dashboardData.cities,
        [
            { key: "city" },
            { key: "region" },
            { key: "total_orders", format: formatNumber },
            { key: "total_revenue", format: formatCurrency }
        ]
    );
}


// 15. Customer Retention Table

function renderRetentionTable() {
    renderTable(
        "retentionTableBody",
        dashboardData.retention,
        [
            { key: "customer_segment" },
            { key: "total_customers", format: formatNumber },
            {
                key: "customer_percentage",
                format: formatPercentage
            }
        ]
    );
}


// 16. Business Performance Table

function renderPerformanceTable() {
    renderTable(
        "performanceTableBody",
        dashboardData.performance,
        [
            { key: "regional_rank" },
            { key: "region" },
            { key: "total_revenue", format: formatCurrency },
            {
                key: "avg_regional_revenue",
                format: formatCurrency
            },
            {
                key: "revenue_contribution_percentage",
                format: formatPercentage
            },
            {
                key: "performance_status",
                className: performanceClass
            }
        ]
    );
}


// 17. Render Dashboard Data

function renderDashboard() {
    renderKPIs();
    renderCustomerKPIs();

    renderSalesTable();
    renderCustomersTable();
    renderProductsTable();
    renderRegionsTable();
    renderCitiesTable();
    renderRetentionTable();
    renderPerformanceTable();

    restoreTableState();

    renderActiveCharts();
}

// 18. Load All Analytics Data

async function loadDashboard() {
    if (isLoading) {
        return;
    }

    setLoading(true);
    clearError();

    try {
        await checkSystemHealth();

        const entries = Object.entries(API_ENDPOINTS);
        const results = {};

        // Limit simultaneous requests to avoid
        // exhausting the five-connection MySQL pool.

        const batchSize = 3;

        for (let i = 0; i < entries.length; i += batchSize) {
            const batch = entries.slice(i, i + batchSize);

            const batchResults = await Promise.all(
                batch.map(async ([key, endpoint]) => {
                    const data = await fetchAPI(endpoint);

                    return [key, data];
                })
            );

            batchResults.forEach(([key, data]) => {
                results[key] = data;
            });
        }

        dashboardData = results;

        renderDashboard();

        setText(
            "lastUpdated",
            "Last refreshed: " +
            new Date().toLocaleString("en-IN")
        );

        console.log(
            "All analytics APIs loaded successfully.",
            dashboardData
        );

    } catch (error) {
        console.error("Dashboard loading failed:", error);

        showError(
            "Unable to load analytics data. " +
            "Please check the server and try refreshing. " +
            "Previously displayed values may be outdated."
        );

    } finally {
        setLoading(false);
    }
}


// 19. Initialize Dashboard

document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("refreshButton")
        ?.addEventListener("click", loadDashboard);

    loadDashboard();
});



/* =========================================
   20. Chart.js Visualizations
   ========================================= */

const chartInstances = {};

const chartColors = {
    blue: "#2563eb",
    purple: "#7c3aed",
    green: "#16a34a",
    orange: "#ea580c",
    cyan: "#0891b2",
    pink: "#db2777",
    red: "#dc2626",
    gray: "#94a3b8"
};

const chartPalette = [
    "#2563eb",
    "#7c3aed",
    "#16a34a",
    "#f59e0b",
    "#0891b2",
    "#db2777",
    "#64748b",
    "#ea580c",
    "#14b8a6",
    "#6366f1"
];


// 21. Chart Theme Configuration

function getChartTheme() {
    const styles = getComputedStyle(document.body);

    return {
        text: styles.getPropertyValue("--text").trim(),
        muted: styles.getPropertyValue("--muted").trim(),
        border: styles.getPropertyValue("--border").trim(),
        surface: styles.getPropertyValue("--surface").trim()
    };
}


// 22. Reusable Chart Builder

function createChart(
    canvasId,
    type,
    labels,
    datasets,
    settings = {}
) {
    const canvas = document.getElementById(canvasId);

    if (!canvas) {
        return;
    }

    if (chartInstances[canvasId]) {
        chartInstances[canvasId].destroy();
    }

    const theme = getChartTheme();

    const isCircular = ["pie", "doughnut"].includes(type);

    const isHorizontal = settings.indexAxis === "y";

    const valueFormatter = settings.formatter || formatNumber;

    const options = {
        responsive: true,
        maintainAspectRatio: false,

        indexAxis: settings.indexAxis || "x",

        animation: {
            duration: 600
        },

        interaction: {
            mode: isCircular ? "nearest" : "index",
            intersect: isCircular
        },

        plugins: {
            legend: {
                display: settings.legend ?? isCircular,
                position: "bottom",

                labels: {
                    color: theme.muted,
                    usePointStyle: true,
                    padding: 16,

                    font: {
                        family: "Inter",
                        size: 11
                    }
                }
            },

            tooltip: {
                backgroundColor: "#0f172a",
                titleColor: "#ffffff",
                bodyColor: "#e2e8f0",
                padding: 12,
                cornerRadius: 8,

                callbacks: {
                    label(context) {
                        const value = isCircular
                            ? context.parsed
                            : isHorizontal
                                ? context.parsed.x
                                : context.parsed.y;

                        const label =
                            isCircular ? context.label : context.dataset.label;

                        return `${label}: ${valueFormatter(value)}`;
                    }
                }
            }
        }
    };

    if (!isCircular) {
        const valueAxis = {
            beginAtZero: true,

            ticks: {
                color: theme.muted,

                callback(value) {
                    return settings.axisFormatter
                        ? settings.axisFormatter(value)
                        : valueFormatter(value);
                },

                font: {
                    size: 10
                }
            },

            grid: {
                color: theme.border
            },

            border: {
                display: false
            }
        };

        const categoryAxis = {
            ticks: {
                color: theme.muted,
                font: {
                    size: 10
                }
            },

            grid: {
                display: false
            },

            border: {
                display: false
            }
        };

        options.scales = isHorizontal
            ? {
                x: valueAxis,
                y: categoryAxis
            }
            : {
                x: categoryAxis,
                y: valueAxis
            };
    }

    if (type === "doughnut") {
        options.cutout = "68%";
    }

    chartInstances[canvasId] = new Chart(canvas, {
        type: type,

        data: {
            labels: labels,
            datasets: datasets
        },

        options: options
    });
}


// 23. Dataset Builders

function barDataset(label, values, color) {
    return {
        label: label,
        data: values.map(value => value == null || value === "" || !Number.isFinite(Number(value)) ? null : Number(value)),
        backgroundColor: color,
        borderRadius: 5,
        borderSkipped: false,
        maxBarThickness: 45
    };
}


function lineDataset(label, values, color) {
    return {
        label: label,
        data: values.map(value => value == null || value === "" || !Number.isFinite(Number(value)) ? null : Number(value)),
        borderColor: color,
        backgroundColor: color + "18",
        borderWidth: 3,
        pointRadius: 3,
        pointHoverRadius: 6,
        pointBackgroundColor: color,
        tension: 0.35,
        fill: true,
        spanGaps: false
    };
}


function circularDataset(label, values, colors) {
    return {
        label: label,
        data: values.map(value => value == null || value === "" || !Number.isFinite(Number(value)) ? null : Number(value)),
        backgroundColor: colors,
        borderColor: getChartTheme().surface,
        borderWidth: 3,
        hoverOffset: 8
    };
}


// 24. Chart Formatting Settings

const currencyChartSettings = {
    formatter: formatCurrency,
    axisFormatter: formatCompactCurrency
};

const percentageChartSettings = {
    formatter: formatPercentage,

    axisFormatter(value) {
        return `${value}%`;
    }
};


// 25. Executive Overview Charts

function renderOverviewCharts() {
    const sales = dashboardData.monthlySales;
    const categories = dashboardData.categories;
    const regions = dashboardData.regions;
    const customers = dashboardData.customerOverview;

    // Chart 1: Monthly Revenue Trend

    createChart(
        "overviewRevenueChart",
        "line",
        sales.map(row => formatMonth(row.sales_month)),
        [
            lineDataset(
                "Revenue",
                sales.map(row => row.total_revenue),
                chartColors.blue
            )
        ],
        currencyChartSettings
    );

    // Chart 2: Category Revenue

    createChart(
        "overviewCategoryChart",
        "doughnut",
        categories.map(row => row.category),
        [
            circularDataset(
                "Revenue",
                categories.map(row => row.total_revenue),
                chartPalette
            )
        ],
        currencyChartSettings
    );

    // Chart 3: Regional Performance

    createChart(
        "overviewRegionChart",
        "bar",
        regions.map(row => row.region),
        [
            barDataset(
                "Revenue",
                regions.map(row => row.total_revenue),
                chartColors.cyan
            )
        ],
        {
            ...currencyChartSettings,
            indexAxis: "y"
        }
    );

    // Chart 4: Customer Distribution

    createChart(
        "overviewCustomerChart",
        "doughnut",
        ["Purchasing", "Never Purchased"],
        [
            circularDataset(
                "Customers",
                [
                    customers.purchasing_customers,
                    customers.never_purchased
                ],
                [
                    chartColors.green,
                    chartColors.gray
                ]
            )
        ]
    );
}


// 26. Sales Analytics Charts

function renderSalesCharts() {
    const sales = dashboardData.monthlySales;

    const months = sales.map(
        row => formatMonth(row.sales_month)
    );

    // Chart 5: Monthly Revenue

    createChart(
        "salesRevenueChart",
        "bar",
        months,
        [
            barDataset(
                "Revenue",
                sales.map(row => row.total_revenue),
                chartColors.blue
            )
        ],
        currencyChartSettings
    );

    // Chart 6: Monthly Growth

    const growth = sales.map(
        row => row.revenue_growth_percentage
    );

    createChart(
        "salesGrowthChart",
        "bar",
        months,
        [
            barDataset(
                "Revenue Growth",
                growth,
                growth.map(value =>
                    value === null
                        ? chartColors.gray
                        : value >= 0
                            ? chartColors.green
                            : chartColors.red
                )
            )
        ],
        percentageChartSettings
    );

    // Chart 7: Monthly Orders

    createChart(
        "salesOrdersChart",
        "line",
        months,
        [
            lineDataset(
                "Orders",
                sales.map(row => row.total_orders),
                chartColors.purple
            )
        ]
    );

    // Chart 8: Monthly Units Sold

    createChart(
        "salesUnitsChart",
        "bar",
        months,
        [
            barDataset(
                "Units Sold",
                sales.map(row => row.total_units_sold),
                chartColors.orange
            )
        ]
    );
}


// 27. Customer Analytics Charts

function renderCustomerCharts() {
    const customers = dashboardData.customerOverview;
    const topCustomers = dashboardData.topCustomers;

    // Chart 9: Customer Purchase Behavior

    createChart(
        "customerBehaviorChart",
        "doughnut",
        [
            "Never Purchased",
            "One-Time Customers",
            "Repeat Customers"
        ],
        [
            circularDataset(
                "Customers",
                [
                    customers.never_purchased,
                    customers.one_time_customers,
                    customers.repeat_customers
                ],
                [
                    chartColors.gray,
                    chartColors.orange,
                    chartColors.green
                ]
            )
        ]
    );

    // Chart 10: Top Customers

    createChart(
        "topCustomersChart",
        "bar",
        topCustomers.map(row => row.customer_name),
        [
            barDataset(
                "Total Spending",
                topCustomers.map(row => row.total_spending),
                chartColors.purple
            )
        ],
        {
            ...currencyChartSettings,
            indexAxis: "y"
        }
    );
}


// 28. Product Analytics Charts

function renderProductCharts() {
    const products = dashboardData.topProducts;
    const categories = dashboardData.categories;

    // Chart 11: Top Products

    createChart(
        "topProductsChart",
        "bar",
        products.map(row => row.product_name),
        [
            barDataset(
                "Revenue",
                products.map(row => row.total_revenue),
                chartColors.blue
            )
        ],
        {
            ...currencyChartSettings,
            indexAxis: "y"
        }
    );

    // Chart 12: Category Distribution

    createChart(
        "categoryRevenueChart",
        "doughnut",
        categories.map(row => row.category),
        [
            circularDataset(
                "Revenue",
                categories.map(row => row.total_revenue),
                chartPalette
            )
        ],
        currencyChartSettings
    );
}


// 29. Regional Analytics Charts

function renderRegionalCharts() {
    const regions = dashboardData.regions;

    // Chart 13: Regional Revenue

    createChart(
        "regionRevenueChart",
        "bar",
        regions.map(row => row.region),
        [
            barDataset(
                "Revenue",
                regions.map(row => row.total_revenue),
                chartColors.cyan
            )
        ],
        currencyChartSettings
    );

    // Chart 14: Regional Orders

    createChart(
        "regionOrdersChart",
        "bar",
        regions.map(row => row.region),
        [
            barDataset(
                "Orders",
                regions.map(row => row.total_orders),
                chartColors.purple
            )
        ]
    );
}


// 30. Customer Retention Charts

function renderRetentionCharts() {
    const segments = dashboardData.retention;

    const segmentColors = {
        "Active": chartColors.green,
        "At Risk": chartColors.orange,
        "Inactive": chartColors.red,
        "Never Purchased": chartColors.gray
    };

    const colors = segments.map(
        row => segmentColors[row.customer_segment]
            || chartColors.blue
    );

    // Chart 15: Customer Recency Segments

    createChart(
        "retentionChart",
        "bar",
        segments.map(row => row.customer_segment),
        [
            barDataset(
                "Customers",
                segments.map(row => row.total_customers),
                colors
            )
        ]
    );

    // Chart 16: Segment Distribution

    createChart(
        "retentionPercentageChart",
        "doughnut",
        segments.map(row => row.customer_segment),
        [
            circularDataset(
                "Customer Percentage",
                segments.map(row => row.customer_percentage),
                colors
            )
        ],
        percentageChartSettings
    );
}


// 31. Business Performance Charts

function renderPerformanceCharts() {
    const performance = dashboardData.performance;

    // Chart 17: Regional Revenue vs Average

    createChart(
        "benchmarkChart",
        "bar",
        performance.map(row => row.region),
        [
            barDataset(
                "Actual Revenue",
                performance.map(row => row.total_revenue),
                chartColors.blue
            ),

            barDataset(
                "Average Regional Revenue",
                performance.map(
                    row => row.avg_regional_revenue
                ),
                chartColors.gray
            )
        ],
        {
            ...currencyChartSettings,
            legend: true
        }
    );

    // Chart 18: Revenue Contribution

    createChart(
        "contributionChart",
        "doughnut",
        performance.map(row => row.region),
        [
            circularDataset(
                "Revenue Contribution",
                performance.map(
                    row => row.revenue_contribution_percentage
                ),
                chartPalette
            )
        ],
        percentageChartSettings
    );
}


// 32. Render Charts for the Active Section

function renderActiveCharts() {
    if (!dashboardData.kpis) {
        return;
    }

    if (typeof Chart === "undefined") {
        showError(
            "Chart.js could not be loaded. " +
            "Please check your internet connection."
        );

        return;
    }

    const activeSection = document.querySelector(
        ".dashboard-section.active:not([hidden])"
    ) || Array.from(document.querySelectorAll(".dashboard-section"))
        .find(section => !section.hidden && section.getClientRects().length > 0);

    if (!activeSection) {
        return;
    }

    const renderers = {
        overview: renderOverviewCharts,
        sales: renderSalesCharts,
        customers: renderCustomerCharts,
        products: renderProductCharts,
        regions: renderRegionalCharts,
        retention: renderRetentionCharts,
        performance: renderPerformanceCharts
    };

    const renderer = renderers[activeSection.id];

    if (renderer) {
        renderer();
    }
}

/* =========================================
   33. Dashboard Navigation
   ========================================= */

const sectionDetails = {
    overview: {
        title: "Executive Overview",
        subtitle: "E-Commerce Business Intelligence Dashboard"
    },
    sales: {
        title: "Sales Analytics",
        subtitle: "Revenue trends, order volume and monthly growth"
    },
    customers: {
        title: "Customer Analytics",
        subtitle: "Customer spending and purchasing behavior"
    },
    products: {
        title: "Product Analytics",
        subtitle: "Product and category performance"
    },
    regions: {
        title: "Regional Analytics",
        subtitle: "Regional and city-level business performance"
    },
    retention: {
        title: "Customer Retention",
        subtitle: "Customer recency and segmentation analysis"
    },
    performance: {
        title: "Business Performance",
        subtitle: "Revenue benchmarking and regional contribution"
    }
};


function switchSection(sectionId) {
    const target = document.getElementById(sectionId);

    if (!sectionDetails[sectionId] || !target) {
        return;
    }

    // Update dashboard sections
    document.querySelectorAll(".dashboard-section")
        .forEach(section => {
            const active = section.id === sectionId;

            section.hidden = !active;
            section.classList.toggle("active", active);
        });

    // Update sidebar navigation
    document.querySelectorAll(".nav-link")
        .forEach(button => {
            const active =
                button.dataset.section === sectionId;

            button.classList.toggle("active", active);

            if (active) {
                button.setAttribute("aria-current", "page");
            } else {
                button.removeAttribute("aria-current");
            }
        });

    // Update page heading
    setText(
        "pageTitle",
        sectionDetails[sectionId].title
    );

    setText(
        "pageSubtitle",
        sectionDetails[sectionId].subtitle
    );

    // Close mobile sidebar
    document.getElementById("sidebar")
        .classList.remove("open");

    document.getElementById("menuToggle")
        .setAttribute("aria-expanded", "false");

    // Scroll to the top
    window.scrollTo({
        top: 0,
        behavior: "instant"
    });

    // Render charts after the section becomes visible
    requestAnimationFrame(() => {
        try {
            renderActiveCharts();
        } catch (error) {
            console.error("Chart rendering failed:", error);
            showError("Unable to render section charts.");
        }
    });
}


/* =========================================
   34. Initialize Navigation
   ========================================= */

function initializeNavigation() {
    const navButtons =
        document.querySelectorAll(".nav-link");

    navButtons.forEach(button => {
        button.addEventListener("click", () => {
            switchSection(button.dataset.section);
        });
    });

    const sidebar = document.getElementById("sidebar");
    const menuToggle = document.getElementById("menuToggle");

    menuToggle.setAttribute("aria-expanded", "false");

    // Mobile navigation toggle
    menuToggle.addEventListener("click", () => {
        const isOpen = sidebar.classList.toggle("open");

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );
    });

    // Close mobile sidebar when clicking outside
    document.addEventListener("click", event => {
        if (
            window.innerWidth <= 1000 &&
            sidebar.classList.contains("open") &&
            !sidebar.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            sidebar.classList.remove("open");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );
        }
    });

    // Close sidebar using Escape
    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            sidebar.classList.remove("open");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );
        }
    });

    document.querySelector(".nav-link.active")
        ?.setAttribute("aria-current", "page");
}


document.addEventListener(
    "DOMContentLoaded",
    initializeNavigation
);


/* =========================================
   35. Table Search Functionality
   ========================================= */

function filterTable(tableId, searchValue) {
    const table = document.getElementById(tableId);

    if (!table) return;

    const query = searchValue.trim().toLowerCase();

    const rows = table.querySelectorAll("tbody tr");

    rows.forEach(row => {
        const text = row.textContent.toLowerCase();

        row.hidden = !text.includes(query);
    });
}


function initializeTableSearch() {
    document.querySelectorAll(".table-search")
        .forEach(input => {
            input.addEventListener("input", () => {
                filterTable(
                    input.dataset.table,
                    input.value
                );
            });
        });
}


/* =========================================
   36. Table Sorting Functionality
   ========================================= */

const tableSortState = {};


function getCellValue(row, columnIndex) {
    const cell = row.cells[columnIndex];

    if (!cell) return "";

    return cell.dataset.value ?? cell.textContent.trim();
}


function compareValues(a, b, ascending) {
    // Keep missing values at the bottom
    if (a === "" && b === "") return 0;
    if (a === "") return 1;
    if (b === "") return -1;

    const numberA = Number(a);
    const numberB = Number(b);

    let result;

    if (
        Number.isFinite(numberA) &&
        Number.isFinite(numberB)
    ) {
        result = numberA - numberB;
    } else {
        result = String(a).localeCompare(
            String(b),
            "en-IN",
            {
                numeric: true,
                sensitivity: "base"
            }
        );
    }

    return ascending ? result : -result;
}


function sortTable(tableId, columnIndex, ascending) {
    const table = document.getElementById(tableId);

    if (!table || !table.tBodies.length) return;

    const tbody = table.tBodies[0];

    const rows = Array.from(tbody.rows);

    // Ignore empty-data placeholder rows
    if (
        rows.length === 1 &&
        rows[0].cells.length === 1
    ) {
        return;
    }

    rows.sort((rowA, rowB) => {
        return compareValues(
            getCellValue(rowA, columnIndex),
            getCellValue(rowB, columnIndex),
            ascending
        );
    });

    rows.forEach(row => tbody.appendChild(row));

    tableSortState[tableId] = {
        columnIndex,
        ascending
    };

    updateSortIndicators(
        table,
        columnIndex,
        ascending
    );
}


function updateSortIndicators(
    table,
    columnIndex,
    ascending
) {
    const headers = table.querySelectorAll("thead th");

    headers.forEach((header, index) => {
        const icon = header.querySelector(".sort-icon");

        if (!icon) return;

        icon.className = "sort-icon fa-solid fa-sort";

        header.setAttribute("aria-sort", "none");

        if (index === columnIndex) {
            icon.className = ascending
                ? "sort-icon fa-solid fa-sort-up"
                : "sort-icon fa-solid fa-sort-down";

            header.setAttribute(
                "aria-sort",
                ascending ? "ascending" : "descending"
            );
        }
    });
}


function initializeTableSorting() {
    document.querySelectorAll(".table-card table")
        .forEach(table => {
            const headers =
                table.querySelectorAll("thead th");

            headers.forEach((header, columnIndex) => {
                header.classList.add("sortable");

                header.tabIndex = 0;

                header.setAttribute("aria-sort", "none");

                const icon = document.createElement("i");

                icon.className =
                    "sort-icon fa-solid fa-sort";

                icon.setAttribute("aria-hidden", "true");

                header.appendChild(icon);

                const handleSort = () => {
                    const current =
                        tableSortState[table.id];

                    const ascending =
                        current &&
                        current.columnIndex === columnIndex
                            ? !current.ascending
                            : true;

                    sortTable(
                        table.id,
                        columnIndex,
                        ascending
                    );
                };

                header.addEventListener(
                    "click",
                    handleSort
                );

                header.addEventListener(
                    "keydown",
                    event => {
                        if (
                            event.key === "Enter" ||
                            event.key === " "
                        ) {
                            event.preventDefault();
                            handleSort();
                        }
                    }
                );
            });
        });
}


/* =========================================
   37. CSV Export Functionality
   ========================================= */

const reportNames = {
    salesTable: "monthly_sales_report",
    customersTable: "top_customers_report",
    productsTable: "top_products_report",
    regionsTable: "regional_performance_report",
    citiesTable: "city_performance_report",
    retentionTable: "customer_retention_report",
    performanceTable: "business_performance_report"
};


function escapeCSV(value) {
    let text = String(value ?? "");

    // Protect spreadsheet applications from
    // interpreting text as executable formulas.
    const numericValue =
        text.trim() !== "" &&
        Number.isFinite(Number(text));

    if (
        !numericValue &&
        /^[\s]*[=+\-@]/.test(text)
    ) {
        text = "'" + text;
    }

    return '"' + text.replace(/"/g, '""') + '"';
}


function exportTableToCSV(tableId) {
    const table = document.getElementById(tableId);

    if (!table) return;

    const headers = Array.from(
        table.querySelectorAll("thead th")
    ).map(header => {
        return escapeCSV(header.textContent.trim());
    });

    const rows = Array.from(
        table.querySelectorAll("tbody tr")
    ).filter(row => {
        return !row.hidden &&
            row.cells.length === headers.length;
    });

    if (!rows.length) {
        alert("No records available to export.");
        return;
    }

    const csvRows = [headers.join(",")];

    rows.forEach(row => {
        const values = Array.from(row.cells)
            .map(cell => {
                const value =
                    cell.dataset.value ??
                    cell.textContent.trim();

                return escapeCSV(value);
            });

        csvRows.push(values.join(","));
    });

    // UTF-8 BOM improves Excel compatibility.
    const csvContent =
        "\uFEFF" + csvRows.join("\r\n");

    const blob = new Blob(
        [csvContent],
        {
            type: "text/csv;charset=utf-8;"
        }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    const date = new Date();

    const dateString = [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, "0"),
        String(date.getDate()).padStart(2, "0")
    ].join("-");

    const reportName =
        reportNames[tableId] || "analytics_report";

    link.href = url;

    link.download =
        `CommerceBI_${reportName}_${dateString}.csv`;

    document.body.appendChild(link);

    link.click();

    link.remove();

    setTimeout(() => {
        URL.revokeObjectURL(url);
    }, 1000);
}


function initializeCSVExport() {
    document.querySelectorAll(".export-button")
        .forEach(button => {
            button.addEventListener("click", () => {
                exportTableToCSV(
                    button.dataset.export
                );
            });
        });
}


/* =========================================
   38. Preserve Table State After Refresh
   ========================================= */

function restoreTableState() {
    Object.entries(tableSortState)
        .forEach(([tableId, state]) => {
            sortTable(
                tableId,
                state.columnIndex,
                state.ascending
            );
        });

    document.querySelectorAll(".table-search")
        .forEach(input => {
            filterTable(
                input.dataset.table,
                input.value
            );
        });
}


/* =========================================
   39. Initialize Table Features
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {
    initializeTableSearch();
    initializeTableSorting();
    initializeCSVExport();
});


/* =========================================
   40. Dark Mode and Theme Persistence
   ========================================= */

const THEME_STORAGE_KEY = "commercebi_theme";


function getSavedTheme() {
    try {
        return localStorage.getItem(THEME_STORAGE_KEY);
    } catch (error) {
        return null;
    }
}


function saveTheme(theme) {
    try {
        localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (error) {
        console.warn("Theme preference could not be saved.");
    }
}


function applyTheme(theme, persist = true) {
    const isDark = theme === "dark";

    document.body.classList.toggle(
        "dark-mode",
        isDark
    );

    const themeButton = document.getElementById(
        "themeToggle"
    );

    const icon = themeButton.querySelector("i");

    icon.className = isDark
        ? "fa-solid fa-sun"
        : "fa-solid fa-moon";

    const buttonLabel = isDark
        ? "Switch to light mode"
        : "Switch to dark mode";

    themeButton.title = buttonLabel;

    themeButton.setAttribute(
        "aria-label",
        buttonLabel
    );

    themeButton.setAttribute(
        "aria-pressed",
        String(isDark)
    );

    if (persist) {
        saveTheme(isDark ? "dark" : "light");
    }

    // Update chart colors for the selected theme
    if (dashboardData.kpis) {
        requestAnimationFrame(() => {
            renderActiveCharts();
        });
    }
}


function initializeTheme() {
    const savedTheme = getSavedTheme();

    const initialTheme = savedTheme === "dark"
        ? "dark"
        : "light";

    applyTheme(initialTheme, false);

    document.getElementById("themeToggle")
        .addEventListener("click", () => {

            const isDark = document.body.classList
                .contains("dark-mode");

            applyTheme(isDark ? "light" : "dark");
        });
}


/* =========================================
   41. Responsive Sidebar Management
   ========================================= */

function initializeResponsiveLayout() {
    const sidebar = document.getElementById("sidebar");
    const menuToggle = document.getElementById("menuToggle");

    const desktopMedia = window.matchMedia(
        "(min-width: 1001px)"
    );

    function handleLayoutChange() {
        sidebar.classList.remove("open");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );
    }

    desktopMedia.addEventListener(
        "change",
        handleLayoutChange
    );
}


/* =========================================
   42. Initialize Theme and Responsive Layout
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {
    initializeTheme();
    initializeResponsiveLayout();
});

