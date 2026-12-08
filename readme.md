# Above All

Above All is a mobile application for discovering and sharing mountains.

## Clone the Repository

Clone the project from GitHub:

```bash
git clone https://github.com/alis-g/react-native-project.git
```

Open the project folder:

```bash
cd react-native-project
```

## Install Dependencies

Install all project dependencies:

```bash
npm install
```

Expo is included in the project dependencies and does not need to be installed globally.

## Environment Variables

Create a `.env.local` file in the project root.

Add the required environment variables:

```env
SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_supabase_anon_key
GOOGLE_MAPS_API_KEY=your_google_maps_api_key
```

## Run the Project

### Requirements

Before running the project, make sure you have installed:

- Node.js
- npm
- Git
- Android Studio
- Android SDK

### Start the Project

Start the Expo development server:

```bash
npx expo start
```

To run the application on an Android device:

```bash
npx expo run:android
```

## Download the APK

The latest Android APK is available in the GitHub Releases section:

https://github.com/alis-g/react-native-project/releases

To install the application:

1. Open the **Releases** page.
2. Open the latest release.
3. Download the `.apk` file from **Assets**.
4. Install the APK on an Android device.
5. Open **Above All**.

The APK can be used to test the application without running the project locally.

---

# Functional Guide

## 1. Project Overview

**Application Name:** Above All

**Application Category / Topic:** Travel / Nature

**Main Purpose:**

Above All is a mobile application for discovering and sharing mountains.

Users can view mountain information, add their own mountains, and save mountains from other users to their favorites.

## 2. User Access & Permissions

### Guest (Not Authenticated)

Guests can:

- Open the application
- Register
- Log in

### Authenticated User

Logged-in users can:

- View all mountains
- Open mountain details
- Add mountains
- Edit their own mountains
- Delete their own mountains
- Add mountains to favorites
- Remove mountains from favorites
- View their favorites
- View their own mountains
- Access their profile
- View information screen
- Log out

## 3. Authentication & Session Handling

### Authentication Flow

1. The application starts and checks the saved authentication state.
2. If the user is authenticated, the main application is shown.
3. If there is no active session, the Login and Register screens are shown.
4. After successful login or registration, the user is taken to the main application.
5. When the user logs out, the session is removed and the authentication screens are shown again.

### Session Persistence

The authentication session is stored securely on the device using Expo SecureStore.

User authentication and application data are handled through the Supabase REST API.

When the application is restarted, the saved session is loaded from SecureStore. If the session is still valid, the user remains logged in.

## 5. List → Details Flow

### List / Overview Screen

The **All Mountains** screen displays a list of available mountains.

Users can scroll through the list and select a mountain to view more information.

### List Actions

Users can swipe a mountain item to reveal actions.

If the mountain belongs to the current user:

- **Edit** — allows the user to edit the mountain.
- **Delete** — allows the user to delete the mountain.

If the mountain belongs to another user:

- **Favorites** — allows the user to add the mountain to favorites.

These actions can be used directly from the list without opening the Details screen.

### Details Screen

When a mountain is selected, the application navigates to the **Details** screen.

The mountain ID is passed through the route parameters and is used to load and display the selected mountain's information.

If the mountain belongs to the current user, the Details screen provides:

- **Edit**
- **Delete**

If the mountain belongs to another user, the Details screen provides:

- **Add to Favorites**

## 6. Data Source & Backend

### Backend

The application uses **Supabase** as the backend.

The **Supabase REST API** is used to communicate with the backend and manage application data.

### Database

Mountain, user and favorites data are stored in the Supabase database.

### Storage

**Supabase Storage** is used to store mountain images.

## 7. Data Operations (CRUD)

### Create

Authenticated users can create new mountains.

Users can also add mountains to their favorites.

### Read

Mountain data is loaded from the Supabase REST API and displayed in:

- All Mountains
- Details
- My Mountains
- My Favorites
- Home

### Update

Users can edit the mountains they have created.

### Delete

Users can delete the mountains they have created.

Users can also remove mountains from their favorites.

## 8. Forms & Validation

The application uses `react-hook-form` for form handling and validation.

### Login Form

The Login form contains:

- Email
- Password

Validation includes:

- Email is required and must have a valid format.
- Password is required and must contain at least 6 characters.

### Register Form

The Register form contains:

- Full Name
- Email
- Password
- Confirm Password

Validation includes:

- Full Name is required and must contain at least 2 characters.
- Email is required and must have a valid format.
- Password is required and must contain at least 6 characters.
- Confirm Password is required and must match the password.

### Add / Edit Mountain Form

The mountain form contains:

- Mountain Name
- Description
- Location
- Elevation
- Difficulty
- Image

Users can add an image by selecting one from the gallery or by taking a new photo with the device camera.

Validation includes:

- Mountain Name, Description and Location are required.
- Elevation is required, must contain only numbers and must be greater than 0.
- Difficulty is required and can be Easy, Medium or Hard.

The form also supports selecting a location from the map or using the current device location.

## 9. Native Device Features

The application uses native device features to improve the mountain creation experience.

### Camera

Users can take a new photo with the device camera and use it as a mountain image.

### Gallery

Users can also select an existing image from the device gallery.

### Location

Users can use the current device location when adding a mountain.

The application also provides a map where users can select the mountain location manually.

## 10. Typical User Flow

1. The user opens the application.
2. The user registers or logs in.
3. After successful authentication, the user is taken to the **Home** screen.
4. The Home screen shows a map with nearby mountains and a selection of recommended mountains.
5. The user can open the **All Mountains** screen to view all available mountains.
6. From the mountain list, the user can swipe a mountain to add it to favorites or access actions such as Edit and Delete for their own mountains.
7. The user can open the **Details** screen to view more information about a mountain.
8. The user can create a new mountain with an image and location.
9. The user can edit or delete their own mountains.
10. The user can view and manage their favorite or added mountains from the **Profile** section.
11. The user can log out from their profile.

## 11. Error & Edge Case Handling

The application handles common errors and edge cases to provide clear feedback to the user.

### Authentication Errors

Invalid login credentials and registration errors are displayed to the user.

### Form Validation

Required fields and invalid values are validated before submitting a form.

Validation errors are displayed next to the corresponding fields.

### Backend Errors

Errors while loading, creating, updating or deleting data are handled and displayed to the user.

### Loading States

Loading indicators are displayed while data or actions are being processed.

### Location Errors

If the application cannot access the current device location, an error message is displayed to the user.