# CampusHub T1 — Cross-platform architecture

Independent project for the T1 assignment. This demonstration belongs alongside the other five task repositories and the complete CampusHub project.

## Run locally

Install Node.js 20 or newer, then run

    npm install
    npm test
    npm start

Open http://localhost:3000.

## Demonstration

Open the app and move through the component and responsive-layout screens. Resize the window to see the layout adapt.

## Implementation

public/shared.js contains reusable UI components. public/navigation.js handles page bounds. public/style.css provides responsive styling. capacitor.config.json configures the native wrapper.

## Build

Run npm run build to create dist/. Run npm run start:production to serve the built assets with the task server.

## Scope and limitations

The Android workflow builds a debug APK. Native builds require the Android SDK and JDK 21.

GitHub Actions runs the tests and build on pushes. The source is independent of the other task repositories.
