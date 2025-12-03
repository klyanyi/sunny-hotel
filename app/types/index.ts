export type Booking = { checkIn: string; checkOut: string; guest?: string };
export type RoomType = "Single" | "Double" | "Suite";
export type Room = {
  roomId: number;
  roomNumber: string;
  type: RoomType;
  pricePerNight: number;
  image: string;
  bookings: Booking[];
  history: { action: string; by: string; date: string }[];
  status: "Available" | "Occupied" | "Maintenance";
};