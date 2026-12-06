# Pregnancy Diary App

Track your pregnancy journey, save precious moments, and follow your progress week by week.

SoftUni - [React Native Course](https://softuni.bg/trainings/5152/react-native-october-2026) Final Project

Link to specs - [Requirements and Technical Specification](https://softuni.bg/trainings/resources/officedocument/143471/project-requirements-and-technical-specifications-react-native-october-2026/5152)

## Links !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!

- EAS - [Link](https://expo.dev/accounts/ipapazov/projects/softuni-react-native-favourite-places-sept-2026/builds/f581118e-b825-4478-b6c4-723fdcad8740)
- Download - [APK]()
- Release - [Page](https://github.com/ivailopapazov/softuni-react-native-favourite-places-sept-2026/releases/tag/v1.0.0)
- Release - [APK](https://github.com/ivailopapazov/softuni-react-native-favourite-places-sept-2026/releases/download/v1.0.0/app-release.apk)

## Important Note

- The backend server hosted on Render automatically goes to sleep after 15 minutes of inactivity
- When a new request is sent, the server needs time to wake up
- The first request after inactivity may take around one minute to complete
- Please wait until the server is fully awake before testing the application

## Installation

#### Prerequisites

- Node.js and npm
- MongoDB installed and running locally
- Expo GO

#### Configuration

Before running the application:

- Update the MongoDB connection string in the server folder `.env` file
- Update the API URL in the client folder `apiConfig` file

#### Backend

```bash
cd server
npm install
npm run start
```

#### Frontend

```bash
cd client
npm install
npm run start
```

## Functional Guide

### 1. Project Overview

**Application Name:** Pregnancy Diary

**Application Category / Topic:** Lifestyle

**Main Purpose:** The main purpose of the app is to help you track your pregnancy week by week. You can check your baby's development, follow your progress, and save precious moments along the way.

### 2. User Access & Permissions

#### Guest (Not Authenticated)

An unauthenticated user can access:

- Welcome screen (shown when opening the app for the first time)
- Login screen
- Register screen

#### Authenticated User

A logged-in user can access:

- Home screen + Tab Navigation
- Blog screen + Article screen
- Profile screen - View, Update
- Daries screen - List, Create, Update
- Weeks Screen - List, Single Week, Update
- Moments Screen - List, Single Moment, Create, Update
- Baby screens - View, Create, Update

### 3. Authentication & Session Handling

#### Authentication Flow

- On the first app launch, the Welcome Screen is displayed
- The user can navigate from the Welcome Screen to the Registration form with an option to navigate to the Login form
- When returning to the app, the Login screen is displayed with an option to navigate to the Registration form
- After successful registration, the user is navigated to the Home screen
- After successful login, the user is navigated to the Home screen
- When logout is triggered, the user is redirected to the Login screen

#### Session Persistence

- Authentication data is stored securely using Expo Secure Store
- The authentication token is saved after successful login or registration
- On app restart, the saved authentication data is loaded from SecureStore
- If an authentication token is found, the user is automatically logged in and navigated to the Home screen
- If no authentication token is found, the user is redirected to the authentication screens
- When logout is triggered, the saved authentication data is cleared

### 4. Navigation Structure

#### Root Navigation Logic

- The Root Navigator uses auth context to determine which navigation flow is displayed
- Unauthenticated users are directed to the Auth Navigator
- Authenticated users can access the Main Navigator and other application screens
- A root Stack Navigator manages navigation between the main application sections and additional screens

#### Main Navigation

- The application uses bottom tab navigation with five main tabs:
  - **Home** – provides access to the home section
  - **Diaries** – displays the user's pregnancy diaries
  - **Add Moment** – provides quick access to the moment creation form (If the user does not have an active Diary yet, selecting Add Moment redirects them to the Diary creation form)
  - **Blog** – provides access to blog articles
  - **Profile** – displays the user's profile

#### Nested Navigation

- The application uses nested navigation with Stack Navigators inside the Bottom Tab Navigator and the Root Stack Navigator

- **AuthNavigator**
  - Welcome Screen
  - Login Screen
  - Register Screen

- **HomeNavigator**
  - Home Screen

- **BlogNavigator**
  - Blog Screen

- **WeeksNavigator**
  - Weeks Screen
  - Week Details Screen
  - Update Week Screen

- **MomentsNavigator**
  - Moments Screen
  - Moment Details Screen
  - Moment Form Screen

- **Root Stack Navigator**
  - Diary Form
  - Update Profile
  - Baby
  - Baby Form
  - Article Details

### 5. List → Details Flow

#### List / Overview Screen

- **Diaries screen**
  - Displays the user's pregnancy diaries
  - User can create, update, and delete diaries
- **Weeks screen**
  - Displays pregnancy weeks
  - User can select a week to view its details
  - User can add measurement (update week)
- **Moments screen**
  - Displays the user's saved pregnancy moments
  - User can search, filter, sort by date, and manage moments (create, update, delete)
- **Blog / Favourite Articles screens**
  - Displays available blog articles and favourite articles
  - User can search articles by title, filter by category, and like articles

#### Details Screen

- Navigation is triggered when the user selects an item from a list
- Route parameters are used to pass data between screens, including:
  - `articleIds` and `id` - article identification
  - `baby` - baby data
  - `diary` - diary data
  - `mode` - determines whether a form is used for creating or editing
  - `categoryId` - selected blog category
  - `showFavourites` - determines whether favourite articles are displayed
  - `momentIds` and `id` - moment identification
  - `weekNumber` - selected pregnancy week
  - `title`, `dueDate`, and `weeks` - pregnancy diary and week data
- Active Diary data is accessed through the Diary Context

### 6. Data Source & Backend

#### Backend Type

- Real backend (Node.js, Express.js, Mongoose, MongoDB)
- MongoDB Atlas - used as the cloud database
- Cloudinary - used for image storage
- The backend server is hosted on Render

### 7. Data Operations (CRUD)

#### Read (GET)

- **Diaries** – fetch and display pregnancy diaries
- **Weeks** – fetch and display pregnancy week
- **Baby** – fetch and display baby information
- **Moments** – fetch and display moments
- **Blog Articles** – fetch and display articles and categories
- **Profile** – fetch and display user profile information

#### Create (POST)

- **User** – register and login
- **Diary** – create a new pregnancy diary
- **Baby** – add baby information
- **Moment** – create a new moment

#### Update (PUT / PATCH)

- **Profile** – update user profile information
- **Diary** – update an existing diary
- **Baby** – update baby information
- **Moment** – update an existing moment
- **Week** – update week information

#### Delete (DELETE)

- **Diary** – delete a diary
- **Moment** – delete a moment

#### UI Updates After Data Operations

After a successful Create, Update, or Delete operation, the UI is updated to reflect the changes. Depending on the operation, one of the following approaches is used:

- **API Refetch** – data is fetched again from the backend API to display the latest information
- **Context State Update** – shared application data is updated through Context
- **Local State Update** – component state is updated directly to reflect the changes

### 8. Forms & Validation

#### Forms Used

- Register form
- Login form
- Diary form (create + update)
- Moment form (create + update)
- Baby form (create + update)
- Week form (update)
- Profile form (update)

### 9. List all forms in the application

#### Validation Rules

- **Register form**
  - First name and last name are required and must follow the configured minimum and maximum length
  - Email is required and must have a valid email format
  - Password is required and must follow the configured minimum and maximum length
  - Confirm password must match the password

- **Login form**
  - Email is required
  - Password is required

- **Profile form**
  - First name and last name are required and must follow the configured minimum and maximum length

- **Diary form**
  - Title is required and must follow the configured minimum and maximum length
  - Description is required and must follow the configured minimum and maximum length
  - Due date is required
  - Gender is required

- **Baby form**
  - Name is required and must follow the configured minimum and maximum length
  - Height and weight are required and must be greater than their configured minimum values
  - Birth date and birth time are required
  - Gender is required

- **Moment form**
  - Title is required and must follow the configured minimum and maximum length
  - Content is required and must follow the configured minimum and maximum length
  - Date is required

### 10. Native Device Features

#### Used Native Feature(s) && Usage Description

- **Camera & Image Picker (`expo-image-picker`)**
  - Users can take photos using the device camera
  - Users can select existing photos from the device gallery
  - **Usage:** Create and update forms for moments, baby information, and profile
  - **Functionality:** Allows users to capture or select images and add them to their content

- **Date & Time Picker (`@react-native-community/datetimepicker`)**
  - Users can select dates and times using the native selection interface
  - **Usage:** Create and update forms for diaries, moments, and baby information
  - **Functionality:** Provides native date and time selection instead of manual text input

- **Swipe Gestures & Double Tap (`react-native-gesture-handler`)**
  - Users can navigate between pregnancy weeks, blog articles, and moments using swipe gestures
  - Swipe actions are available for editing and deleting items (week, diary, moment)
  - Users can double-tap an article image to like or unlike an article
  - **Usage:** Week Details, Article Details, Moments, and Diaries screens
  - **Functionality:** Supports swipe navigation, swipe actions for item management, and double-tap interactions for liking articles

- **Local Notifications (`expo-notifications`)**
  - Users can receive weekly pregnancy updates
  - Users can enable or disable notifications
  - **Usage:** Notification settings and scheduled weekly pregnancy updates
  - **Functionality:** Keeps users informed about their pregnancy progress through local notifications

- **Clipboard (`expo-clipboard`)**
  - Users can copy blog article content from the article screen
  - Users can copy pregnancy development information from the week screen
  - Users can copy moment content from the moment screen
  - **Usage:** Article Details, Week Details, and Moment Details screens
  - **Functionality:** Allows users to copy displayed content to the device clipboard

- **Haptic Feedback (`expo-haptics`)**
  - Provides tactile feedback during selected user interactions, such as button, tag, and icon clicks
  - **Usage:** Selected interactive elements throughout the application
  - **Functionality:** Provides tactile feedback to make interactions feel more responsive

- **Share (`React Native Share API`)**
  - Users can share content directly from the article screen using the native sharing interface
  - **Usage:** Article Details screen
  - **Functionality:** Opens the native sharing interface to share article content

- **Network Connectivity (`@react-native-community/netinfo`)**
  - Monitors the device's network connection
  - Displays an Offline screen when the device has no internet connection
  - **Usage:** App-level network connectivity monitoring
  - **Functionality:** Detects loss of internet connectivity and informs users that the application is offline

### 11. Typical User Flow

1. **Getting Started**
   - The user opens the application and sees the Welcome Screen
   - The user can register a new account or log in with existing credentials

2. **Exploring the Application**
   - After successful authentication, the user is navigated to the Home screen
   - The user can browse blog articles, search and filter articles, and save favourites
   - The user can view and update their profile

3. **Creating and Managing Pregnancy Diaries**
   - The user can create multiple pregnancy diaries
   - Only one diary can be active at a time
   - The user can switch between diaries by changing the active diary

4. **Following Pregnancy Progress**
   - The user can browse pregnancy weeks and view detailed information about the baby's development
   - The user can navigate between weeks and save personal moments

5. **Managing App Preferences**
   - Once a diary is active, the user can enable or disable pregnancy notifications
   - The user can switch between Light Mode and Dark Mode

6. **Saving and Managing Moments**
   - The user can create personal moments and add photos
   - The user can view, edit, delete, search, filter, and sort saved moments

7. **After the Baby Is Born**
   - The user can add the baby's information after birth
   - The user can view and update the baby's details

### 12. Error & Edge Case Handling

#### Authentication Errors

- Invalid login credentials are handled by the backend API
- When the credentials are incorrect, the user receives an "Invalid credentials" error message
- Form validation errors are displayed to help the user correct missing or invalid input

#### Network & Data Errors

- Network connectivity is monitored using `@react-native-community/netinfo`
- When an API request fails due to a network issue, an error alert is displayed
- Backend validation and API errors are handled and displayed to the user
- Errors are logged using the application logger

#### Empty & Missing Data States

- The application displays informative messages when no data is available
  - **No Diaries** – displayed when the user has not created any diaries
  - **No Moments** – displayed when no moments have been created
  - **No Articles** – displayed when no articles are available
