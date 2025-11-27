# 🌾 Smart Agricultural Monitoring Robot - Website

A complete, responsive website for displaying real-time sensor data from an Agricultural Monitoring Robot. Built with Bootstrap 5, featuring a modern design with smooth animations and a fully functional live dashboard.

## 📋 Features

### 1. **Hero Section**
- Eye-catching hero banner with project title
- Clean typography and professional gradient background
- Call-to-action button to jump to dashboard
- Fade-in animations on page load

### 2. **How It Works Section**
- Three-step explanation of the system
- Data Collection → Wireless Transmission → Live Dashboard
- Animated icons with hover effects
- Card-based layout with smooth transitions

### 3. **Robot Components Section**
- 6 detailed component cards:
  - Soil Moisture Sensor (Capacitive V2)
  - TDS Sensor (Soil Fertility V1.0)
  - pH Sensor (Soil Acidity)
  - Temperature & Humidity Sensor (DHT22)
  - Wi-Fi Module (ESP32/ESP8266)
  - Power & Motor System (LiPo Battery + Driver)
- Icon placeholders for each component
- Hover animations with scale and elevation effects

### 4. **Live Dashboard**
- 6 real-time sensor displays:
  - Soil Moisture (%)
  - Soil Humidity (%)
  - Soil pH Level
  - Soil Fertility/TDS (ppm)
  - Temperature (°C)
  - Ambient Humidity (%)
- Modern card design with gradient backgrounds
- Animated digital-style numbers
- Color-coded sensor icons
- Progress bars for visual representation
- Last update timestamps

### 5. **Auto-Updating Readings Table**
- Displays last 20 sensor readings
- Columns: Timestamp, Soil Moisture, Soil Humidity, pH, TDS, Temperature, Humidity
- Alternating row colors for better readability
- Hover animations with highlighting
- Auto-refreshes every 10 minutes

### 6. **Professional Design**
- ✅ Bootstrap 5 responsive grid
- ✅ Green/white farm-style color palette
- ✅ Smooth CSS animations (fade-in, slide-up, hover-transform)
- ✅ Mobile-responsive (phone, tablet, desktop)
- ✅ Custom scrollbar styling
- ✅ Professional footer with credits

## 🚀 Getting Started

### Prerequisites
- Web browser (Chrome, Firefox, Safari, Edge)
- No server required (unless you want to connect real API)
- Optional: XAMPP or any local web server

### Installation

1. **Create Project Directory**
   ```bash
   mkdir smart-agribot
   cd smart-agribot
   ```

2. **Download/Copy Files**
   Place these three files in your project directory:
   - `index.html` - Main website structure
   - `styles.css` - All styling and animations
   - `script.js` - JavaScript functionality

3. **Run in Browser**
   - Option A: Double-click `index.html`
   - Option B: Use XAMPP/Local Server
     ```bash
     # If using XAMPP
     # Place files in: C:\xampp\htdocs\agribot\
     # Then visit: http://localhost/agribot/
     ```

4. **Access the Website**
   - Open your browser and navigate to the file/server

## 🔧 Configuration

### Connect Your ESP32/ESP8266 Robot

1. **Update API Endpoint** (in `script.js`):
   ```javascript
   const API_ENDPOINT = "https://your-server.com/api/data";
   ```

2. **Expected API Response Format**:
   ```json
   {
     "soilMoisture": 65,
     "soilHumidity": 55,
     "soilPH": 6.8,
     "soilTDS": 1200,
     "temperature": 28.5,
     "humidity": 75,
     "timestamp": "2025-11-27 14:30:00"
   }
   ```

3. **ESP32/ESP8266 Sample Code**:
   ```cpp
   // Example Arduino/ESP32 code
   #include <WiFi.h>
   #include <HTTPClient.h>
   
   void sendData() {
     HTTPClient http;
     http.begin("https://your-server.com/api/data");
     
     String payload = "{\"soilMoisture\":" + String(sensorMoisture) + 
                      ",\"soilPH\":" + String(sensorPH) + "}";
     
     http.addHeader("Content-Type", "application/json");
     int httpCode = http.POST(payload);
     http.end();
   }
   ```

### Customize Refresh Interval

Edit in `script.js`:
```javascript
const REFRESH_INTERVAL = 600000; // 10 minutes (in milliseconds)
// Change to: 60000 for 1 minute, 300000 for 5 minutes, etc.
```

### Change Color Palette

Edit CSS variables in `styles.css`:
```css
:root {
    --primary-green: #27ae60;      /* Main green color */
    --light-green: #2ecc71;        /* Lighter green */
    --dark-green: #1e8449;         /* Darker green */
    --light-bg: #ecf0f1;           /* Light background */
    --dark-bg: #2c3e50;            /* Dark background */
    --white: #ffffff;              /* White */
    --text-dark: #2c3e50;          /* Dark text */
    --text-light: #7f8c8d;         /* Light text */
}
```

## 📊 JavaScript API Functions

Use these functions in browser console for debugging:

### Refresh Dashboard
```javascript
manualRefresh()
```

### Export Current Data
```javascript
exportData()
// Returns JSON with all current sensor readings
```

### Calculate Averages
```javascript
calculateAverages()
// Shows average values from all readings in table
```

### Get Min/Max Values
```javascript
getMinMaxValues()
// Shows minimum and maximum values for each sensor
```

### Get Sensor Status
```javascript
getSensorStatus('soilMoisture', 45)
// Returns: "Optimal"
getSensorStatus('soilPH', 7.2)
// Returns: "Neutral"
```

## 🎨 Animation Features

### CSS Animations Used
1. **fadeIn** - Page elements fade in on load
2. **slideUp** - Cards slide up from bottom
3. **pulse** - Pulsing glow effect on elements
4. **glow** - Glowing shadow animation
5. **rotateIcon** - Spinning icons
6. **numberCounter** - Digital number animation

### Hover Effects
- Component cards: Scale up and elevate on hover
- Dashboard cards: Lift up with glow effect
- Table rows: Highlight with color change
- Buttons: Color change and elevation

## 📱 Responsive Design

The website is fully responsive:

| Device | Breakpoint | Features |
|--------|-----------|----------|
| Desktop | 992px+ | Full layout, all animations |
| Tablet | 768px-992px | Adjusted card sizes |
| Mobile | <768px | Single column, optimized fonts |

## 🔌 API Integration Steps

1. **Set up your backend server** (Node.js, Python Flask, etc.)
   
2. **Create endpoint** that returns sensor data in JSON format

3. **Enable CORS** (if frontend is on different domain)
   ```javascript
   // Example Express.js
   app.use(cors());
   ```

4. **Update API_ENDPOINT** in script.js with your URL

5. **Test connection**:
   - Open browser console (F12)
   - Look for any errors
   - Check Network tab for API calls

## 🐛 Troubleshooting

### Dashboard shows "--" (dashes)
- **Cause**: API not responding
- **Solution**: Check API endpoint and CORS settings
- The dashboard will use sample data as fallback

### Auto-refresh not working
- **Cause**: Browser tab may be throttled
- **Solution**: Keep the browser tab active

### Animations not smooth
- **Cause**: Browser performance issues
- **Solution**: Disable hardware acceleration or clear cache

### Mobile layout broken
- **Cause**: Viewport meta tag missing
- **Solution**: Ensure `<meta name="viewport"...>` is in HTML head (it is!)

## 📝 File Structure

```
smart-agribot/
├── index.html         (Main HTML structure - 450+ lines)
├── styles.css         (All styling & animations - 800+ lines)
├── script.js          (JavaScript functionality - 350+ lines)
└── README.md          (This file)
```

## 🎯 What Each Component Does

### HTML (index.html)
- Defines page structure
- Bootstrap 5 grid system
- Font Awesome icons
- Semantic HTML5 elements

### CSS (styles.css)
- Responsive design
- Keyframe animations
- Color scheme and theming
- Media queries for mobile
- Hover effects and transitions

### JavaScript (script.js)
- Fetches data from API
- Updates dashboard values
- Manages auto-refresh
- Handles table updates
- Provides utility functions

## 🌐 Hosting Options

1. **Local Development**
   - Just open index.html in browser
   - Or use XAMPP/Local Server

2. **Netlify (Free)**
   - Drag & drop files
   - Automatic HTTPS

3. **Vercel (Free)**
   - GitHub integration
   - Auto deployment

4. **Your Own Server**
   - Upload to web hosting
   - Point domain to files

## 🔒 Security Notes

1. **API Keys**: Don't hardcode sensitive keys in script.js
   - Use environment variables instead

2. **CORS**: Enable CORS on your API server
   - Required for cross-origin requests

3. **HTTPS**: Use HTTPS for all API endpoints
   - Especially important for production

4. **Validation**: Always validate API data on backend
   - Never trust client-side validation alone

## 📈 Extending the Website

### Add More Sensors
1. Update HTML to add new dashboard card
2. Add CSS styling for the new sensor
3. Add JavaScript function to update it

### Add Charts/Graphs
```html
<!-- Add Chart.js library -->
<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
```

### Add Historical Data
- Store readings in database
- Create API endpoint for historical data
- Add charting library to visualize trends

### Add Alerts/Notifications
```javascript
function checkSensorThresholds(data) {
    if (data.soilMoisture < 30) {
        showAlert('⚠️ Soil is too dry!', 'warning');
    }
}
```

## 📞 Support

For issues or questions:
1. Check browser console (F12) for errors
2. Verify API endpoint is correct
3. Test API separately (Postman, curl)
4. Ensure CORS is enabled
5. Check network tab for failed requests

## 📄 License

This project is provided as-is for educational and agricultural monitoring purposes.

## 🎓 Learning Resources

- **Bootstrap 5**: https://getbootstrap.com/docs/5.0/
- **CSS Animations**: https://developer.mozilla.org/en-US/docs/Web/CSS/animation
- **Fetch API**: https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API
- **Responsive Design**: https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Responsive_Design

---

**Version**: 1.0  
**Created**: November 27, 2025  
**Last Updated**: November 27, 2025

Enjoy monitoring your agricultural robot! 🚜🤖
