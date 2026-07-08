#include "Sorting.h"

// Bubble sort flights by price (ascending)
void bubbleSortFlights(Flight*& head) {
    if (!head) return;
    bool swapped;
    do {
        swapped = false;
        Flight* current = head;
        while (current->next) {
            if (current->price > current->next->price) {
                // Swap data (simple swap for linked list)
                std::swap(current->id, current->next->id);
                std::swap(current->destination, current->next->destination);
                std::swap(current->time, current->next->time);
                std::swap(current->price, current->next->price);
                std::swap(current->availableSeats, current->next->availableSeats);
                swapped = true;
            }
            current = current->next;
        }
    } while (swapped);
}