import React from "react";
import { Box, Divider } from "@mui/material";
import dayjs from "dayjs";

type Props = {
  guest: any;
  room: any;
  checkIn: string;
  checkOut: string;
  payment: any;
};

export function Confirmation({
  guest,
  room,
  checkIn,
  checkOut,
  payment,
}: Props) {
  const nights = dayjs(checkOut).diff(dayjs(checkIn), "day");
  const total = nights * room.pricePerNight;

  return (
    <Box display="flex" flexDirection="column" width={400}>
      {/* Guest Details */}
      <p className="text-sm text-zinc-600 uppercase font-extralight tracking-widest mb-2">
        Guest details
      </p>

      <div className="text-zinc-800 text-sm space-y-2">
        <p>
          <span className="font-bold">Name:</span> {guest.fullName}
        </p>
        <p>
          <span className="font-bold">Email:</span> {guest.email}
        </p>
        <p>
          <span className="font-bold">Phone:</span> {guest.phone}
        </p>
      </div>

      {/* Room and Stay */}
      <p className="text-sm text-zinc-600 uppercase font-extralight tracking-widest mt-8 mb-2">
        Room & stay
      </p>

      <div className="text-zinc-800 text-sm space-y-2">
        <p>
          <span className="font-bold">Room:</span> {room.roomNumber} (
          {room.type})
        </p>

        <p>
          <span className="font-bold">Dates:</span>{" "}
          {dayjs(checkIn).format("ddd, DD MMM")} →{" "}
          {dayjs(checkOut).format("ddd, DD MMM")}
        </p>

        <p>
          <span className="font-bold">Nights:</span> {nights}
        </p>
        <p>
          <span className="font-bold">Price/Night:</span> ${room.pricePerNight}
        </p>

        <p className="pt-1 text-md font-semibold text-zinc-900">
          Total: ${total}
        </p>
      </div>

      {/* Payment Details */}
      <p className="text-sm text-zinc-600 uppercase font-extralight tracking-widest mt-8 mb-2">
        Payment
      </p>

      <div className="text-zinc-800 text-sm space-y-2">
        <p>
          <span className="font-bold">Card:</span> **** **** ****{" "}
          {payment.cardNumber.slice(-4)}
        </p>
        <p>
          <span className="font-bold">Name on Card:</span> {payment.cardName}
        </p>
      </div>

      <Divider className="h-8 mb-4" />
      <p className="pt-4 text-md font-semibold text-zinc-900">
        Status: Payment successful
      </p>
      <p className="pt-1 text-md font-semibold text-zinc-900">
        Total paid: ${total}
      </p>
    </Box>
  );
}
