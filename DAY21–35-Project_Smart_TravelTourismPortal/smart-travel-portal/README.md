
# ✈️ TravelVista – Smart Travel & Tourism Portal

TravelVista is a responsive Smart Travel and Tourism Portal developed using React.js and Vite. It helps users explore travel destinations, discover tour packages, manage favorite destinations, and submit travel inquiries.

## 🌍 Project Overview

TravelVista provides a user-friendly interface for exploring destinations and travel packages. Users can search and filter destinations, view package details, save favorites, and submit inquiries.

**Note:** This is a frontend-only project. It does not include a backend or database. The application uses local JSON files for sample data and browser LocalStorage for saving favorites and travel inquiries.

## ✨ Features

- Responsive Home page with featured destinations and packages
- Browse travel destinations
- Search destinations by name and country
- Filter destinations by category and budget
- Sort destinations by price and name
- View destination details
- Browse travel packages
- Search and filter travel packages
- View package details and highlights
- Add and remove favorite destinations
- Favorites saved using LocalStorage
- Contact form with validation
- Travel inquiry management
- Search and delete saved inquiries
- Dynamic routing using React Router
- Custom 404 Not Found page
- Responsive navigation for mobile devices

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend UI development |
| Vite | Development server and build tool |
| JavaScript | Application logic |
| HTML5 | Page structure |
| CSS3 | Styling and responsive design |
| React Router DOM | Client-side routing |
| Local JSON | Sample destination and package data |
| LocalStorage | Persistent browser-side data storage |
| Git & GitHub | Version control and project hosting |

## 📁 Project Structure

```text
smart-travel-portal/
│
├── public/
├── src/
│   ├── components/
│   ├── data/
│   │   ├── destinations.json
│   │   ├── packages.json
│   │   └── index.js
│   │
│   ├── pages/
│   ├── styles/
│   ├── App.jsx
│   ├── App.css
│   └── index.css
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── .gitignore
└── README.md
```

## ⚙️ Installation & Setup

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/YOUR-USERNAME/TravelVista-Smart-Travel-Portal.git
```

### 2. Navigate to the project folder

```bash
cd TravelVista-Smart-Travel-Portal
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Open in browser

```text
http://localhost:5173
```

## 🏗️ Production Build

To create a production build:

```bash
npm run build
```

## 💾 Data Storage

TravelVista uses:

- Local JSON files for destination and package information.
- Browser LocalStorage to save favorite destinations.
- Browser LocalStorage to save submitted travel inquiries.

No backend API or database is connected.

## 📸 Screenshots

Screenshots of the application will be added in the `screenshots/` folder.

## 🚀 Future Enhancements

- Backend integration using Spring Boot
- Database integration using MySQL
- User authentication and registration
- Online booking functionality
- Payment gateway integration
- Admin dashboard for managing destinations and packages

## 👩‍💻 Developer

**Sakshi Shinde**

Java Full Stack Developer | React Frontend Project

## 📄 License

This project is created for educational and internship purposes.
