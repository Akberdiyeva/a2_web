# Assignment 2: Personal Portfolio Management System
**Name:** Zhibek Akberdiyeva  
**Group:** SE-2511
## 1. Project Description
  The purpose of this project is to develop a backend application using Node.js and Express.js.
  The application is a Personal Portfolio Management System. It allows users to create, view, update and delete personal profile information.
Eаch profile contains:
- ID
- Name
- Email
- Professional Title
- Biography
## 2. Technologies Used
- Node.js
- Express.js
- JavaScript
- Postman
- Visual Studio Code
## 3. Project Setup
First, I created a new Node.js project using:
  npm init -y
Then, I installed Express.js:
  npm install express

I created separate folders for models, controllers, routes and middleware to organize the project using MVC architecture.
## 4. Project Structure
```text
Assignment-2/
│
├── models/
│   └── profileModel.js
│
├── controllers/
│   └── profileController.js
│
├── routes/
│   └── profileRoutes.js
│
├── middleware/
│   └── validateProfile.js
│
├── app.js
├── package.json
└── README.md
```
## 5. MVC Architecture
**Model:** Stores profile information in a JavaScript array and manages profile data.
**Controller:** Handles application logic and processes HTTP requests.
**Routes:** Defines API endpoints using Express Router.
**Middleware:** Validates required fields before creating or updating profiles.
**app.js:** Configures Express, connects routes and handles errors.
## 6. API Endpoints
| Method | Endpoint | Description |
|---|---|---|
| GET | /api/profiles | Get all profiles |
| GET | /api/profiles/:id | Get profile by ID |
| POST | /api/profiles | Create a new profile |
| PUT | /api/profiles/:id | Update a profile |
| DELETE | /api/profiles/:id | Delete a profile |
## 7. Postman Testing
All API endpoints were tested using Postman.
### 7.1 POST – Create Profile
Creates a new profile.
Expected status: **201 Created**
![POST Create Profile](1.png)

### 7.2 GET – Get All Profiles
Returns all existing profiles.
Expected status: **200 OK**
![GET All Profiles](2.png)

### 7.3 GET – Get Profile by ID
Returns one specific profile using its ID.
Expected status: **200 OK**
![GET Profile by ID](3.png)

### 7.4 PUT – Update Profile
Updates the information of an existing profile.
Expected status: **200 OK**
![PUT Update Profile](4.png)

### 7.5 DELETE – Delete Profile
Deletes a profile using its ID.
Expected status: **200 OK**
![DELETE Profile](5.png)

## 8. Error Handling and Validation
I implemented middleware to check required profile fields.
The application handles different errors:
- **400 Bad Request** – when required fields are missing or invalid.
- **404 Not Found** – when a profile or route does not exist.
- **500 Internal Server Error** – when an unexpected server error occurs.

### 8.1 Invalid Profile Data
![400 Bad Request](6.png)

### 8.2 Profile Not Found

![404 Profile Not Found](7.png)

### 8.3 Unknown Route

![404 Unknown Route](8.png)

## 9. Conclusion
  During this assignment, I learned how to build a backend application using Node.js and Express.js.
  I practiced MVC architecture, modular routing, CRUD operations, middleware and error handling. I also learned how to test API endpoints using Postman.
  This assignment helped me understand how backend applications work and how to organize code into separate components.
