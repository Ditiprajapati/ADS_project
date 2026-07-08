#ifndef QUEUE_H
#define QUEUE_H

#include <string>

struct QueueNode {
    std::string request;
    QueueNode* next;
};

class Queue {
private:
    QueueNode* front;
    QueueNode* rear;
public:
    Queue() : front(nullptr), rear(nullptr) {}
    void enqueue(std::string request) {
        QueueNode* newNode = new QueueNode{request, nullptr};
        if (!rear) {
            front = rear = newNode;
        } else {
            rear->next = newNode;
            rear = newNode;
        }
    }
    std::string dequeue() {
        if (!front) return "";
        std::string request = front->request;
        QueueNode* temp = front;
        front = front->next;
        if (!front) rear = nullptr;
        delete temp;
        return request;
    }
    bool isEmpty() {
        return front == nullptr;
    }
};

#endif