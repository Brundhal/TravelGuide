# Travel Guide Management System

A comprehensive web-based travel guide management system built with Flask, MySQL, and modern frontend technologies.

## Project Overview

This system allows users to explore tourist destinations, view available tours, and make bookings through an intuitive web interface. It maintains structured information about customers, agents, destinations, tours, bookings, and payments in a relational database.

## Features

- **Destination Management**: Browse and explore various tourist destinations
- **Tour Packages**: View detailed tour information with pricing and duration
- **Booking System**: Easy-to-use booking interface for customers
- **Customer Management**: Customer registration and profile management
- **Agent Management**: Travel agent assignment and booking handling
- **Payment Processing**: Integrated payment system

## Technology Stack

### Frontend
- HTML5, CSS3, JavaScript
- Bootstrap 5.3.0 for responsive design
- Font Awesome for icons
- Modern CSS animations and transitions

### Backend
- Python Flask Framework
- Flask-SQLAlchemy for database operations
- PyMySQL for MySQL connectivity

### Database
- MySQL for data storage
- Well-structured relational database design

### Development Tools
- Visual Studio Code
- MySQL Workbench
- Git for version control

## Database Schema

### Entities
- **Customer**: Customer information and contact details
- **Agent**: Travel agent information
- **Destination**: Tourist destinations with country and city
- **Tour**: Tour packages with descriptions, pricing, and duration
- **Booking**: Customer bookings with dates and status
- **Payment**: Payment information linked to bookings

### Relationships
- Customer makes multiple Bookings (1:N)
- Agent handles multiple Bookings (1:N)
- Booking belongs to one Tour (N:1)
- Tour includes multiple Destinations (M:N)
- Booking has one Payment (1:1)

## Project Structure

```
Travel Guide/
├── frontend/
│   ├── frontend.html      # Main HTML file
│   ├── styles.css         # Custom CSS styles
│   └── script.js          # Frontend JavaScript
├── backend/
│   ├── app.py            # Flask application
│   ├── models.py         # Database models
│   └── requirements.txt  # Python dependencies
├── database/
│   └── schema.sql        # Database schema and sample data
└── README.md            # Project documentation
```

## Setup Instructions

### Prerequisites
- Python 3.8 or higher
- MySQL Server
- Git

### 1. Database Setup
1. Install MySQL Server
2. Open MySQL Workbench or command line
3. Run the SQL script in `database/schema.sql`:
   ```sql
   source database/schema.sql
   ```

### 2. Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create a virtual environment:
   ```bash
   python -m venv venv
   ```

3. Activate the virtual environment:
   - Windows: `venv\Scripts\activate`
   - macOS/Linux: `source venv/bin/activate`

4. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

5. Update database connection in `app.py`:
   ```python
   app.config['SQLALCHEMY_DATABASE_URI'] = 'mysql://username:password@localhost/travel_guide_db'
   ```

6. Run the Flask application:
   ```bash
   python app.py
   ```

### 3. Frontend Setup
1. Open `frontend/frontend.html` in a web browser
2. The frontend will connect to the backend API (update API_BASE_URL in script.js if needed)

## Usage

### For Customers
1. Browse destinations and tours on the homepage
2. Select a tour and fill out the booking form
3. Submit booking request
4. Receive confirmation

### For Travel Agents
1. Access agent dashboard (to be implemented)
2. View and manage customer bookings
3. Update booking status
4. Handle customer inquiries

## API Endpoints (To be implemented)

- `GET /api/destinations` - Get all destinations
- `GET /api/tours` - Get all tours
- `POST /api/bookings` - Create new booking
- `GET /api/customers` - Get customer information
- `PUT /api/bookings/<id>` - Update booking status

## Development Roadmap

### Phase 1: Foundation ✅
- [x] Project structure setup
- [x] Database schema design
- [x] Basic Flask application
- [x] Frontend UI with Bootstrap

### Phase 2: Core Features (In Progress)
- [ ] Customer registration and authentication
- [ ] Destination search and filtering
- [ ] Tour booking system
- [ ] Payment integration

### Phase 3: Advanced Features
- [ ] Agent management dashboard
- [ ] Booking management system
- [ ] Email notifications
- [ ] Admin panel

### Phase 4: Enhancement
- [ ] Mobile responsiveness optimization
- [ ] Performance improvements
- [ ] Security enhancements
- [ ] Testing and documentation

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is for educational purposes. Please ensure you have proper licensing for any commercial use.

## Support

For questions or issues, please create an issue in the repository or contact the development team.

---

**Note**: This is a learning project demonstrating database design, web development, and system integration concepts.
