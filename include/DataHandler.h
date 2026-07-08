#ifndef DATAHANDLER_H
#define DATAHANDLER_H

#include "Flight.h"
#include "User.h"
#include <string>

void loadFlights(Flight*& head);
void saveFlights(Flight* head);
void loadUsers(User*& head);
void saveUsers(User* head);

#endif