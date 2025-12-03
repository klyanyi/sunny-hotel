import { bookRoom } from "./rooms";


// Mock API wrapper
export async function createBooking(
  roomId: number,
  checkIn: string,
  checkOut: string,
  guest: string
) {
  const success = bookRoom(roomId, checkIn, checkOut, guest);
  return Promise.resolve(success);
}