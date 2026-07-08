#include "Flight.h"
#include "User.h"
#include "DataHandler.h"
#include "LinkedList.h"
#include "Stack.h"
#include "Queue.h"
#include "Sorting.h"
#include "BST.h"
#include <iostream>
#include <stdexcept>  // For exceptions

int main() {
    try {
        std::cout << "App starting...\n";  // Debug: Should print first
        Flight* flightHead = nullptr;
        User* userHead = nullptr;
        BST flightBST;
        Stack undoStack;
        Queue waitlist;

        std::cout << "Loading flights...\n";  // Debug: Check file loading
        loadFlights(flightHead);
        std::cout << "Flights loaded. Loading users...\n";
        loadUsers(userHead);
        std::cout << "Users loaded. Building BST...\n";

        Flight* temp = flightHead;
        while (temp) {
            flightBST.insert(temp);
            temp = temp->next;
        }
        std::cout << "BST built. Entering menu...\n";  // If this prints, menu should appear

        int choice;
        do {
            std::cout << "\n--- Flight Booking Portal ---\n";
            std::cout << "1. Search Flights\n2. Book Flight\n3. Check Status\n4. Admin Panel\n5. Exit\n";
            std::cout << "Choice: ";
            std::cin >> choice;

            switch (choice) {
                case 1: {
                    int id;
                    std::cout << "Enter flight ID: ";
                    std::cin >> id;
                    Flight* f = flightBST.search(id);
                    if (f) {
                        std::cout << "Flight found: ID " << f->id << ", Dest " << f->destination << "\n";
                    } else {
                        std::cout << "Flight not found.\n";
                    }
                    break;
                }
                case 2: {
                    int id;
                    std::cout << "Enter flight ID to book: ";
                    std::cin >> id;
                    Flight* f = flightBST.search(id);
                    if (f) {
                        if (f->availableSeats > 0) {
                            f->availableSeats--;
                            undoStack.push("Booked " + std::to_string(id));
                            std::cout << "Seat booked!\n";
                        } else {
                            std::cout << "No seats available.\n";
                        }
                    } else {
                        std::cout << "Flight not found.\n";
                    }
                    break;
                }
                case 3: {
                    displayFlights(flightHead);
                    break;
                }
                case 4: {
    int adminChoice;
    do {
        std::cout << "\n--- Admin Panel ---\n";
        std::cout << "1. Add Flight\n2. Display Flights\n3. Back to Main Menu\n";
        std::cout << "Enter choice: ";
        std::cin >> adminChoice;

        if (adminChoice == 1) {
            int id, price;
            std::string dest, time;
            std::cout << "Enter Flight ID: "; std::cin >> id;
            std::cout << "Enter Destination: "; std::cin.ignore(); std::getline(std::cin, dest);
            std::cout << "Enter Time (e.g., 10:00): "; std::getline(std::cin, time);
            std::cout << "Enter Price: "; std::cin >> price;

            insertFlight(flightHead, id, dest, time, price);
            flightBST.insert(searchFlightById(flightHead, id)); // Insert the new flight into BST

            std::cout << "Flight added successfully!\n";

        } else if (adminChoice == 2) {
            displayFlights(flightHead);
        }
    } while (adminChoice != 3);
    break;
}

            }
        } while (choice != 5);

        std::cout << "Saving data...\n";  // Debug: Check saving
        saveFlights(flightHead);
        saveUsers(userHead);
        std::cout << "Data saved. Exiting...\n";  // Should print last
    } catch (const std::exception& e) {
        std::cout << "Exception caught: " << e.what() << "\n";  // Print error details
    } catch (...) {
        std::cout << "Unknown exception caught!\n";  // Catch-all
    }
    return 0;
}

