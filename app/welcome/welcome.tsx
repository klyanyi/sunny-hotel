import React, { useState, useEffect } from "react";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import {
  DateCalendar,
  PickersDay,
  type PickersDayProps,
} from "@mui/x-date-pickers";
import dayjs, { type Dayjs } from "dayjs";
import isBetween from "dayjs/plugin/isBetween";
import Button from "@mui/material/Button";
import { Badge, Dialog } from "@mui/material";
import type { Room, RoomType } from "~/types";
import { fetchRooms, subscribeToRoomChanges } from "~/api/rooms";

dayjs.extend(isBetween);

export function Welcome() {
  const [rangeStart, setRangeStart] = useState<Dayjs | null>(null);
  const [rangeEnd, setRangeEnd] = useState<Dayjs | null>(null);
  const [roomType, setRoomType] = useState<RoomType | "">("");
  const [showAvailableOnly, setShowAvailableOnly] = useState(false);

  const [open, setOpen] = useState(false);

  const [roomsData, setRoomsData] = useState<
    (Room & { isAvailable?: boolean })[]
  >([]);
  const [searchList, setSearchList] = useState<
    (Room & { isAvailable?: boolean })[]
  >([]);

  useEffect(() => {
    // mock api call
    fetchRooms().then((rooms) => {
      setRoomsData(rooms);
      setSearchList(rooms);
    });

    //     const initialRooms = getRoomsFromStorage();
    // setRooms(initialRooms);

    // Subscribe to changes from other tabs
    subscribeToRoomChanges((updatedRooms) => {
      setRoomsData(updatedRooms);
    });
  }, []);

  useEffect(() => {
    if (!roomsData.length) return;

    let list = roomsData;

    // Step 1: Filter by room type if selected
    if (roomType) {
      list = list.filter((room) => room.type === roomType);
    }

    // Step 2: If range selected and showAvailableOnly, filter out booked rooms
    if (rangeStart && rangeEnd && showAvailableOnly) {
      list = list.filter((room) => {
        const hasOverlap = room.bookings.some((b) => {
          const checkIn = dayjs(b.checkIn);
          const checkOut = dayjs(b.checkOut);
          return !(
            rangeEnd.isBefore(checkIn, "day") ||
            rangeStart.isAfter(checkOut.subtract(1, "day"), "day")
          );
        });
        return !hasOverlap;
      });
    }

    // Add isAvailable flag for styling
    const finalList = list.map((room) => {
      const hasOverlap =
        rangeStart && rangeEnd
          ? room.bookings.some((b) => {
              const checkIn = dayjs(b.checkIn);
              const checkOut = dayjs(b.checkOut);
              return !(
                rangeEnd.isBefore(checkIn, "day") ||
                rangeStart.isAfter(checkOut.subtract(1, "day"), "day")
              );
            })
          : false;
      return { ...room, isAvailable: !hasOverlap };
    });

    setSearchList(finalList);
  }, [roomsData, roomType, rangeStart, rangeEnd, showAvailableOnly]);

  // Handle click on calendar day for range selection
  const handleDayClick = (day: Dayjs) => {
    if (!rangeStart || (rangeStart && rangeEnd)) {
      setRangeStart(day);
      setRangeEnd(null);
    } else if (rangeStart && !rangeEnd) {
      if (day.isBefore(rangeStart)) {
        setRangeEnd(rangeStart);
        setRangeStart(day);
      } else {
        setRangeEnd(day);
      }
    }
  };

  // Custom day renderer for selected room
  const CustomDay = (props: PickersDayProps<Dayjs>) => {
    const { day, ...other } = props;

    const isBooked = roomsData.some((room) =>
      room.bookings.some((b) =>
        day.isBetween(dayjs(b.checkIn), dayjs(b.checkOut), null, "[]")
      )
    );

    const selected =
      rangeStart && rangeEnd && day.isBetween(rangeStart, rangeEnd, null, "[]");

    const isStartOrEnd =
      day.isSame(rangeStart, "day") || day.isSame(rangeEnd, "day");

    return (
      <Badge
        overlap="circular"
        color={isBooked ? "error" : "default"}
        variant={isBooked ? "dot" : "standard"}
      >
        <PickersDay
          {...other}
          day={day}
          sx={{
            backgroundColor: selected ? "#8cf" : undefined,
            border: isStartOrEnd ? "2px solid #00f" : undefined,
            color: isBooked || selected ? "#000" : undefined,
          }}
          onClick={() => handleDayClick(day)}
        />
      </Badge>
    );
  };

  const isRoomBookedForSelectedRange = (room: Room) => {
    if (!rangeStart || !rangeEnd) return false;

    return room.bookings.some((b) => {
      const checkIn = dayjs(b.checkIn);
      const checkOut = dayjs(b.checkOut);
      return !(
        rangeEnd.isBefore(checkIn) ||
        rangeStart.isAfter(checkOut.subtract(1, "day"))
      );
    });
  };

  return (
    <main style={{ margin: "0 auto" }}>
      <div className="shadow-2xl">
        {/* Header */}
        <div className="px-4 py-4 max-w-6xl mx-auto">
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900">
            Sunny Beach Hotel
          </h1>
          <p className="text-md text-zinc-600 font-extralight">
            Experience the perfect seaside getaway.
          </p>
        </div>

        {/* Filters */}
        <div className="bg-zinc-800">
          <div className="max-w-3xl mx-auto flex flex-col sm:flex-row gap-3 px-4 py-4">
            {/* Check-in/Check-out */}
            <div className="flex-1">
              <p className="text-xs uppercase tracking-widest text-zinc-200 font-extralight mb-2">
                Check in - Check out
              </p>
              <button
                onClick={() => setOpen(true)}
                className="mt-1 w-full h-10 border border-zinc-300 rounded-md px-3 text-left text-zinc-100 text-base hover:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-400"
              >
                {rangeStart?.format("DD/MM/YYYY") || "DD/MM/YYYY"} -{" "}
                {rangeEnd?.format("DD/MM/YYYY") || "DD/MM/YYYY"}
              </button>
            </div>

            {/* Room Type */}
            <div className="flex-1">
              <p className="text-xs uppercase tracking-widest text-zinc-200 font-extralight mb-2">
                Room Type
              </p>
              <select
                value={roomType}
                onChange={(e) => setRoomType(e.target.value as RoomType)}
                className="mt-1 w-full h-10 border border-zinc-300 rounded-md px-3 text-left text-zinc-100 text-base hover:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-400"
              >
                <option value="">All Type</option>
                <option value="Single">Single</option>
                <option value="Double">Double</option>
                <option value="Suite">Suite</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <Dialog open={open} onClose={() => setOpen(false)}>
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <DateCalendar value={rangeStart} slots={{ day: CustomDay }} />
          <Button onClick={() => setOpen(false)}>OK</Button>
        </LocalizationProvider>
      </Dialog>

      <p className="text-xl font-extralight uppercase tracking-widest my-16 text-center">
        Choose Your Room
      </p>

      <div className="max-w-3xl mx-auto gap-16 flex flex-col mt-8 mb-16">
        <div className="flex items-center gap-2 justify-end">
          <label className="text-xs text-zinc-400">Show</label>
          <button
            onClick={() => setShowAvailableOnly((s) => !s)}
            className={`px-3 py-1 rounded-md text-xs ${
              showAvailableOnly
                ? "bg-blue-600 text-white"
                : "bg-zinc-700 text-zinc-200"
            }`}
          >
            {showAvailableOnly ? "Available only" : "All rooms"}
          </button>
        </div>

        {searchList.length ? (
          searchList.map((room) => {
            const isBooked = isRoomBookedForSelectedRange(room);

            const isAvailable = room.isAvailable ?? true;
            return (
              <div
                key={room.roomId}
                className={`relative bg-white rounded-lg shadow-md overflow-hidden flex flex-row transition-all duration-300
    ${isBooked ? " pointer-events-none" : "opacity-100"}`}
              >
                {isBooked && (
                  <div className="absolute top-3 right-3 bg-red-600 text-white text-xs font-semibold px-2 py-0.5 rounded-md z-10">
                    Booked
                  </div>
                )}
                {/* Room Image */}
                <img
                  src={room.image}
                  alt={`Room ${room.roomNumber}`}
                  className={`w-96 h-72 object-cover ${isBooked ? "opacity-40" : "opacity-100"}`}
                />

                {/* Room Info */}
                <div className="flex flex-col p-4 flex-1">
                  <div className="flex-1 flex flex-col">
                    <h3 className="text-lg font-semibold text-zinc-800">
                      Room {room.roomNumber} ({room.type})
                    </h3>
                    <p className="text-zinc-600 mt-1">
                      ${room.pricePerNight} / night
                    </p>
                    <p className="text-zinc-500 text-xs mt-1 font-light">
                      {rangeStart
                        ? `Check in: ${rangeStart?.format("DD MMM YYYY")}`
                        : ""}
                    </p>
                    <p className="text-zinc-500 text-xs mt-1 font-light">
                      {rangeEnd
                        ? `Check out: ${rangeEnd?.format("DD MMM YYYY")}`
                        : ""}
                    </p>
                    <p className="text-red-500 text-xs mt-1 font-light">
                      {isBooked &&
                        `This room is not available on ${dayjs(room.bookings[0].checkIn).format("DD MMM YYYY")} - ${dayjs(room.bookings[0].checkOut).format("DD MMM YYYY")}`}
                    </p>

                    {/* Reserve Button */}
                    <div className="mt-auto flex justify-end">
                      <Button
                        variant="contained"
                        color="primary"
                        disabled={!(rangeStart && rangeEnd) || isBooked}
                        onClick={() =>
                          window.open(
                            `/secure?roomId=${room.roomId}&checkIn=${rangeStart}&checkOut=${rangeEnd}`
                          )
                        }
                      >
                        Reserve
                      </Button>
                    </div>
                    <div className="text-right text-xs mt-2 font-light text-zinc-500">
                      {!rangeStart || !rangeEnd ? (
                        "Select dates to book"
                      ) : (
                        <>
                          Total: $
                          {dayjs(rangeEnd).diff(dayjs(rangeStart), "day") *
                            room.pricePerNight}{" "}
                          for {dayjs(rangeEnd).diff(dayjs(rangeStart), "day")}{" "}
                          night
                          {dayjs(rangeEnd).diff(dayjs(rangeStart), "day") > 1
                            ? "s"
                            : ""}
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <p className="col-span-full text-zinc-500">
            No rooms available for selected dates
          </p>
        )}
      </div>

      <footer className="bg-zinc-800 text-zinc-400 py-6 mt-12 font-light">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs">
            &copy; {new Date().getFullYear()} Sunny Beach Hotel. All rights
            reserved.
          </p>

          <div className="flex gap-4">
            <a href="#" className="hover:text-white text-xs">
              About
            </a>
            <a href="#" className="hover:text-white text-xs">
              Contact
            </a>
            <a href="#" className="hover:text-white text-xs">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white text-xs">
              Terms of Service
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
