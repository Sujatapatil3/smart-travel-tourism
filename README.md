
# 🌍 Roamora – Smart Travel & Tourism Portal

Roamora is a responsive frontend travel and tourism web application built using React and Vite. It helps users explore destinations, discover tour packages, save favorite places, and submit travel inquiries through a simple and user-friendly interface.

The project was developed as part of the Java Full Stack Internship tasks at TechnoSignia.

---

## ✨ Features

### 1. Home Page
- Travel-focused hero section.
- Featured destinations.
- Popular tour packages.
- Travel category cards.
- Dashboard summary showing destination and package counts.

### 2. Destinations
- Display available travel destinations.
- Search destinations by name or location.
- Filter destinations by category.
- Filter destinations by maximum budget.
- View detailed information about each destination.

### 3. Destination Details
- Individual destination details pages.
- Destination description and images.
- Attractions and best time to visit.
- Estimated budget and travel information.
- Invalid destination handling.

### 4. Tour Packages
- Display available tour packages.
- Package name, destination, duration and price.
- Package highlights.
- Filter packages by maximum price and duration.
- Sort packages by price (low to high and high to low).

### 5. Favorites
- Add destinations to favorites.
- Prevent duplicate favorites.
- Remove saved destinations.
- Save favorite destination IDs using browser localStorage.
- Display an empty state when no favorites are saved.

### 6. Inquiry Form
- Collect visitor name and email.
- Select destination and travel date.
- Enter number of travelers and message.
- Form validation.
- Success feedback after valid submission.

### 7. About and Contact
- About page with project information.
- Contact page with contact details and inquiry form.

### 8. Responsive Design
- Responsive navigation.
- Mobile-friendly destination and package cards.
- Responsive forms and filters.
- Desktop, tablet and mobile layouts.

### 9. User Interface Improvements
- Consistent typography and spacing.
- Green and white theme.
- Button hover effects.
- Card hover and image zoom effects.
- Form focus styling.
- Keyboard focus indicators.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Building reusable UI components |
| Vite | Development server and build tool |
| JavaScript | Application logic |
| HTML5 | Web page structure |
| CSS3 | Styling and responsive design |
| React Router DOM | Navigation and routing |
| JSON | Local destination and package data |
| localStorage | Saving favorite destinations |
| Git & GitHub | Version control and project hosting |
| VS Code | Code editor |

---

## 📂 Project Structure

```text
Day21-Smart-Travel-Tourism/
│
├── public/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── DestinationCard.jsx
│   │   ├── DestinationList.jsx
│   │   └── PackageCard.jsx
│   │
│   ├── data/
│   │   ├── destinations.json
│   │   └── packages.json
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Destinations.jsx
│   │   ├── DestinationDetails.jsx
│   │   ├── Packages.jsx
│   │   ├── Favorites.jsx
│   │   ├── Inquiry.jsx
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   └── NotFound.jsx
│   │
│   ├── styles/
│   │   └── global.css
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

---

## ⚙️ Installation and Setup

Follow these steps to run the project locally.

### Prerequisites

Install the following:
- Node.js
- npm
- Visual Studio Code (recommended)
- Git (optional)

### Step 1: Clone the Repository

```bash
git clone https://github.com/Sujatapatil3/smart-travel-tourism.git
```

### Step 2: Navigate to the Project Folder

```bash
cd smart-travel-tourism
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Start the Development Server

```bash
npm run dev
```

### Step 5: Open in Browser

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173/
```

---

## 🧪 Frontend Testing

The application was manually tested for the following:

- All pages and navigation links.
- Destination search and filters.
- Package price and duration filters.
- Package sorting.
- Favorites functionality.
- localStorage persistence.
- Inquiry form validation.
- Valid and invalid destination routes.
- 404 page handling.
- Browser console errors.
- Desktop, tablet and mobile responsiveness.

---

## 💾 Data Storage and Application Architecture

**Important:** Roamora is a frontend-only application.

- Destination information is stored in `destinations.json`.
- Tour package information is stored in `packages.json`.
- React components read and display this local JSON data.
- Favorite destination IDs are stored in browser localStorage.
- No backend server or REST API is connected.
- No database is used.
- Inquiry form submission currently provides frontend validation and success feedback; it does not send or store inquiries on a server.

All destination prices and package prices are illustrative estimates for demonstration purposes.

---

## 🚀 Future Enhancements

Possible future improvements include:

- Backend integration using Spring Boot.
- Database integration using MySQL.
- User registration and authentication.
- Real-time travel package information.
- Online booking functionality.
- Payment gateway integration.
- Admin dashboard for managing destinations and packages.

---

## 🌐 GitHub Repository

Project Repository:

https://github.com/Sujatapatil3/smart-travel-tourism

---

## 👩‍💻 Developer

**Sujata Jitendra Patil**

GitHub: https://github.com/Sujatapatil3

LinkedIn: https://linkedin.com/in/sujata-patil-14b7a3306

---

