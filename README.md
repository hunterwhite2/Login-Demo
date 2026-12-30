# Login System

A single-file login and sign-up interface built with plain HTML, CSS and JavaScript. No frameworks, no build step.

## Features

- Sign in and account creation with form validation
- Password strength meter, show/hide toggle and Caps Lock warning
- Four languages: English (default), Portuguese (Brazil), Russian and Spanish
- Light and dark themes
- Settings menu (language, dark theme, reduce motion), before and after signing in
- Rotating headlines on desktop
- Loading skeleton and side menu after signing in
- Responsive layout

## Running it

Open "login.html" in your browser.

## Security notice

This is a front-end demo. Accounts live only in your browser's `localStorage`, with passwords hashed using PBKDF2 where the Web Crypto API is available. Anyone can bypass the login through the developer tools, so do not use it to protect real data. A real product needs server-side authentication.
