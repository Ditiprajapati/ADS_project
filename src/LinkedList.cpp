#include "LinkedList.h"
#include <iostream>

// Flight Linked List Functions
void insertFlight(Flight*& head, int id, std::string dest, std::string time, int price) {
    Flight* newFlight = new Flight{id, dest, time, price, 50, nullptr};
    if (!head) {
        head = newFlight;
    } else {
        Flight* temp = head;
        while (temp->next) temp = temp->next;
        temp->next = newFlight;
    }
}

void displayFlights(Flight* head) {
    Flight* temp = head;
    while (temp) {
        std::cout << "ID: " << temp->id << ", Dest: " << temp->destination << ", Time: " << temp->time << ", Price: " << temp->price << ", Seats: " << temp->availableSeats << "\n";
        temp = temp->next;
    }
}

Flight* searchFlightById(Flight* head, int id) {
    Flight* temp = head;
    while (temp) {
        if (temp->id == id) return temp;
        temp = temp->next;
    }
    return nullptr;
}

// User Linked List Functions
void insertUser(User*& head, int id, std::string name) {
    User* newUser = new User{id, name, nullptr};
    if (!head) {
        head = newUser;
    } else {
        User* temp = head;
        while (temp->next) temp = temp->next;
        temp->next = newUser;
    }
}

void displayUsers(User* head) {
    User* temp = head;
    while (temp) {
        std::cout << "ID: " << temp->id << ", Name: " << temp->name << "\n";
        temp = temp->next;
    }
}

User* searchUserById(User* head, int id) {
    User* temp = head;
    while (temp) {
        if (temp->id == id) return temp;
        temp = temp->next;
    }
    return nullptr;
}