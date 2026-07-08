#include "User.h"
#include "LinkedList.h"
#include <iostream>

// Example: Register a new user
void registerUser(User*& head, int id, std::string name) {
    insertUser(head, id, name);
    std::cout << "User registered!\n";
}