# Pregnancy Diary App

Track your pregnancy journey, save precious moments, and follow your progress week by week.

SoftUni - [React Native Course](https://softuni.bg/trainings/5152/react-native-october-2026) Final Project

Link to specs - [Requirements and Technical Specification](https://softuni.bg/trainings/resources/officedocument/143471/project-requirements-and-technical-specifications-react-native-october-2026/5152)

## Links

- EAS - [Link](https://expo.dev/accounts/ipapazov/projects/softuni-react-native-favourite-places-sept-2026/builds/f581118e-b825-4478-b6c4-723fdcad8740)
- Download - [APK]()
- Release - [Page](https://github.com/ivailopapazov/softuni-react-native-favourite-places-sept-2026/releases/tag/v1.0.0)
- Release - [APK](https://github.com/ivailopapazov/softuni-react-native-favourite-places-sept-2026/releases/download/v1.0.0/app-release.apk)

## Installation

TODO: using expo, MongoDB needs to be installed., change connectionstrings and apiconfig!!!!
**Backend:**

```bash
cd server
npm install
npm run start
```

**Frontend:**

```bash
cd client
npm install
npm run start
```

onrender + mongodb atlas - server sleeps after 15 minutes, please wait till server is alive (around 1 min)

## Functional Guide

### 1. Project Overview

**Application Name:** Pregnancy Diary

**Application Category / Topic:** Lifestyle

**Main Purpose (2–4 sentences):**

The main purpose of the app is to help you track your pregnancy week by week. You can check your baby's development, follow your progress, and save precious moments along the way.

### 2. User Access & Permissions

#### Guest (Not Authenticated)

An unauthenticated user can access:

- Welcome screen (shown when opening the app for the first time)
- Login Screen
- Register Screen

#### Authenticated User

A logged-in user can access:

- Home screen and Tab Navigation
- Daries screen - view, create, update, delete
- Blog screen + Article's details
- Profile screen - view and update
- Weeks Screen + Week'details - view and update
- Moments Screen - view, create, update, delete
- Baby screens - view, create and update

### 3. Authentication & Session Handling

#### Authentication Flow

Explain step-by-step:

1. What happens when the app starts
2. How authentication status is checked
3. What happens on successful login or registration
4. What happens on logout

#### Session Persistence

- How is the user session stored?
- How is automatic login handled after app restart?

### 4. Navigation Structure

#### Root Navigation Logic

- How is navigation split between authenticated and unauthenticated users?

#### Main Navigation

Describe the main navigation structure:

- Number and type of main sections (e.g. Tabs)

#### Nested Navigation

- Is there nested navigation (e.g. Stack inside a Tab)?
- What type of screens are included?

### 5. List → Details Flow

#### List / Overview Screen

- What type of data is displayed?
- How does the user interact with the list?

#### Details Screen

- How is navigation triggered?
- What data is received via route parameters?

### 6. Data Source & Backend

#### Backend Type

- Simulated backend (MockAPI / DummyJSON)
- Real backend (Firebase or equivalent)

### 7. Data Operations (CRUD)

Describe the implemented data operations:

#### Read (GET)

- Where is data fetched and displayed?

#### Create (POST)

- How does the user create new data?

#### Update / Delete (Mutation)

- Which operation is implemented (Update and/or Delete)?
- How is the UI updated after the change?

### 8. Forms & Validation

#### Forms Used

- Register form
- Login form
- Diary form (create + update)
- Moment form (create + update)
- Baby form (create + update)
- Week form (update)
- Profile form (update)

#### Validation Rules

**Register form**

- First name and last name are required and must follow the configured minimum and maximum length
- Email is required and must have a valid email format
- Password is required and must follow the configured minimum and maximum length
- Confirm password must match the password

**Login form**

- Email is required
- Password is required

**Profile form**

- First name and last name are required and must follow the configured minimum and maximum length

**Diary form**

- Title is required and must follow the configured minimum and maximum length
- Description is required and must follow the configured minimum and maximum length
- Due date is required
- Gender is required

**Baby form**

- Name is required and must follow the configured minimum and maximum length
- Height and weight are required and must be greater than their configured minimum values
- Birth date and birth time are required
- Gender is required

**Moment form**

- Title is required and must follow the configured minimum and maximum length
- Content is required and must follow the configured minimum and maximum length
- Date is required

### 9. Native Device Features

#### Used Native Feature(s)

### 9. Native Device Features

- **Camera & Image Picker (`expo-image-picker`)**
  - Users can take photos using the device camera.
  - Users can select existing photos from the device gallery.

- **Date & Time Picker (`@react-native-community/datetimepicker`)**
  - Users can select dates and times using the native selection interface.

- **Swipe Gestures (`react-native-gesture-handler`)**
  - Users can navigate between pregnancy weeks using swipe gestures.
  - Users can navigate between blog articles using swipe gestures.
  - Swipe actions are available for editing and deleting items.

- **Local Notifications (`expo-notifications`)**
  - Users can receive weekly pregnancy updates.
  - Users can enable or disable notifications.

- **Clipboard (`expo-clipboard`)**
  - Users can copy blog article content from the article screen.
  - Users can copy pregnancy development information from the week screen.
  - Users can copy moment content from the moment screen.

- **Haptic Feedback (`expo-haptics`)**
  - Provides tactile feedback during selected interactions, such as button, tag, and icon clicks.

- **Share (`React Native Share API`)**
  - Users can share content directly from the article screen using the native sharing interface.

- **Network Connectivity (`@react-native-community/netinfo`)**
  - Monitors the device's network connection.
  - Displays an Offline screen when the device has no internet connection.

#### Usage Description

- Where is it used?
- What functionality does it provide?

### 10. Typical User Flow

Describe a normal user journey through the app:

1. ...
2. ...
3. ...
4. ...

### 11. Error & Edge Case Handling

Describe how the app handles:

- Authentication errors
- Network or data errors
- Empty or missing data states
