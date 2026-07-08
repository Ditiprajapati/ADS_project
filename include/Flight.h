#ifndef FLIGHT_H
#define FLIGHT_H

#include <string>

struct Flight {
    int id;
    std::string destination;
    std::string time;
    int price;
    int availableSeats = 50;  // Default seats
    Flight* next;  // For linked list
};

// Function declarations (added for Flight.cpp functions)
void bookSeat(Flight* flight);
void displayStatus(Flight* flight);

#endif