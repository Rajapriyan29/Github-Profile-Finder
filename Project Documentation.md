## GitHub Profile Finder 

## **1. Project Overview** 

GitHub Profile Finder is a web-based application that allows users to search and view GitHub user profile information easily. The application uses the GitHub REST API to fetch real-time public profile data such as username, profile picture, repositories, followers, following count, and other user details. 

The main purpose of this project is to understand API integration, JavaScript fetch operations, and dynamic data rendering in web applications. 

## **2. Objective** 

- To create a simple and user-friendly interface for searching GitHub users. 

- To integrate GitHub REST API for retrieving user information. 

- To understand how external APIs communicate with frontend applications. 

- To display dynamic content using JavaScript. 

- To improve knowledge of HTML, CSS, and JavaScript development. 

## **3. Technologies Used** 

## **Frontend Technologies:** 

## HTML 

- Used to create the structure of the application. 

- Created input fields, buttons, and display sections. 

## CSS 

- Used for designing and styling the application. 

- Implemented layout, alignment, and responsive design 

- JavaScript 

- Used for application logic. 

- Handles user input. 

- Connects with GitHub API. 

- Displays fetched data dynamically. 

## **API:** 

## GitHub REST API 

- Used to retrieve GitHub user profile information. 

## API Endpoint: 

EG: https://api.github.com/users/{username} 

## **4. GitHub API Details** 

. The application uses GitHub's public API to fetch user information **Request Flow:** 

User enters GitHub username → JavaScript sends API request → GitHub server returns JSON data → Data displayed on webpage. 

Example: 

Input: 

octocat 

API Request: 

https://api.github.com/users/octocat Response Data: 

{ "name": "The Octocat", "login": "octocat", "followers": 100, "following": 9, "public_repos": 8 

## **5. Application Features** 

- Search GitHub profile by username. 

- Display profile image. 

- Display username and account details. 

- Show follower count. 

- Show following count. 

- Show public repository count. 

- Display GitHub profile information dynamically. 

- Error message handling for invalid users 

## **6. Folder Structure** 

## Index.html: 

## Contains the webpage structure. 

style.css: 

Contains application design and styling. 

script.js: 

Contains API integration and functionality. 

## **7. Step-by-Step Development Process** 

Step 1: Create Project Files Created three main files: 

index.html 

style.css script.js 

## Step 2: Design User Interface 

Created: 

Search input box Search button Profile display area 

## Step 3: Add JavaScript Logic 

Implemented: 

Getting username from input. Calling GitHub API using fetch(). Processing JSON response. Displaying profile information. 

## **Step 4: API Integration** 

Used JavaScript fetch method: 

fetch(`https://api.github.com/users/${username}`) The API response is converted into JSON format and displayed. 

## **8. API Integration Flow** 

User Input 

↓ 

Enter GitHub Username 

↓ 

JavaScript Fetch Request 

↓ 

GitHub REST API 

↓ 

JSON Response 

↓ 

Display Profile Details 

## **9. Error Handling Approach** 

The application handles errors using validation methods. 

Error Cases: 

## Empty Input 

## If the user does not enter a username: 

eg: Please enter username 

Invalid Username 

If the GitHub user does not exist: 

eg: User not found 

## API Error 

## If API request fails: 

## eg: Something went wrong 

## **10. Deployment Process (Vercel)** 

## Deployment Steps: 

1.Upload project files to GitHub repository. 

2.Open Vercel. 

- 3.Connect GitHub repository. 

4.Select project folder. 

- 5.Deploy application. 

- 6.After successful deployment, a live URL will be generated. 

