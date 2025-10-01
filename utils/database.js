// utils/database.js

import * as SQLite from 'expo-sqlite';

// Function to get a database connection
const getDb = async () => {
    // This creates or opens the local database file named 'agri-web.db'
    const db = await SQLite.openDatabaseAsync('agri-web.db');
    return db;
};

// Function to initialize all database tables
export const initDb = async () => {
    const db = await getDb();
    await db.execAsync(
      `PRAGMA journal_mode = WAL;
       CREATE TABLE IF NOT EXISTS customer (
         id INTEGER PRIMARY KEY NOT NULL, 
         name TEXT NOT NULL, 
         email TEXT NOT NULL, 
         phone TEXT NOT NULL, 
         password TEXT NOT NULL, 
         role TEXT NOT NULL
       );
        CREATE TABLE IF NOT EXISTS product (
            id INTEGER PRIMARY KEY NOT NULL,
            product_name TEXT NOT NULL,
            description TEXT,
            unit_price REAL NOT NULL
        );
        CREATE TABLE IF NOT EXISTS purchase_details (
            product_details_id INTEGER NOT NULL,
            customer_id INTEGER NOT NULL,
            quantity INTEGER NOT NULL,
            FOREIGN KEY(product_details_id) REFERENCES product(id),
            FOREIGN KEY(customer_id) REFERENCES customer(id)
        );`
    );
    console.log('DB initialized successfully!');
};

// Function to insert a new customer into the database
export const insertCustomer = async (name, email, phone, password, role) => {
  const db = await getDb();
  await db.runAsync(
    'INSERT INTO customer (name, email, phone, password, role) VALUES (?, ?, ?, ?, ?);', 
    name, 
    email, 
    phone, 
    password, 
    role
  );
};

// Function to check for an existing email to prevent duplicates
export const checkEmailExists = async (email) => {
  const db = await getDb();
  const result = await db.getFirstAsync('SELECT * FROM customer WHERE email = ?', email);
  return result !== null;
};

// New function to retrieve all customers
export const getCustomers = async () => {
    const db = await getDb();
    try {
        const allCustomers = await db.getAllAsync('SELECT * FROM customer;');
        return allCustomers;
    } catch (error) {
        console.error("Error getting customers:", error);
        return [];
    }
};

// New function to check user credentials
export const checkCredentials = async (email, password) => {
    const db = await getDb();
    try {
        const user = await db.getFirstAsync(
            'SELECT * FROM customer WHERE email = ? AND password = ?', 
            [email, password]
        );
        return user; // Returns user object if found, otherwise null
    } catch (error) {
        console.error("Error checking credentials:", error);
        return null;
    }
};

// Corrected function to get the total number of products
export const getTotalProducts = async () => {
    const db = await getDb();
    try {
        // Use 'product' table name
        const result = await db.getFirstAsync('SELECT count(*) as count FROM product;');
        return result.count;
    } catch (error) {
        console.error("Error getting total products:", error);
        return 0;
    }
};

// Corrected function to get the total number of orders
export const getTotalOrders = async () => {
    const db = await getDb();
    try {
        // Use 'purchase_details' table name
        const result = await db.getFirstAsync('SELECT count(*) as count FROM purchase_details;');
        return result.count;
    } catch (error) {
        console.error("Error getting total orders:", error);
        return 0;
    }
};

export const removeCustomer = async (id) => {
    const db = await getDb();
    try {
        await db.runAsync('DELETE FROM customer WHERE id = ?;', id);
        console.log("Customer removed successfully.");
    } catch (error) {
        console.error("Error removing customer:", error);
        throw error;
    }
};

export const updateCustomerRole = async (id, newRole) => {
    const db = await getDb();
    try {
        await db.runAsync('UPDATE customer SET role = ? WHERE id = ?;', newRole, id);
        console.log("Customer role updated successfully.");
    } catch (error) {
        console.error("Error updating customer role:", error);
        throw error;
    }
};

export const updateCustomer = async (id, name, email, password, role) => {
    const db = await getDb();
    try {
        await db.runAsync(
            'UPDATE customer SET name = ?, email = ?, password = ?, role = ? WHERE id = ?;',
            name,
            email,
            password,
            role,
            id
        );
        console.log("Customer updated successfully.");
    } catch (error) {
        console.error("Error updating customer:", error);
        throw error;
    }
};

export const getCustomerRoleByEmail = async (email) => {
    const db = await getDb();
    try {
        const result = await db.getFirstAsync(
            'SELECT role FROM customer WHERE email = ?;',
            email
        );
        return result ? result.role : null;
    } catch (error) {
        console.error("Error getting customer role:", error);
        throw error;
    }
};