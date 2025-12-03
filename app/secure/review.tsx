import React, { useEffect, useState } from "react";
import dayjs from "dayjs";
import { Box, Button, TextField } from "@mui/material";

export default function ReviewPayment({
  guest,
  room,
  checkIn,
  checkOut,
  formik,
  onConfirm,
}: any) {
  const [isDisabled, setIsDisabled] = useState(true);

  const nights = Math.max(1, dayjs(checkOut).diff(dayjs(checkIn), "day"));

  const total = nights * room.pricePerNight;

  useEffect(() => {
    const payment = formik.values.payment;
    const errors = formik.errors.payment || {};
    const dirty = Object.keys(payment).some((key) => payment[key]);
    const isValid = Object.keys(errors).length === 0;
    setIsDisabled(!(dirty && isValid));
  }, [formik.values.payment, formik.errors.payment]);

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

      {/* Booking Details */}
      <p className="text-sm text-zinc-600 uppercase font-extralight tracking-widest mt-8 mb-2">
        Booking details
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
      </div>

      {/* Price Summary */}
      <div className="mt-6 border-t border-zinc-200 pt-8">
        <p className="text-sm text-zinc-600 uppercase font-extralight tracking-widest mb-2">
          Price summary
        </p>

        <div className="text-zinc-800 text-sm space-y-2">
          <p>
            {nights} night(s) × ${room.pricePerNight}
          </p>

          <p className="text-lg font-semibold text-zinc-800 my-4">
            Total amount due: ${total}
          </p>
        </div>
      </div>

      {/* Payment Details */}
      <p className="text-sm text-zinc-600 uppercase font-extralight tracking-widest mt-4 mb-4">
        Payment details
      </p>

      <Box display="flex" flexDirection="column" gap={3}>
        <TextField
          label="Cardholder Name"
          name="payment.cardName"
          value={formik.values.payment.cardName}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={Boolean(
            formik.touched.payment?.cardName && formik.errors.payment?.cardName
          )}
          helperText={
            formik.touched.payment?.cardName && formik.errors.payment?.cardName
          }
        />

        <TextField
          label="Card Number"
          name="payment.cardNumber"
          value={formik.values.payment.cardNumber}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={Boolean(
            formik.touched.payment?.cardNumber &&
            formik.errors.payment?.cardNumber
          )}
          helperText={
            formik.touched.payment?.cardNumber &&
            formik.errors.payment?.cardNumber
          }
        />

        <TextField
          label="Expiry (MM/YY)"
          name="payment.expiry"
          value={formik.values.payment.expiry}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={Boolean(
            formik.touched.payment?.expiry && formik.errors.payment?.expiry
          )}
          helperText={
            formik.touched.payment?.expiry && formik.errors.payment?.expiry
          }
        />

        <TextField
          label="CVV"
          name="payment.cvv"
          value={formik.values.payment.cvv}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={Boolean(
            formik.touched.payment?.cvv && formik.errors.payment?.cvv
          )}
          helperText={formik.touched.payment?.cvv && formik.errors.payment?.cvv}
        />
      </Box>
    </Box>
  );
}
