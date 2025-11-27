# 🔌 API Integration & Configuration Guide

## Overview

This website is designed to work with any backend that provides sensor data in JSON format. This guide will help you set up your API endpoint correctly.

---

## 📋 Expected API Response Format

Your API must return the following JSON structure:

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

### Field Descriptions

| Field | Type | Range | Unit | Description |
|-------|------|-------|------|-------------|
| soilMoisture | Number | 0-100 | % | Soil water content percentage |
| soilHumidity | Number | 0-100 | % | Soil humidity percentage |
| soilPH | Number | 0-14 | pH | Soil acidity/alkalinity level |
| soilTDS | Number | 0-2000 | ppm | Total Dissolved Solids (fertility) |
| temperature | Number | -50 to 50 | °C | Ambient temperature |
| humidity | Number | 0-100 | % | Ambient humidity percentage |
| timestamp | String | ISO/Local format | - | When data was collected |

---

## 🚀 How to Update the API Endpoint

### Step 1: Open `script.js`

Find line 11 (near the top):

```javascript
const API_ENDPOINT = "https://example.com/api/data";
```

### Step 2: Replace with Your URL

```javascript
// Local development
const API_ENDPOINT = "http://localhost:3000/api/data";

// Your live server
const API_ENDPOINT = "https://your-domain.com/api/data";

// Cloud service (e.g., Heroku)
const API_ENDPOINT = "https://your-app.herokuapp.com/api/data";
```

### Step 3: Save and Refresh

- Save the file
- Refresh webpage (F5 or Ctrl+R)
- Dashboard should now pull from your API

---

## 🛠️ Backend Setup Examples

### Option 1: Node.js + Express (Recommended)

```javascript
const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Simulated sensor data (replace with real sensor reading)
app.get('/api/data', (req, res) => {
  const sensorData = {
    soilMoisture: Math.floor(Math.random() * 100),
    soilHumidity: Math.floor(Math.random() * 100),
    soilPH: (Math.random() * 14).toFixed(1),
    soilTDS: Math.floor(Math.random() * 2000),
    temperature: (Math.random() * 50).toFixed(1),
    humidity: Math.floor(Math.random() * 100),
    timestamp: new Date().toLocaleString()
  };
  
  res.json(sensorData);
});

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
```

**Setup:**
```bash
npm install express cors
node app.js
# Then update: const API_ENDPOINT = "http://localhost:3000/api/data";
```

---

### Option 2: Python Flask

```python
from flask import Flask, jsonify
from flask_cors import CORS
import random
from datetime import datetime

app = Flask(__name__)
CORS(app)

@app.route('/api/data', methods=['GET'])
def get_sensor_data():
    sensor_data = {
        'soilMoisture': random.randint(0, 100),
        'soilHumidity': random.randint(0, 100),
        'soilPH': round(random.uniform(0, 14), 1),
        'soilTDS': random.randint(0, 2000),
        'temperature': round(random.uniform(-50, 50), 1),
        'humidity': random.randint(0, 100),
        'timestamp': datetime.now().strftime('%Y-%m-%d %H:%M:%S')
    }
    return jsonify(sensor_data)

if __name__ == '__main__':
    app.run(debug=True, port=5000)
```

**Setup:**
```bash
pip install flask flask-cors
python app.py
# Then update: const API_ENDPOINT = "http://localhost:5000/api/data";
```

---

### Option 3: PHP

```php
<?php
// api/data.php

header('Access-Control-Allow-Origin: *');
header('Content-Type: application/json');

// Replace these with actual sensor readings from database
$sensorData = array(
    'soilMoisture' => rand(0, 100),
    'soilHumidity' => rand(0, 100),
    'soilPH' => round(rand(0, 140) / 10, 1),
    'soilTDS' => rand(0, 2000),
    'temperature' => round(rand(-50, 50) + rand(0, 99) / 100, 1),
    'humidity' => rand(0, 100),
    'timestamp' => date('Y-m-d H:i:s')
);

echo json_encode($sensorData);
?>
```

**Setup:**
- Upload to your web server
- Update: `const API_ENDPOINT = "https://your-domain.com/api/data.php";`

---

### Option 4: Arduino/ESP32 Direct (Advanced)

If you want ESP32 to act as a server:

```cpp
#include <WiFi.h>
#include <WebServer.h>
#include <ArduinoJson.h>

const char* ssid = "YOUR_SSID";
const char* password = "YOUR_PASSWORD";

WebServer server(80);

float soilMoisture = 0;
float soilPH = 0;
float temperature = 0;
// ... other sensor variables

void handleGetData() {
  StaticJsonDocument<200> doc;
  
  doc["soilMoisture"] = soilMoisture;
  doc["soilHumidity"] = soilMoisture;
  doc["soilPH"] = soilPH;
  doc["soilTDS"] = 1200;
  doc["temperature"] = temperature;
  doc["humidity"] = 75;
  doc["timestamp"] = getTimestamp();
  
  String json;
  serializeJson(doc, json);
  
  server.sendHeader("Access-Control-Allow-Origin", "*");
  server.send(200, "application/json", json);
}

void setup() {
  WiFi.begin(ssid, password);
  
  while(WiFi.status() != WL_CONNECTED) {
    delay(500);
  }
  
  Serial.print("IP: ");
  Serial.println(WiFi.localIP());
  
  server.on("/api/data", handleGetData);
  server.begin();
}

void loop() {
  server.handleClient();
  
  // Read sensors here
  soilMoisture = analogRead(A0) / 10.23;
  soilPH = readPHSensor();
  temperature = readTemperatureSensor();
}
```

**Update API endpoint:**
```javascript
const API_ENDPOINT = "http://192.168.1.100/api/data"; // Your ESP32 IP
```

---

## 🔍 Testing Your API

### Method 1: Browser Console

```javascript
fetch('https://your-api.com/api/data')
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error('Error:', error));
```

### Method 2: CURL Command

```bash
curl https://your-api.com/api/data
```

### Method 3: Postman

1. Download Postman
2. Create new GET request
3. Paste your API URL
4. Click Send
5. Should see JSON response

---

## 🔐 Security Considerations

### 1. Enable CORS (Cross-Origin Resource Sharing)

Your API must allow requests from your website:

**Express.js:**
```javascript
const cors = require('cors');
app.use(cors({
  origin: 'https://your-domain.com'
}));
```

**Python Flask:**
```python
CORS(app, resources={r"/api/*": {"origins": ["https://your-domain.com"]}})
```

**PHP:**
```php
header('Access-Control-Allow-Origin: https://your-domain.com');
```

### 2. Use HTTPS

Always use `https://` for production, not `http://`

```javascript
// ❌ Not secure
const API_ENDPOINT = "http://example.com/api/data";

// ✅ Secure
const API_ENDPOINT = "https://example.com/api/data";
```

### 3. Add Authentication (Optional)

If needed, add API key validation:

```javascript
// In script.js
const API_KEY = "your-secret-key";

async function fetchSensorData() {
  const response = await fetch(API_ENDPOINT, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'X-API-Key': API_KEY
    }
  });
  
  return await response.json();
}
```

---

## 📊 Database Storage (Optional)

To keep historical data, store readings in a database:

### SQL Example (Node.js + MySQL)

```javascript
app.post('/api/data', (req, res) => {
  const { soilMoisture, soilPH, temperature, humidity } = req.body;
  
  const query = 'INSERT INTO sensor_readings (soil_moisture, soil_ph, temperature, humidity, timestamp) VALUES (?, ?, ?, ?, NOW())';
  
  db.query(query, [soilMoisture, soilPH, temperature, humidity], (err, result) => {
    if(err) {
      res.status(500).json({ error: err });
    } else {
      res.json({ success: true, id: result.insertId });
    }
  });
});

// Retrieve latest data
app.get('/api/data', (req, res) => {
  const query = 'SELECT * FROM sensor_readings ORDER BY timestamp DESC LIMIT 1';
  
  db.query(query, (err, results) => {
    if(err) {
      res.status(500).json({ error: err });
    } else {
      res.json(results[0]);
    }
  });
});
```

---

## 🚀 Deploying Your API

### Option 1: Heroku (Free)

```bash
# Create account at heroku.com
# Install Heroku CLI
heroku create your-app-name
git push heroku main
# Your API: https://your-app-name.herokuapp.com/api/data
```

### Option 2: AWS Lambda

```bash
# Use AWS SAM or Serverless Framework
# Deploy Node.js/Python function
# Get API Gateway URL
# Update API_ENDPOINT with that URL
```

### Option 3: DigitalOcean

```bash
# Create droplet (VPS)
# SSH into server
# Install Node.js or Python
# Upload and run your API code
# Use your domain/IP in API_ENDPOINT
```

### Option 4: Your Own Server

```bash
# Upload files to your hosting
# Make sure port is open
# Point domain to server IP
# Update API_ENDPOINT
```

---

## 🐛 Debugging API Issues

### Check Console (F12)

1. Open website
2. Press F12 → Console tab
3. You should see:
   - Successful fetches
   - Error messages
   - Logged data

### Common Errors

| Error | Cause | Solution |
|-------|-------|----------|
| `CORS error` | API doesn't allow requests | Enable CORS in API |
| `404 Not Found` | Wrong endpoint URL | Check API URL spelling |
| `500 Server Error` | API crashed or bug | Check API logs |
| `Network Error` | Server offline | Check if API is running |
| `Timeout` | API too slow | Check network speed |

### Debug in Console

```javascript
// Check if API endpoint is correct
console.log(API_ENDPOINT);

// Manually test fetch
fetch(API_ENDPOINT)
  .then(r => r.json())
  .then(d => console.log('Success:', d))
  .catch(e => console.log('Error:', e));

// Check last refresh time
console.log(document.getElementById('last-refresh').textContent);

// See all available functions
console.log('Available: manualRefresh(), exportData(), calculateAverages()');
```

---

## 📝 Step-by-Step Setup Guide

### For Local Testing:

1. **Create your backend** (Node.js, Python, or PHP)
2. **Make sure CORS is enabled**
3. **Test API manually** with curl/Postman
4. **Update API_ENDPOINT** in script.js
5. **Refresh website** and check console for errors
6. **Dashboard should populate** with your data

### For Production:

1. **Deploy API** to live server (Heroku, AWS, etc.)
2. **Enable HTTPS** (essential for production)
3. **Set up authentication** if needed
4. **Store data in database** for history
5. **Monitor API logs** for errors
6. **Update website** with live API URL
7. **Test thoroughly** before going live

---

## 📞 Support Resources

- **MDN Fetch API**: https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API
- **Express.js CORS**: https://expressjs.com/en/resources/middleware/cors.html
- **Flask CORS**: https://flask-cors.readthedocs.io/
- **PHP CORS**: https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS
- **REST Best Practices**: https://restfulapi.net/

---

**That's it!** Your website is ready to receive real sensor data from your agricultural robot. 🚀🌾
