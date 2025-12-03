import type { Room } from "~/types";


// ~/api/admin.ts
export const ROOMS_KEY = "roomsDB_demo";

const initialRoomsDB: Room[] = [
  {
    roomId: 101,
    roomNumber: "101",
    type: "Single",
    pricePerNight: 100,
    bookings: [],
    history:[],
    status: 'Available',
    image:
      "https://www.hotelmonterey.co.jp/upload_file/monhtyo/stay/sng_600_001.jpg",
  },
  {
    roomId: 102,
    roomNumber: "102",
    type: "Single",
    pricePerNight: 100,
    bookings: [],
    history:[],
    status: 'Available',
    image:
      "https://www.hotelmonterey.co.jp/upload_file/monhtyo/stay/sng_600_001.jpg",
  },
  {
    roomId: 201,
    roomNumber: "201",
    type: "Double",
    pricePerNight: 150,
    bookings: [{ checkIn: "2025-12-02", checkOut: "2025-12-04", guest: "John Doe" }],
    history: [{ action: "Booked", by: "John Doe", date: "2025-12-01" }],
    status: "Occupied",
    image:
      "https://djmzubtjl6upi.cloudfront.net/wp-content/uploads/sites/3/2017/12/Deluxe-Double-Guestroom2.jpg",
  },
  {
    roomId: 202,
    roomNumber: "202",
    type: "Double",
    pricePerNight: 150,
    bookings: [],
    history:[],
    status: 'Available',
    image:
      "https://djmzubtjl6upi.cloudfront.net/wp-content/uploads/sites/3/2017/12/Deluxe-Double-Guestroom2.jpg",
  },
  {
    roomId: 301,
    roomNumber: "301",
    type: "Suite",
    pricePerNight: 250,
    bookings: [],
    history:[],
    status: 'Available',
    image:
      "https://dq5r178u4t83b.cloudfront.net/wp-content/uploads/sites/125/2020/06/15182916/Sofitel-Dubai-Wafi-Luxury-Room-Bedroom-Skyline-View-Image1_WEB.jpg",
  },
  {
    roomId: 302,
    roomNumber: "302",
    type: "Suite",
    pricePerNight: 400,
    bookings: [],
    history:[],
    status: 'Available',
    image:
      "https://www.exoticadubai.tajhotels.com/wp-content/uploads/sites/470/2025/08/Grand-Luxury-Suite-Sea-View-With-Open-Jacuzzi-5-2000x1000.jpg",
  },
];

export function getRoomsFromStorage(): Room[] {
  if (typeof window === "undefined") return initialRoomsDB;

  const data = localStorage.getItem(ROOMS_KEY);
  if (!data || data==='null') {
    // First time: save initial DB
    localStorage.setItem(ROOMS_KEY, JSON.stringify(initialRoomsDB));
    return initialRoomsDB;
  }

  // Return the parsed DB from localStorage
  return JSON.parse(data);
}


// Save DB to localStorage
export function saveRoomsToStorage(rooms: Room[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(ROOMS_KEY, JSON.stringify(rooms));
}

// Get current DB
export function getRoomsDB(): Room[] {
  return getRoomsFromStorage();
}

// When page loads, initialize
export const roomsDB: Room[] = getRoomsDB();

