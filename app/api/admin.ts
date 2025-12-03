// ~/api/admin.ts
import { roomsDB } from "~/data/rooms";

export async function fetchAdminRooms() {
  return Promise.resolve(roomsDB);
}

export async function fetchAdminBookings() {
  return Promise.resolve(
    roomsDB.flatMap((room) =>
      room.bookings.map((b) => ({
        roomNumber: room.roomNumber,
        type: room.type,
        guest: b.guest,
        checkIn: b.checkIn,
        checkOut: b.checkOut,
      }))
    )
  );
}
