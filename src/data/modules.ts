export type ErpModule = {
  title: string;
  description: string;
  items: string[];
};

export const erpModules: ErpModule[] = [
  {
    title: "Finance & Accounting",
    description: "Core financial controls for daily operations and long-term reporting.",
    items: [
      "Accounts",
      "Account types",
      "Currencies",
      "Journal entries",
      "Invoices",
      "Bills",
      "Payments",
      "Receipts",
      "Tax rules",
    ],
  },
  {
    title: "Sales & CRM",
    description: "From quotations to receipts, with customer management built in.",
    items: [
      "Customers",
      "Sales orders",
      "Sales invoices",
      "Sales receipts",
      "POS",
      "Contact history",
      "Discount rules",
    ],
  },
  {
    title: "Purchasing & Vendors",
    description: "Track procurement, bills, and vendor relationships cleanly.",
    items: [
      "Vendors",
      "Purchase orders",
      "Purchase bills",
      "Vendor payments",
      "Returns",
      "Approval workflow",
    ],
  },
  {
    title: "Inventory & Warehouse",
    description: "Movement-based inventory control with traceability and adjustments.",
    items: [
      "Products",
      "Services",
      "Lots",
      "Unit measurements",
      "Inventory receive",
      "Inventory exit",
      "Inventory transfer",
      "Inventory adjust",
      "Stock ledger",
    ],
  },
  {
    title: "People & Payroll",
    description: "HR basics for team records, payroll periods, and payroll runs.",
    items: [
      "Employees",
      "Salary structures",
      "Payroll periods",
      "Payroll runs",
      "Attendance-ready foundation",
      "Department-ready foundation",
    ],
  },
  {
    title: "Administration & Reporting",
    description: "Permissions, branding, settings, dashboards, and operational insights.",
    items: [
      "Users",
      "Groups & roles",
      "Permissions",
      "Theme settings",
      "Language settings",
      "Company profile",
      "Dashboard",
      "Standard reports",
      "Printable templates",
    ],
  },
];
