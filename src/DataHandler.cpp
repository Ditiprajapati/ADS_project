#include "DataHandler.h"
#include "LinkedList.h"
#include <fstream>
#include <sstream>

void loadFlights(Flight*& head) {
    std::ifstream file("D:/FlightBookingPortal/data/flights.txt");  // Absolute path
    if (!file) {
        throw std::runtime_error("Cannot open flights.txt");  // Throw exception if file fails
    }
    std::string line;
    while (std::getline(file, line)) {
        std::stringstream ss(line);
        int id, price;
        std::string dest, time;
        char comma;
        ss >> id >> comma >> dest >> comma >> time >> comma >> price;
        insertFlight(head, id, dest, time, price);
    }
}

void saveFlights(Flight* head) {
    std::ofstream file("data/flights.txt");
    Flight* temp = head;
    while (temp) {
        file << temp->id << "," << temp->destination << "," << temp->time << "," << temp->price << "\n";
        temp = temp->next;
    }
}

// Similar for users (loadUsers, saveUsers) - implement analogously
void loadUsers(User*& head) { /* Similar to loadFlights */ }
void saveUsers(User* head) { /* Similar to saveFlights */ }