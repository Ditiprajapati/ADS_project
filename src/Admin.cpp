#include "Flight.h"
#include "LinkedList.h"
#include <iostream>

// Add a new flight
void addFlight(Flight*& head, int id, std::string dest, std::string time, int price) {
    insertFlight(head, id, dest, time, price);
    std::cout << "Flight added!\n";
}