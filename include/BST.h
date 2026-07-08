#ifndef BST_H
#define BST_H

#include "Flight.h"

struct BSTNode {
    Flight* flight;
    BSTNode* left;
    BSTNode* right;
};

class BST {
private:
    BSTNode* root;
    void insertRecursive(BSTNode*& node, Flight* flight) {
        if (!node) {
            node = new BSTNode{flight, nullptr, nullptr};
            return;
        }
        if (flight->id < node->flight->id) {
            insertRecursive(node->left, flight);
        } else {
            insertRecursive(node->right, flight);
        }
    }
    Flight* searchRecursive(BSTNode* node, int id) {
        if (!node) return nullptr;
        if (node->flight->id == id) return node->flight;
        if (id < node->flight->id) return searchRecursive(node->left, id);
        return searchRecursive(node->right, id);
    }
public:
    BST() : root(nullptr) {}
    void insert(Flight* flight) {
        insertRecursive(root, flight);
    }
    Flight* search(int id) {
        return searchRecursive(root, id);
    }
};

#endif