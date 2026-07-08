# Flight Booking Portal

## Project Description
A console-based simulation of a flight booking website using C++. Implements linked lists, stacks, queues, sorting, and BSTs for data management. Features include flight search, booking, and admin tools.

## Data Structures Used
- **Linked List**: For flight/user lists.
- **Stack**: For undo operations in bookings.
- **Queue**: For reservation waitlists.
- **Sorting**: Bubble sort for ordering flights.
- **BST**: For efficient flight searches by ID.

## Setup
1. Install VS Code with C/C++ and CMake Tools extensions.
2. Run `cmake -S . -B build` then `cmake --build build`.
3. Run `./build/FlightBookingPortal`.

## Features
- User login/registration.
- Search/book flights.
- Check status.
- Admin panel.

## Sample Data
Add to `data/flights.txt`: 101,New York,10:00,500