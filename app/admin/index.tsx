import { useEffect, useState } from "react";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import {
  DateCalendar,
  PickersDay,
  type PickersDayProps,
} from "@mui/x-date-pickers";
import dayjs, { type Dayjs } from "dayjs";
import { Badge, Button } from "@mui/material";
import { fetchAdminRooms, fetchAdminBookings } from "~/api/admin";

export function AdminDashboard() {
  const [rooms, setRooms] = useState<any[]>([]);
  const [bookings, setBookings] = useState<any[]>([]);
  const [activeRoom, setActiveRoom] = useState<any | null>(null);
  const [currentMonth, setCurrentMonth] = useState<Dayjs>(dayjs());
  const [bookedDates, setBookedDates] = useState<Set<string>>(new Set());

  // Fetch mock data
  useEffect(() => {
    fetchAdminRooms().then(setRooms);
    fetchAdminBookings().then(setBookings);
  }, []);

  // Recompute booked dates whenever month or bookings change
  useEffect(() => {
    const startOfMonth = currentMonth.startOf("month");
    const endOfMonth = currentMonth.endOf("month");

    const dates = new Set(
      bookings.flatMap((b) => {
        const checkIn = dayjs(b.checkIn);
        const checkOut = dayjs(b.checkOut);
        const result: string[] = [];
        for (
          let d = checkIn;
          d.isBefore(checkOut) || d.isSame(checkOut, "day");
          d = d.add(1, "day")
        ) {
          if (
            d.isBetween(
              startOfMonth.subtract(1, "day"),
              endOfMonth.add(1, "day"),
              "day"
            )
          ) {
            result.push(d.format("YYYY-MM-DD"));
          }
        }
        return result;
      })
    );

    setBookedDates(dates);
  }, [currentMonth, bookings]);

  const CustomDay = (props: PickersDayProps<Dayjs>) => {
    const { day, ...other } = props;
    const dayStr = day.format("YYYY-MM-DD");
    const isBooked = bookedDates.has(dayStr);

    return (
      <Badge
        overlap="circular"
        color={isBooked ? "error" : "success"}
        variant="dot"
      >
        <PickersDay {...other} day={day} />
      </Badge>
    );
  };

  const upcomingBookingsThisMonth = bookings.filter((b) => {
    const checkIn = dayjs(b.checkIn);
    const checkOut = dayjs(b.checkOut);
    return (
      checkIn.isBefore(currentMonth.endOf("month").add(1, "day")) &&
      checkOut.isAfter(currentMonth.startOf("month").subtract(1, "day"))
    );
  });

  return (
    <main style={{ margin: "0 auto" }}>
      {/* Header */}
      <div className="shadow-2xl bg-zinc-800">
        <div className="px-4 py-4 max-w-7xl mx-auto">
          <h1 className="text-xl font-bold tracking-tight text-zinc-200">
            Sunny Beach Hotel Admin
          </h1>
        </div>
      </div>

      <div className="max-w-3xl mx-auto gap-16 flex flex-col mt-8 mb-16">
        {/* Calendar */}
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <DateCalendar
            slots={{ day: CustomDay }}
            onMonthChange={(newMonth) => setCurrentMonth(newMonth)}
          />
        </LocalizationProvider>

        {/* Rooms Status */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Room Status</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {rooms.map((room) => {
              // Determine if room has any booking in the currently displayed month
              const hasBookingThisMonth = room.bookings.some(
                (b: any) =>
                  dayjs(b.checkIn).isBefore(
                    currentMonth.endOf("month").add(1, "day")
                  ) &&
                  dayjs(b.checkOut).isAfter(
                    currentMonth.startOf("month").subtract(1, "day")
                  )
              );

              // Determine room status dynamically
              const dynamicStatus =
                room.status === "Maintenance"
                  ? "Maintenance"
                  : hasBookingThisMonth
                    ? "Occupied"
                    : "Available";

              return (
                <div
                  key={room.id}
                  className="border rounded-lg p-4 cursor-pointer hover:bg-zinc-50 relative"
                  onClick={() => setActiveRoom(room)}
                >
                  <p className="font-semibold text-lg">
                    Room {room.roomNumber} — {room.type}
                  </p>
                  <p
                    className={`text-sm mt-1 ${
                      dynamicStatus === "Occupied"
                        ? "text-red-500"
                        : dynamicStatus === "Available"
                          ? "text-green-600"
                          : "text-amber-600"
                    }`}
                  >
                    {dynamicStatus}
                  </p>
                  {room.bookings.length > 0 && hasBookingThisMonth && (
                    <p className="text-xs mt-2 text-zinc-600">
                      Current guest: {room.bookings[0].guest}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Upcoming Bookings */}
        <div>
          <h2 className="text-xl font-semibold mb-3">Upcoming Bookings</h2>
          <div className="space-y-3">
            {upcomingBookingsThisMonth.map((b) => (
              <div
                key={b.id}
                className="border p-3 rounded-lg bg-white shadow-sm"
              >
                <p className="font-medium">{b.guest}</p>
                <p className="text-sm text-zinc-600">Room {b.roomNumber}</p>
                <p className="text-sm text-zinc-600">
                  Check in/out: {b.checkIn} → {b.checkOut}
                </p>
              </div>
            ))}
            {upcomingBookingsThisMonth.length === 0 && (
              <p className="text-sm text-zinc-500">No bookings this month</p>
            )}
          </div>
        </div>

        {/* Room History Sidebar */}
        {activeRoom && (
          <div className="fixed top-0 right-0 w-80 h-full bg-white shadow-xl p-5 overflow-y-auto">
            <button
              className="mb-4 text-sm text-red-500 underline"
              onClick={() => setActiveRoom(null)}
            >
              Close
            </button>
            <h3 className="text-xl font-semibold mb-2">
              Room {activeRoom.roomNumber} History
            </h3>
            <div className="space-y-3">
              {activeRoom.history.map((h: any, idx: number) => (
                <div key={idx} className="border p-3 rounded-lg">
                  <p className="font-medium">{h.action}</p>
                  <p className="text-sm text-zinc-600">{h.by}</p>
                  <p className="text-xs text-zinc-400">{h.date}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
