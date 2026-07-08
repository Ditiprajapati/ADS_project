#ifndef LINKEDLIST_H
#define LINKEDLIST_H

#include "Flight.h"
#include "User.h"

// Flight Linked List Function Declarations
void insertFlight(Flight*& head, int id, std::string dest, std::string time, int price);
void displayFlights(Flight* head);
Flight* searchFlightById(Flight* head, int id);

// User Linked List Function Declarations
void insertUser(User*& head, int id, std::string name);
void displayUsers(User* head);
User* searchUserById(User* head, int id);

#endif