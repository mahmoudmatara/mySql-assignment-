    -- 1- Create and select the database
    CREATE DATABASE IF NOT EXISTS leetcode_db;
    USE leetcode_db;

    -- 2- Create the Visits table
    CREATE TABLE IF NOT EXISTS Visits (
        visit_id INT PRIMARY KEY,
        customer_id INT
    );

    -- 3- Create the Transactions table
    CREATE TABLE IF NOT EXISTS Transactions (
        transaction_id INT PRIMARY KEY,
        visit_id INT,
        amount INT
    );

    -- 4- Clear any existing data from tables
    TRUNCATE TABLE Transactions;
    TRUNCATE TABLE Visits;

    -- 5- Insert sample data into Visits and Transactions
    INSERT INTO Visits (visit_id, customer_id) VALUES
    (1, 23),
    (2, 9),
    (4, 30),
    (5, 54),
    (6, 96),
    (7, 54),
    (8, 54);

    INSERT INTO Transactions (transaction_id, visit_id, amount) VALUES
    (2, 5, 310),
    (3, 5, 300),
    (9, 5, 200),
    (12, 1, 910),
    (13, 2, 970);

    --6- Solution: Get customers with visits but no transactions and count those visits
    SELECT 
        v.customer_id, 
        COUNT(v.visit_id) AS count_no_trans
    FROM Visits v
    LEFT JOIN Transactions t 
        ON v.visit_id = t.visit_id
    WHERE t.visit_id IS NULL
    GROUP BY v.customer_id;