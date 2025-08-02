# Healthcare Appointment Booking Interface

A responsive web application that allows users to browse doctors, view their profiles and availability, and book appointments seamlessly.

## 🔧 Tools & Libraries Used

| Tool/Library         | Purpose                                                   |
| -------------------- | --------------------------------------------------------- |
| _React.js_           | Frontend library for building UI                          |
| _TypeScript_         | Typed superset of JavaScript for safety                   |
| _React Router_       | Routing between pages                                     |
| _Tailwind CSS_       | Utility-first CSS framework for styling                   |
| _JSON/Mock Data_     | Simulated backend data for doctors and appointments       |
| _useState/useEffect_ | React hooks for managing component state and side effects |

---

## 🚀 Features

- Doctor listing with name, specialization, photo, and availability status
- Search functionality to filter doctors
- Individual doctor profile page
- Appointment booking form with confirmation screen
- Loader integration on navigation and submission
- Conditional rendering based on doctor availability

---

## 🌟 Future Improvements (With More Time)

- Integrate a real backend (Node.js + Express + MongoDB)
- Implement authentication (login/signup for patients)
- Admin dashboard to manage doctor schedules
- Appointment calendar view for patients and doctors
- Email/SMS notifications on booking
- Form validation with libraries like Formik/Yup
- Pagination and advanced filters (by specialization, rating, etc.)

---

## 🧩 Challenges Faced & Solutions

### 1. _Managing Availability Status Dynamically_

- _Challenge:_ Showing real-time availability without backend
- _Solution:_ Used mock data with static availability fields

### 2. _Routing Logic with Confirmation Flow_

- _Challenge:_ Preventing users from navigating back after booking
- _Solution:_ Used navigate("/confirmation", { replace: true }) to replace history

### 3. _Loader Without API_

- _Challenge:_ Showing a loader during navigation without fetch
- _Solution:_ Used setTimeout() to simulate loading before route changes or form submission

### 4. _Responsive Layout_

- _Challenge:_ Ensuring mobile responsiveness with limited custom CSS
- _Solution:_ Leveraged Tailwind CSS's responsive utility classes for quick and consistent layout

---
