# ❄️ WinterPulse AI
### Smart Winter Weather Risk Assessment Platform

WinterPulse AI is a weather-based winter risk assessment platform that helps users understand potential environmental risks associated with winter weather conditions.

It analyzes weather parameters such as temperature, humidity, wind speed, visibility, air quality and weather conditions to generate an overall winter risk score.

The project combines a web-based dashboard with an AWS Lambda-powered risk assessment backend.

## 🌐 Live Demo

**Live Website:** https://ria-space.github.io/WinterPulse-AI/

## 🎯 Project Objective

The objective of WinterPulse AI is to make winter weather information easier to understand by converting environmental data into a simple risk assessment.

Instead of displaying weather information alone, the platform provides an overall risk score, risk category and recommendations to help users understand potentially challenging winter conditions.

## ✨ Key Features

- **Weather Information:** Displays relevant weather conditions for the selected city.
- **Winter Risk Score:** Calculates an overall risk score based on environmental parameters.
- **Risk Classification:** Categorizes conditions into LOW, MODERATE and HIGH RISK.
- **Risk Breakdown:** Shows individual risk indicators for:
  - Cold conditions
  - Fog
  - Wind
  - Air quality
  - Weather conditions
- **Recommendations:** Provides suggestions based on the available weather conditions.
- **Interactive Dashboard:** Presents risk information through a user-friendly interface.
- **AWS Backend Integration:** Uses AWS Lambda to process risk assessment requests.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Webpage structure |
| CSS3 | Styling and responsive layout |
| JavaScript | Frontend functionality |
| Chart.js | Data visualization |
| Weather API | Weather information |
| Python 3.12 | Backend risk assessment logic |
| AWS Lambda | Serverless backend processing |
| AWS Lambda Function URL | Frontend-to-backend communication |
| GitHub | Version control and project hosting |
| GitHub Pages | Website deployment |

## 🏗️ System Architecture

The project follows a simple serverless architecture:

1. The user searches for a city through the dashboard.
2. The frontend retrieves the relevant weather information.
3. Weather parameters are passed to the AWS Lambda Function URL.
4. AWS Lambda processes the parameters using a rule-based risk assessment algorithm.
5. Lambda returns the overall risk score, risk category and individual risk breakdown.
6. JavaScript updates the dashboard with the assessment results.

**Architecture Flow:**

User → Web Dashboard → Weather Data → AWS Lambda → Risk Assessment → Dashboard Results

## ⚙️ Risk Assessment

WinterPulse AI uses a rule-based scoring approach to calculate environmental risk.

The assessment considers:

- Temperature
- Humidity
- Wind speed
- Visibility
- Air quality index (AQI)
- Weather condition codes

The backend calculates individual risk indicators and combines them into an overall risk score.

The final score is classified into three categories:

| Risk Score | Classification |
|---|---|
| 0–39 | LOW RISK |
| 40–69 | MODERATE RISK |
| 70–100 | HIGH RISK |

*These thresholds are project-defined demonstration categories, not official meteorological warning levels.*

## ☁️ AWS Integration

AWS Lambda is used as the serverless backend for WinterPulse AI.

**AWS Configuration:**
- Service: AWS Lambda
- Function Name: WinterPulseRiskEngine
- Runtime: Python 3.12
- Region: Asia Pacific (Mumbai)
- Communication: Lambda Function URL
- Request Method: POST
- Data Format: JSON

The backend receives environmental parameters and returns the calculated risk assessment to the frontend.

## 🚀 Deployment

The frontend is deployed using GitHub Pages.

To deploy your own copy:

1. Fork or clone this repository.
2. Upload the project files to your GitHub repository.
3. Open repository Settings.
4. Navigate to Pages.
5. Select Deploy from a branch.
6. Choose the `main` branch and `/ (root)` folder.
7. Save the configuration.

Make sure to configure your own weather API and AWS Lambda Function URL in the JavaScript code before deployment.

## 📁 Project Structure

```text
WinterPulse-AI/
│
├── index.html
├── style.css
├── script.js
├── README.md
│
└── assets/
    └── (project images and resources, if applicable)
```

*The structure above represents the main project files. Additional folders may exist in the repository.*

## 🔮 Future Improvements

- Integrate more detailed weather forecasting.
- Add location-based alerts for severe winter conditions.
- Improve the risk assessment algorithm using historical weather data.
- Introduce machine learning-based risk prediction.
- Add historical risk trends and analytics.
- Improve accessibility and mobile responsiveness.

## ⚠️ Disclaimer

WinterPulse AI is an experimental project developed for educational and hackathon purposes.

Its risk scores are generated using a rule-based algorithm and should not be treated as official weather warnings, medical advice or emergency guidance.

Users should refer to official meteorological and government sources for safety-critical decisions.

## 👨‍💻 Project Information

**Project Name:** WinterPulse AI  
**Category:** AWS | Weather Technology | Environmental Risk Assessment  
**Development:** Individual Hackathon Project  
**Deployment:** GitHub Pages + AWS Lambda

---

### Built for Winter Hacks 🚀
