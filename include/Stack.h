#ifndef STACK_H
#define STACK_H

#include <string>

struct StackNode {
    std::string action;
    StackNode* next;
};

class Stack {
private:
    StackNode* top;
public:
    Stack() : top(nullptr) {}
    void push(std::string action) {
        StackNode* newNode = new StackNode{action, top};
        top = newNode;
    }
    std::string pop() {
        if (!top) return "";
        std::string action = top->action;
        StackNode* temp = top;
        top = top->next;
        delete temp;
        return action;
    }
    bool isEmpty() {
        return top == nullptr;
    }
};

#endif