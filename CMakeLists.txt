cmake_minimum_required(VERSION 3.10)
project(FlightBookingPortal)

set(CMAKE_CXX_STANDARD 17)

include_directories(include)

add_executable(FlightBookingPortal
    src/main.cpp
    src/Flight.cpp
    src/User.cpp
    src/DataHandler.cpp
    src/Admin.cpp
    src/LinkedList.cpp
    src/Sorting.cpp  # Added this line
)