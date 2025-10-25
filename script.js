// Travel Guide Management System - Frontend JavaScript

// API Base URL (update this when backend is running)
const API_BASE_URL = 'http://localhost:5000';

// Global variables
let destinations = [];
let tours = [];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    console.log('Travel Guide Management System initialized');
    
    // Load initial data
    loadDestinations();
    loadTours();
    
    // Set up event listeners
    setupEventListeners();
    
    // Set minimum date for departure date input
    const departureDateInput = document.getElementById('departure-date');
    if (departureDateInput) {
        departureDateInput.min = new Date().toISOString().split('T')[0];
    }
});

// Set up event listeners
function setupEventListeners() {
    // Booking form submission
    const bookingForm = document.getElementById('booking-form');
    if (bookingForm) {
        bookingForm.addEventListener('submit', handleBookingSubmission);
    }
    
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// Load destinations from API
async function loadDestinations() {
    try {
        // For now, using mock data. Replace with actual API call later
        const mockDestinations = [
            { DestID: 1, DCountry: 'France', DCity: 'Paris', image: 'https://images.unsplash.com/photo-1502602898536-47ad22581b52?w=400' },
            { DestID: 2, DCountry: 'Japan', DCity: 'Tokyo', image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400' },
            { DestID: 3, DCountry: 'Italy', DCity: 'Rome', image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=400' },
            { DestID: 4, DCountry: 'Spain', DCity: 'Barcelona', image: 'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=400' },
            { DestID: 5, DCountry: 'Thailand', DCity: 'Bangkok', image: 'https://images.unsplash.com/photo-1528181304800-259b08848526?w=400' }
        ];
        
        destinations = mockDestinations;
        renderDestinations();
    } catch (error) {
        console.error('Error loading destinations:', error);
        showAlert('Error loading destinations. Please try again.', 'danger');
    }
}

// Load tours from API
async function loadTours() {
    try {
        // For now, using mock data. Replace with actual API call later
        const mockTours = [
            { TourID: 1, Tname: 'Paris Romance Tour', Description: 'Explore the romantic city of Paris with guided tours of Eiffel Tower, Louvre Museum, and Seine River cruise.', Price: 2500.00, Duration: 7 },
            { TourID: 2, Tname: 'Tokyo Cultural Experience', Description: 'Discover the vibrant culture of Tokyo with visits to temples, gardens, and modern districts.', Price: 3200.00, Duration: 10 },
            { TourID: 3, Tname: 'Rome Historical Journey', Description: 'Experience the ancient history and delicious cuisine of Rome.', Price: 1800.00, Duration: 5 }
        ];
        
        tours = mockTours;
        renderTours();
        populateTourSelect();
    } catch (error) {
        console.error('Error loading tours:', error);
        showAlert('Error loading tours. Please try again.', 'danger');
    }
}

// Render destinations
function renderDestinations() {
    const container = document.getElementById('destinations-container');
    if (!container) return;
    
    container.innerHTML = destinations.map(dest => `
        <div class="col-lg-4 col-md-6 mb-4">
            <div class="card destination-card h-100">
                <img src="${dest.image}" class="card-img-top" alt="${dest.DCity}">
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title">${dest.DCity}</h5>
                    <p class="card-text text-muted">${dest.DCountry}</p>
                    <div class="mt-auto">
                        <button class="btn btn-outline-primary btn-sm" onclick="viewDestination(${dest.DestID})">
                            <i class="fas fa-eye"></i> View Details
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// Render tours
function renderTours() {
    const container = document.getElementById('tours-container');
    if (!container) return;
    
    container.innerHTML = tours.map(tour => `
        <div class="col-lg-4 col-md-6 mb-4">
            <div class="card tour-card h-100">
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title">${tour.Tname}</h5>
                    <p class="card-text">${tour.Description}</p>
                    <div class="mt-auto">
                        <div class="d-flex justify-content-between align-items-center mb-3">
                            <span class="price-badge">$${tour.Price.toLocaleString()}</span>
                            <small class="text-muted">${tour.Duration} days</small>
                        </div>
                        <button class="btn btn-primary w-100" onclick="selectTour(${tour.TourID})">
                            <i class="fas fa-bookmark"></i> Book This Tour
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// Populate tour select dropdown
function populateTourSelect() {
    const select = document.getElementById('tour-select');
    if (!select) return;
    
    select.innerHTML = '<option value="">Choose a tour...</option>' +
        tours.map(tour => `
            <option value="${tour.TourID}">${tour.Tname} - $${tour.Price.toLocaleString()}</option>
        `).join('');
}

// Handle booking form submission
function handleBookingSubmission(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const bookingData = {
        customerName: document.getElementById('customer-name').value,
        customerEmail: document.getElementById('customer-email').value,
        tourId: document.getElementById('tour-select').value,
        departureDate: document.getElementById('departure-date').value
    };
    
    // Validate form
    if (!bookingData.customerName || !bookingData.customerEmail || !bookingData.tourId || !bookingData.departureDate) {
        showAlert('Please fill in all required fields.', 'danger');
        return;
    }
    
    // Show loading state
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span class="loading"></span> Processing...';
    submitBtn.disabled = true;
    
    // Simulate API call (replace with actual API call)
    setTimeout(() => {
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Show success message
        showAlert('Booking submitted successfully! We will contact you soon.', 'success');
        
        // Reset form
        e.target.reset();
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 2000);
}

// View destination details
function viewDestination(destId) {
    const destination = destinations.find(d => d.DestID === destId);
    if (destination) {
        alert(`Destination: ${destination.DCity}, ${destination.DCountry}\n\nThis feature will show detailed information about the destination.`);
    }
}

// Select tour for booking
function selectTour(tourId) {
    const tour = tours.find(t => t.TourID === tourId);
    if (tour) {
        // Scroll to booking section
        document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
        
        // Pre-select the tour
        const tourSelect = document.getElementById('tour-select');
        if (tourSelect) {
            tourSelect.value = tourId;
        }
        
        showAlert(`Selected: ${tour.Tname}`, 'info');
    }
}

// Show alert message
function showAlert(message, type = 'info') {
    // Remove existing alerts
    const existingAlerts = document.querySelectorAll('.alert');
    existingAlerts.forEach(alert => alert.remove());
    
    // Create new alert
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
    alertDiv.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px;';
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(alertDiv);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (alertDiv.parentNode) {
            alertDiv.remove();
        }
    }, 5000);
}

// Utility function to format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
}

// Utility function to format date
function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}
