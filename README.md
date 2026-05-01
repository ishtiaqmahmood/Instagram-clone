# Instagram Clone (MERN Stack)

A professional, full-stack Instagram clone built with the MERN (MongoDB, Express, React, Node.js) stack. This application allows users to share photos, follow other users, like and comment on posts, and manage their profiles.

## 🚀 Features

- **User Authentication:** Secure signup and login with JWT and bcrypt.
- **Image Upload:** Integration with Cloudinary for seamless photo sharing.
- **Social Interaction:** Like and unlike posts, and add comments.
- **Following System:** Follow and unfollow users to customize your feed.
- **User Profiles:** Personalized profiles with profile picture updates.
- **Real-time Updates:** Responsive UI built with React and Materialize CSS.

## 🛠️ Tech Stack

- **Frontend:** React, React Router, Materialize CSS.
- **Backend:** Node.js, Express.js.
- **Database:** MongoDB (with Mongoose).
- **Authentication:** JSON Web Tokens (JWT), bcrypt.js.
- **Cloud Storage:** Cloudinary (for images).

## 📦 Installation

### Prerequisites

- Node.js (v16.1.0 or higher recommended)
- MongoDB account (Atlas or local)
- Cloudinary account (for image uploads)

### Setup

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd <repository-folder>
   ```

2. **Install Backend Dependencies:**
   ```bash
   cd backend
   npm install
   ```

3. **Install Frontend Dependencies:**
   ```bash
   cd client
   npm install
   ```

4. **Environment Configuration:**
   Create a `dev.js` in `backend/config/` for local development:
   ```javascript
   module.exports = {
       MONGOURI: "your-mongodb-uri",
       JWT_SECRET: "your-secret-key"
   }
   ```

## 🏃 Usage

### Start Development Servers

1. **Run Backend:**
   ```bash
   cd backend
   npm start
   ```
   Server will run on `http://localhost:5000`.

2. **Run Frontend:**
   ```bash
   cd backend/client
   npm start
   ```
   Application will run on `http://localhost:3000`.

## 🚢 Deployment

The project is configured for easy deployment to Heroku. It includes a `heroku-postbuild` script in `backend/package.json` to automatically build the React client.

Ensure the following environment variables are set on your production server:
- `MONGOURI`: Your production MongoDB connection string.
- `JWT_SEC`: Your production JWT secret key.
- `NODE_ENV`: Set to `production`.

## 📜 License

This project is licensed under the ISC License.

---
Created by [Ishtiaq Mahmood](https://github.com/ishtiaqmahmood)
