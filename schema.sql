-- Travel Guide Management System Database Schema
CREATE DATABASE IF NOT EXISTS travel_guide_db;
USE travel_guide_db;

-- Customer Table
CREATE TABLE Customer (
    CustID INT AUTO_INCREMENT PRIMARY KEY,
    CName VARCHAR(100) NOT NULL,
    Address VARCHAR(200) NOT NULL,
    CPhNo VARCHAR(15) NOT NULL,
    CeMail VARCHAR(100) UNIQUE NOT NULL,
    DOB DATE NOT NULL,
    Gender VARCHAR(10) NOT NULL
);

-- Agent Table
CREATE TABLE Agent (
    AgID INT AUTO_INCREMENT PRIMARY KEY,
    AName VARCHAR(100) NOT NULL,
    AphNo VARCHAR(15) NOT NULL,
    AeMail VARCHAR(100) UNIQUE NOT NULL
);

-- Destination Table
CREATE TABLE Destination (
    DestID INT AUTO_INCREMENT PRIMARY KEY,
    DCountry VARCHAR(50) NOT NULL,
    DCity VARCHAR(50) NOT NULL
);

-- Tour Table
CREATE TABLE Tour (
    TourID INT AUTO_INCREMENT PRIMARY KEY,
    Description TEXT NOT NULL,
    Tname VARCHAR(100) NOT NULL,
    Price DECIMAL(10,2) NOT NULL,
    Duration INT NOT NULL
);

-- Tour-Destination Association Table (Many-to-Many)
CREATE TABLE Tour_Destination (
    TourID INT,
    DestID INT,
    PRIMARY KEY (TourID, DestID),
    FOREIGN KEY (TourID) REFERENCES Tour(TourID) ON DELETE CASCADE,
    FOREIGN KEY (DestID) REFERENCES Destination(DestID) ON DELETE CASCADE
);

-- Booking Table
CREATE TABLE Booking (
    BID INT AUTO_INCREMENT PRIMARY KEY,
    BDate DATE NOT NULL DEFAULT (CURRENT_DATE),
    DepartureDate DATE NOT NULL,
    ReturnDate DATE NOT NULL,
    Status VARCHAR(20) NOT NULL DEFAULT 'Pending',
    CustID INT NOT NULL,
    AgID INT NOT NULL,
    TourID INT NOT NULL,
    FOREIGN KEY (CustID) REFERENCES Customer(CustID) ON DELETE CASCADE,
    FOREIGN KEY (AgID) REFERENCES Agent(AgID) ON DELETE CASCADE,
    FOREIGN KEY (TourID) REFERENCES Tour(TourID) ON DELETE CASCADE
);

-- Payment Table (Identifying relationship with Booking)
CREATE TABLE Payment (
    PayID INT AUTO_INCREMENT PRIMARY KEY,
    Mode VARCHAR(20) NOT NULL,
    TotAmt DECIMAL(10,2) NOT NULL,
    BID INT NOT NULL,
    FOREIGN KEY (BID) REFERENCES Booking(BID) ON DELETE CASCADE
);

-- Sample Data Insertion
INSERT INTO Customer (CName, Address, CPhNo, CeMail, DOB, Gender) VALUES
('John Doe', '123 Main St, New York', '1234567890', 'john@email.com', '1990-05-15', 'Male'),
('Jane Smith', '456 Oak Ave, Los Angeles', '0987654321', 'jane@email.com', '1988-12-20', 'Female');

INSERT INTO Agent (AName, AphNo, AeMail) VALUES
('Mike Johnson', '5551234567', 'mike@travelagency.com'),
('Sarah Wilson', '5559876543', 'sarah@travelagency.com');

INSERT INTO Destination (DCountry, DCity) VALUES
('France', 'Paris'),
('Japan', 'Tokyo'),
('Italy', 'Rome'),
('Spain', 'Barcelona'),
('Thailand', 'Bangkok');

INSERT INTO Tour (Description, Tname, Price, Duration) VALUES
('Explore the romantic city of Paris with guided tours of Eiffel Tower, Louvre Museum, and Seine River cruise.', 'Paris Romance Tour', 2500.00, 7),
('Discover the vibrant culture of Tokyo with visits to temples, gardens, and modern districts.', 'Tokyo Cultural Experience', 3200.00, 10),
('Experience the ancient history and delicious cuisine of Rome.', 'Rome Historical Journey', 1800.00, 5);

-- Link tours with destinations
INSERT INTO Tour_Destination (TourID, DestID) VALUES
(1, 1), -- Paris Tour -> Paris
(2, 2), -- Tokyo Tour -> Tokyo
(3, 3); -- Rome Tour -> Rome
