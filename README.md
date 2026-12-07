# Weather Forecast

This is a website that has been created in React.js which can be used to view the current weather for various cities globally.

It accesses the Open-Meteo API to gain real-time data relating to a city including temperature, humidity and weather. Users can also choose to have their temperatures shown in either Celsius or Fahrenheit.

## Technologies

The technologies used to create the website are:

- React.js – for creation of the UI and components.
- JavaScript – for functionality and data.
- React Router DOM – to enable users to move between pages without refreshing.
- Open-Meteo API – to access real time weather data.
- HTML5 – to form the basis of the website.
- CSS3 – for the website’s styling and to ensure it is responsive.
- Local Storage – to store a user’s favoured temperature format.
- Vite – for both development and building.

## Features

The features of the Weather Forecast website are as follows:

- Weather Dashboard – This is where the current weather data is shown.
- City Picker – Users can choose between Kathmandu, London, Tokyo, New York and Sydney.
- Live Data – Real-time temperature, humidity and weather data is accessed via the Open-Meteo API.
- Temperature Switcher – Users can choose to have their temperatures given in either Celsius or Fahrenheit.
- Local Storage – Users’ favoured temperature format is retained, despite the browser being refreshed.
- Navigation – Users can move between the Home, About and Contact pages. This is facilitated via React Router.
- Contact Form – This has sections for Name, Email and Message.
- Responsive – CSS media queries are implemented so that the website is suitable for a range of screen sizes.

## API

The project utilises the Open-Meteo Weather API.

Website: https://open-meteo.com/

Documentation: https://open-meteo.com/en/docs

Open-Meteo delivers weather data. To do this it uses HTTP requests. The website accesses this data by inputting a city’s latitude and longitude into the API.

The API can provide data on:

- Temperature
- Relative humidity
- Weather codes
- Time of observation

In relation to the weather API, no API key is needed.

## Project Structure

```text
weather-forecast/
│
├── public/
│
├── src/
│   ├── Api/
│   │   └── WeatherApi.js
│   │
│   ├── Components/
│   │   └── Navbar.jsx
│   │
│   ├── Pages/
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   └── Home.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## Installation

Below are the installation steps to allow the project to be executed on your own computer.

### 1. Clone the Repository

```bash
git clone https://github.com/aarohi117302-gif/Weather-Forecast.git
```

### 2. Access the Folder

```bash
cd Weather-Forecast
```

### 3. Install Project Dependencies

```bash
npm install
```

### 4. Install React Router

```bash
npm install react-router-dom
```

### 5. Execute the Project

```bash
npm run dev
```

Access the local URL that appears in the terminal (typically):

```text
http://localhost:5173/
```

## Operation of the Website

On first visiting the Home page, the website will automatically fetch and show Kathmandu’s weather data.

A further city can then be chosen from a list. React’s useEffect hook recognises when a new city has been picked and asks the Open-Meteo API for the latest weather for that city.

A user can also use the temperature switcher to toggle between Celsius and Fahrenheit. Their favoured temperature format is saved in their browser’s Local Storage so that it continues to be recognised despite the browser being refreshed.

Furthermore, React Router facilitates users’ movement between the Home, About and Contact pages, again without requiring a browser refresh.

## Conclusion

The Weather Forecast website illustrates the application of React.js, APIs, React Router and Local Storage. It offers an easy-to-use and responsive method for users to access live weather data for many cities worldwide.

Throughout this project, I further enhanced my knowledge and abilities within areas such as; constructing React components, managing state, accessing data asynchronously and implementing client-side navigation. Additionally, I strengthened my understanding of how to produce a responsive website.

## GitHub

All of the source code for this project can be accessed via this public GitHub link:

GitHub Link: https://github.com/aarohi117302-gif/Weather-Forecast