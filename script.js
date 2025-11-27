// ===== Configuration =====
const API_ENDPOINT = "https://example.com/api/data"; // Replace with your actual API endpoint
const REFRESH_INTERVAL = 600000; // 10 minutes in milliseconds

// ===== Sample Data Generator (for demonstration) =====
function generateSampleData() {
    return {
        soilMoisture: Math.floor(Math.random() * 100),
        soilHumidity: Math.floor(Math.random() * 100),
        soilPH: (Math.random() * 14).toFixed(1),
        soilTDS: Math.floor(Math.random() * 2000),
        temperature: (Math.random() * 50).toFixed(1),
        humidity: Math.floor(Math.random() * 100),
        timestamp: new Date().toLocaleString()
    };
}

// ===== Fetch Data from API =====
async function fetchSensorData() {
    try {
        // Placeholder API call - replace with your actual API
        const response = await fetch(API_ENDPOINT, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (response.ok) {
            const data = await response.json();
            return data;
        } else {
            console.warn('API returned status:', response.status);
            // Use sample data as fallback
            return generateSampleData();
        }
    } catch (error) {
        console.warn('API fetch failed, using sample data:', error);
        // Fallback to sample data if API is not available
        return generateSampleData();
    }
}

// ===== Update Dashboard Values =====
async function updateDashboard() {
    const data = await fetchSensorData();
    
    // Update Soil Moisture
    updateSensorValue('moisture-value', data.soilMoisture, '%');
    updateProgressBar('moisture-bar', data.soilMoisture, 100);
    updateTimestamp('moisture-time', data.timestamp);

    // Update Soil Humidity
    updateSensorValue('humidity-value', data.soilHumidity, '%');
    updateProgressBar('humidity-bar', data.soilHumidity, 100);
    updateTimestamp('humidity-time', data.timestamp);

    // Update Soil pH
    updateSensorValue('ph-value', data.soilPH, '');
    updateTimestamp('ph-time', data.timestamp);

    // Update Soil TDS
    updateSensorValue('tds-value', data.soilTDS, 'ppm');
    updateProgressBar('tds-bar', data.soilTDS, 2000);
    updateTimestamp('tds-time', data.timestamp);

    // Update Temperature
    updateSensorValue('temp-value', data.temperature, '°C');
    updateProgressBar('temp-bar', data.temperature, 50);
    updateTimestamp('temp-time', data.timestamp);

    // Update Weather Humidity
    updateSensorValue('weather-value', data.humidity, '%');
    updateProgressBar('weather-bar', data.humidity, 100);
    updateTimestamp('weather-time', data.timestamp);

    // Update table with new reading
    addReadingToTable(data);

    // Update last refresh time
    updateLastRefresh();

    // Spin the refresh icon
    spinRefreshIcon();
}

// ===== Helper Function: Update Sensor Value =====
function updateSensorValue(elementId, value, unit) {
    const element = document.getElementById(elementId);
    if (element) {
        element.textContent = value;
        // Add animation
        element.style.animation = 'none';
        setTimeout(() => {
            element.style.animation = 'numberCounter 0.6s ease-out';
        }, 10);
    }
}

// ===== Helper Function: Update Progress Bar =====
function updateProgressBar(elementId, current, max) {
    const element = document.getElementById(elementId);
    if (element) {
        const percentage = (current / max) * 100;
        element.style.width = percentage + '%';
    }
}

// ===== Helper Function: Update Timestamp =====
function updateTimestamp(elementId, timestamp) {
    const element = document.getElementById(elementId);
    if (element) {
        const date = new Date(timestamp);
        element.textContent = date.toLocaleTimeString();
    }
}

// ===== Helper Function: Spin Refresh Icon =====
function spinRefreshIcon() {
    const icon = document.getElementById('refresh-icon');
    if (icon) {
        icon.classList.add('spinning');
        setTimeout(() => {
            icon.classList.remove('spinning');
        }, 600);
    }
}

// ===== Helper Function: Update Last Refresh Time =====
function updateLastRefresh() {
    const element = document.getElementById('last-refresh');
    if (element) {
        const now = new Date();
        element.textContent = now.toLocaleString();
    }
}

// ===== Add Reading to Table =====
function addReadingToTable(data) {
    const tbody = document.getElementById('readings-tbody');
    if (!tbody) return;

    // Remove loading row if exists
    const loadingRow = tbody.querySelector('.loading-row');
    if (loadingRow) {
        loadingRow.remove();
    }

    // Create new row
    const row = document.createElement('tr');
    row.innerHTML = `
        <td>${data.timestamp}</td>
        <td>${data.soilMoisture}</td>
        <td>${data.soilHumidity}</td>
        <td>${data.soilPH}</td>
        <td>${data.soilTDS}</td>
        <td>${data.temperature}</td>
        <td>${data.humidity}</td>
    `;

    // Add to top of table
    tbody.insertBefore(row, tbody.firstChild);

    // Keep only last 20 readings
    const rows = tbody.querySelectorAll('tr');
    if (rows.length > 20) {
        rows[rows.length - 1].remove();
    }

    // Animate new row
    row.style.animation = 'slideUp 0.5s ease-out';
}

// ===== Initialize Dashboard on Load =====
document.addEventListener('DOMContentLoaded', function() {
    // Initial data load
    updateDashboard();

    // Auto-refresh every 10 minutes
    setInterval(() => {
        updateDashboard();
    }, REFRESH_INTERVAL);

    // Scroll to Dashboard Button
    const scrollBtn = document.querySelector('.scroll-to-dashboard');
    if (scrollBtn) {
        scrollBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const dashboard = document.getElementById('dashboard');
            if (dashboard) {
                dashboard.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // Smooth scroll for navbar links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && document.querySelector(href)) {
                e.preventDefault();
                document.querySelector(href).scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements with animation classes
    document.querySelectorAll('[class*="animation"]').forEach(el => {
        observer.observe(el);
    });

    // Real-time counter animation for numbers
    const counters = document.querySelectorAll('.digital-number');
    counters.forEach(counter => {
        counter.addEventListener('animationend', function() {
            // Animation completed
        });
    });

    // Add hover effects to dashboard cards
    const dashboardCards = document.querySelectorAll('.dashboard-card');
    dashboardCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s ease';
        });
    });

    // Add hover effects to component cards
    const componentCards = document.querySelectorAll('.component-card');
    componentCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) scale(1.05)';
        });
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    console.log('Dashboard initialized successfully');
    console.log('API Endpoint:', API_ENDPOINT);
    console.log('Auto-refresh interval: 10 minutes');
});

// ===== Advanced Features =====

// Function to manually refresh data
function manualRefresh() {
    console.log('Manual refresh triggered');
    updateDashboard();
}

// Function to export current data as JSON
function exportData() {
    const data = {
        timestamp: new Date().toISOString(),
        dashboard: {
            soilMoisture: document.getElementById('moisture-value').textContent,
            soilHumidity: document.getElementById('humidity-value').textContent,
            soilPH: document.getElementById('ph-value').textContent,
            soilTDS: document.getElementById('tds-value').textContent,
            temperature: document.getElementById('temp-value').textContent,
            humidity: document.getElementById('weather-value').textContent
        }
    };
    console.log('Exported Data:', data);
    return data;
}

// Function to format large numbers with thousands separator
function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

// Function to get sensor status based on readings
function getSensorStatus(sensorType, value) {
    switch(sensorType) {
        case 'soilMoisture':
            if (value < 30) return 'Dry - Water Needed';
            if (value > 70) return 'Wet - Good Condition';
            return 'Optimal';
        
        case 'soilPH':
            if (value < 6.5) return 'Acidic';
            if (value > 7.5) return 'Alkaline';
            return 'Neutral';
        
        case 'temperature':
            if (value < 15) return 'Cold';
            if (value > 35) return 'Hot';
            return 'Suitable';
        
        default:
            return 'Normal';
    }
}

// Function to handle API errors gracefully
function handleAPIError(error) {
    console.error('API Error:', error);
    // Display notification to user
    showNotification('Unable to fetch latest data. Using cached values.', 'warning');
}

// Simple notification function
function showNotification(message, type = 'info') {
    console.log(`[${type.toUpperCase()}] ${message}`);
    // You can enhance this to show actual toast notifications
    // For now, it just logs to console
}

// ===== Advanced Sensor Analytics =====

// Calculate average values
function calculateAverages() {
    const rows = document.querySelectorAll('#readings-tbody tr');
    const readings = [];

    rows.forEach(row => {
        const cells = row.querySelectorAll('td');
        if (cells.length >= 7) {
            readings.push({
                moisture: parseFloat(cells[1].textContent),
                humidity: parseFloat(cells[2].textContent),
                pH: parseFloat(cells[3].textContent),
                TDS: parseFloat(cells[4].textContent),
                temperature: parseFloat(cells[5].textContent),
                weatherHumidity: parseFloat(cells[6].textContent)
            });
        }
    });

    if (readings.length === 0) return null;

    const averages = {
        moisture: (readings.reduce((sum, r) => sum + r.moisture, 0) / readings.length).toFixed(1),
        humidity: (readings.reduce((sum, r) => sum + r.humidity, 0) / readings.length).toFixed(1),
        pH: (readings.reduce((sum, r) => sum + r.pH, 0) / readings.length).toFixed(1),
        TDS: Math.round(readings.reduce((sum, r) => sum + r.TDS, 0) / readings.length),
        temperature: (readings.reduce((sum, r) => sum + r.temperature, 0) / readings.length).toFixed(1),
        weatherHumidity: (readings.reduce((sum, r) => sum + r.weatherHumidity, 0) / readings.length).toFixed(1)
    };

    console.log('Average Values:', averages);
    return averages;
}

// Get min and max values
function getMinMaxValues() {
    const rows = document.querySelectorAll('#readings-tbody tr');
    const readings = [];

    rows.forEach(row => {
        const cells = row.querySelectorAll('td');
        if (cells.length >= 7) {
            readings.push({
                moisture: parseFloat(cells[1].textContent),
                humidity: parseFloat(cells[2].textContent),
                pH: parseFloat(cells[3].textContent),
                TDS: parseFloat(cells[4].textContent),
                temperature: parseFloat(cells[5].textContent),
                weatherHumidity: parseFloat(cells[6].textContent)
            });
        }
    });

    if (readings.length === 0) return null;

    return {
        moisture: {
            min: Math.min(...readings.map(r => r.moisture)),
            max: Math.max(...readings.map(r => r.moisture))
        },
        humidity: {
            min: Math.min(...readings.map(r => r.humidity)),
            max: Math.max(...readings.map(r => r.humidity))
        },
        pH: {
            min: Math.min(...readings.map(r => r.pH)),
            max: Math.max(...readings.map(r => r.pH))
        },
        TDS: {
            min: Math.min(...readings.map(r => r.TDS)),
            max: Math.max(...readings.map(r => r.TDS))
        },
        temperature: {
            min: Math.min(...readings.map(r => r.temperature)),
            max: Math.max(...readings.map(r => r.temperature))
        },
        weatherHumidity: {
            min: Math.min(...readings.map(r => r.weatherHumidity)),
            max: Math.max(...readings.map(r => r.weatherHumidity))
        }
    };
}

// ===== Console Helper Functions =====
console.log('%c🌾 Agricultural Monitoring Robot Dashboard Loaded', 'color: #27ae60; font-size: 14px; font-weight: bold;');
console.log('%cAvailable Functions:', 'color: #3498db; font-weight: bold;');
console.log('- manualRefresh() : Manually update all sensor data');
console.log('- exportData() : Export current dashboard data as JSON');
console.log('- calculateAverages() : Calculate average values from readings');
console.log('- getMinMaxValues() : Get min/max values for all sensors');
console.log('- getSensorStatus(type, value) : Get status description for a sensor');
