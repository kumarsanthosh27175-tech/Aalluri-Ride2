# Agency Ride – Rural Transportation Website

A responsive frontend prototype for a rural transportation booking platform. Built with **HTML, CSS and vanilla JavaScript**.

## Features

- Premium black + orange interface
- Responsive desktop, tablet and mobile layout
- English / Telugu interface toggle
- Passenger booking: shared seats and full vehicle reservations
- Vehicle types: Jeep, Car, Auto and Van
- Route, date, time, passenger and payment selection
- Fare estimate preview (illustrative only)
- Booking confirmation and booking history
- Cancel upcoming demo bookings
- Driver registration and driver list
- Admin dashboard with booking status management
- CSV export of demo bookings
- LocalStorage persistence in the current browser

## Project structure

```text
agency-ride/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Run in VS Code

1. Install [Visual Studio Code](https://code.visualstudio.com/).
2. Create a folder named `agency-ride`.
3. Put the four project files inside the folder.
4. Open the folder in VS Code.
5. Open `index.html` in a browser, or install the **Live Server** extension.
6. Right-click `index.html` and choose **Open with Live Server**.

No npm install or build command is required.

## How to test

1. Open the **Book a ride** page.
2. Select **Seat booking** or **Full vehicle**.
3. Enter pickup, destination, date, time, vehicle and passenger details.
4. Select Cash or Online demo payment and confirm.
5. Open **My bookings** to view or cancel the demo booking.
6. Open **Driver hub** to register a demo driver.
7. Open **Admin panel** to update booking status or export booking records as CSV.
8. Use the language button in the top bar to switch English / Telugu.

## Important limitations

This project is a **frontend-only demonstration**. LocalStorage data is saved only in the current browser and is not shared with other users or devices.

Before launching for real passengers, connect a secure backend and database. A production system also needs:
- Secure authentication and role-based access for passengers, drivers and admins
- Server-side booking validation and seat inventory locking to prevent double booking
- Verified driver and vehicle documents
- Real payment gateway integration (never collect card/UPI credentials in this demo)
- Notifications, support workflows and audit logs
- Privacy policy, terms, data protection and operational safety processes
- Trusted map/geocoding and route-distance services if live maps are required

The Admin panel in this prototype is not protected by a login. Do not enter real personal or payment information.
