# YelpCamp

YelpCamp is a full-stack web app where people can find, post and review campgrounds. You can sign up, add your own campground with photos and a location, see it on a map, and leave reviews on other people's spots.

## Features

- User sign up, login and logout
- Create, edit and delete campgrounds (only the author can edit or delete their own)
- Upload multiple images per campground (stored on Cloudinary)
- Locations get turned into map coordinates with MapTiler, so each campground shows up on a map
- Leave reviews and ratings on campgrounds
- Server-side form validation and flash messages for success/error feedback

## Tech Stack

- **Backend:** Node.js, Express
- **Database:** MongoDB with Mongoose
- **Views:** EJS
- **Auth:** Passport
- **Images:** Cloudinary + Multer
- **Maps / Geocoding:** MapTiler
- **Validation:** Joi

## Project Structure

```
cloudinary/     Cloudinary config and storage setup
controllers/    Logic for campgrounds, reviews and users
models/         Mongoose models
public/         Static files (CSS, JS)
routes/         Express routes
seeds/          Script to fill the database with sample campgrounds
utilities/      Helper functions and error handling
views/          EJS templates
index.js        App entry point
middleware.js   Custom middleware (login checks, author checks, validation)
schemas.js      Joi validation schemas
```

## Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/Moiz-code1/yelpcamp.git
cd yelpcamp
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up your `.env` file

Create a `.env` file in the root folder and add your own keys:

```
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_KEY=your_key
CLOUDINARY_SECRET=your_secret
MAPTILER_API_KEY=your_maptiler_key
DB_URL=your_mongodb_connection_string
SECRET=your_session_secret
```

### 4. (Optional) Seed the database

```bash
node seeds/index.js
```

### 5. Run the app

```bash
node index.js
```

Then open `http://localhost:3000` in your browser.

## Notes

This project was built as part of a web development course to practice building a full-stack app with Express and MongoDB.
