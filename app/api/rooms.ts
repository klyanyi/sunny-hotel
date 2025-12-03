// ~/api/rooms.ts
import { getRoomsFromStorage, ROOMS_KEY, saveRoomsToStorage } from "~/data/rooms";
import type { Room } from "~/types";

export async function fetchRooms(): Promise<
  Pick<Room, "roomId" | "roomNumber" | "type" | "pricePerNight" | "bookings" | "image">[]
> {
  const currentRooms = getRoomsFromStorage(); // get latest from localStorage
  return currentRooms.map(({ roomId, roomNumber, type, pricePerNight, bookings, image }) => ({
    roomId,
    roomNumber,
    type,
    pricePerNight,
    bookings,
    image,
  }));
}

// Booking a room (updates the central DB)

// Booking function
export function bookRoom(
  roomId: number,
  checkIn: string,
  checkOut: string,
  guest: string
) {
  const rooms = getRoomsFromStorage();
  const room = rooms.find((r) => r.roomId === roomId);
  if (!room) return false;

  room.bookings.push({ checkIn, checkOut, guest });
  room.status = "Occupied";
  room.history.push({ action: "Booked", by: guest, date: new Date().toISOString() });

  saveRoomsToStorage(rooms);
  return true;
}



export function subscribeToRoomChanges(callback: (rooms: Room[]) => void) {
  // Listen for changes to ROOMS_KEY in other tabs
  window.addEventListener("storage", (event) => {
    if (event.key === ROOMS_KEY && event.newValue) {
      const updatedRooms: Room[] = JSON.parse(event.newValue);
      callback(updatedRooms);
    }
  });
}