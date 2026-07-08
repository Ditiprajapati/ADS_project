#include "Flight.h"
#include "LinkedList.h"
#include "Sorting.h"
#include "BST.h"
#include <iostream>

// Example: Book a seat (decrement availableSeats)
void bookSeat(Flight* flight) {
    if (flight->availableSeats > 0) {
        flight->availableSeats--;
        std::cout << "Seat booked!\n";
    } else {
        std::cout << "No seats available.\n";
    }
}

// Display flight status
void displayStatus(Flight* flight) {
    std::cout << "Flight " << flight->id << " to " << flight->destination << " at " << flight->time << " - Seats: " << flight->availableSeats << "\n";
}