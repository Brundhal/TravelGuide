from flask_sqlalchemy import SQLAlchemy
from datetime import datetime

db = SQLAlchemy()

# Customer Model
class Customer(db.Model):
    CustID = db.Column(db.Integer, primary_key=True)
    CName = db.Column(db.String(100), nullable=False)
    Address = db.Column(db.String(200), nullable=False)
    CPhNo = db.Column(db.String(15), nullable=False)
    CeMail = db.Column(db.String(100), unique=True, nullable=False)
    DOB = db.Column(db.Date, nullable=False)
    Gender = db.Column(db.String(10), nullable=False)
    
    # Relationship
    bookings = db.relationship('Booking', backref='customer', lazy=True)

# Agent Model
class Agent(db.Model):
    AgID = db.Column(db.Integer, primary_key=True)
    AName = db.Column(db.String(100), nullable=False)
    AphNo = db.Column(db.String(15), nullable=False)
    AeMail = db.Column(db.String(100), unique=True, nullable=False)
    
    # Relationship
    bookings = db.relationship('Booking', backref='agent', lazy=True)

# Destination Model
class Destination(db.Model):
    DestID = db.Column(db.Integer, primary_key=True)
    DCountry = db.Column(db.String(50), nullable=False)
    DCity = db.Column(db.String(50), nullable=False)
    
    # Many-to-Many relationship with Tour
    tours = db.relationship('Tour', secondary='tour_destination', backref='destinations')

# Tour Model
class Tour(db.Model):
    TourID = db.Column(db.Integer, primary_key=True)
    Description = db.Column(db.Text, nullable=False)
    Tname = db.Column(db.String(100), nullable=False)
    Price = db.Column(db.Float, nullable=False)
    Duration = db.Column(db.Integer, nullable=False)  # Duration in days
    
    # Relationship
    bookings = db.relationship('Booking', backref='tour', lazy=True)

# Booking Model
class Booking(db.Model):
    BID = db.Column(db.Integer, primary_key=True)
    BDate = db.Column(db.Date, nullable=False, default=datetime.utcnow)
    DepartureDate = db.Column(db.Date, nullable=False)
    ReturnDate = db.Column(db.Date, nullable=False)
    Status = db.Column(db.String(20), nullable=False, default='Pending')
    
    # Foreign Keys
    CustID = db.Column(db.Integer, db.ForeignKey('customer.CustID'), nullable=False)
    AgID = db.Column(db.Integer, db.ForeignKey('agent.AgID'), nullable=False)
    TourID = db.Column(db.Integer, db.ForeignKey('tour.TourID'), nullable=False)
    
    # Relationship
    payment = db.relationship('Payment', backref='booking', uselist=False)

# Payment Model
class Payment(db.Model):
    PayID = db.Column(db.Integer, primary_key=True)
    Mode = db.Column(db.String(20), nullable=False)  # Cash, Card, UPI, etc.
    TotAmt = db.Column(db.Float, nullable=False)
    
    # Foreign Key (Identifying relationship)
    BID = db.Column(db.Integer, db.ForeignKey('booking.BID'), nullable=False)

# Association table for Tour-Destination many-to-many relationship
tour_destination = db.Table('tour_destination',
    db.Column('TourID', db.Integer, db.ForeignKey('tour.TourID'), primary_key=True),
    db.Column('DestID', db.Integer, db.ForeignKey('destination.DestID'), primary_key=True)
)
