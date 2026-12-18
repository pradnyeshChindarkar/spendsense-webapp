export const BASE_URL = "http://localhost:8080/api/v1";

export const API_ENDPOINTS = {
    LOGIN: "/login",
    REGISTER: "/register",
    GET_USER_INFO: "/profile",

    // Categories
    GET_ALL_CATEGORIES: "/categories",
    ADD_CATEGORY: "/categories",
    UPDATE_CATEGORY: (categoryId) => `/categories/${categoryId}`,
    // Incomes
    GET_ALL_INCOMES: "/incomes",
    CATEGORY_BY_TYPE: (type) => `/categories/${type}`,
    ADD_INCOMES: '/incomes',
    DELETE_INCOME: (incomeId) => `/incomes/${incomeId}`,
    INCOME_EXCEL_DOWNLOAD: "/excel/download/income",
    EMAIL_INCOME: "/email/income-excel",
    // Expense
    GET_ALL_EXPENSES: "/expense",
    ADD_EXPENSE: '/expense',
    DELETE_EXPENSE: (expenseId) => `/expense/${expenseId}`,
    EXPENSE_EXCEL_DOWNLOAD: "/excel/download/expense",
    EMAIL_EXPENSE: "/email/expense-excel",
    // Filter
    APPLY_FILTERS:"/filter",
    // Dashboard
    DASHBOARD_DATA: "/dashboard"
}