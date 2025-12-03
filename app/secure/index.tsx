import { useEffect, useState } from "react";

import { useSearchParams } from "react-router";

import ReviewPayment from "./review";
import SecureStepper from "./stepper";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Details } from "./details";
import { Confirmation } from "./confirmation";
import { Divider } from "@mui/material";
import dayjs from "dayjs";
import { createBooking } from "~/api/Bookings";

type Booking = {
  checkIn: string; // "YYYY-MM-DD"
  checkOut: string; // "YYYY-MM-DD"
};

type RoomType = "Single" | "Double" | "Suite";

type Room = {
  roomId: number;
  roomNumber: string;
  type: RoomType;
  pricePerNight: number;
  bookings: Booking[];
  image: string;
};

const rooms: Room[] = [
  {
    roomId: 101,
    roomNumber: "101",
    type: "Single",
    pricePerNight: 100,
    bookings: [],
    image:
      "https://www.hotelmonterey.co.jp/upload_file/monhtyo/stay/sng_600_001.jpg",
  },
  {
    roomId: 102,
    roomNumber: "102",
    type: "Single",
    pricePerNight: 100,
    bookings: [],
    image:
      "https://www.hotelmonterey.co.jp/upload_file/monhtyo/stay/sng_600_001.jpg",
  },
  {
    roomId: 201,
    roomNumber: "201",
    type: "Double",
    pricePerNight: 150,
    bookings: [{ checkIn: "2025-12-02", checkOut: "2025-12-04" }],
    image:
      "https://djmzubtjl6upi.cloudfront.net/wp-content/uploads/sites/3/2017/12/Deluxe-Double-Guestroom2.jpg",
  },
  {
    roomId: 202,
    roomNumber: "202",
    type: "Double",
    pricePerNight: 150,
    bookings: [],
    image:
      "https://djmzubtjl6upi.cloudfront.net/wp-content/uploads/sites/3/2017/12/Deluxe-Double-Guestroom2.jpg",
  },
  {
    roomId: 301,
    roomNumber: "301",
    type: "Suite",
    pricePerNight: 250,
    bookings: [],
    image:
      "https://dq5r178u4t83b.cloudfront.net/wp-content/uploads/sites/125/2020/06/15182916/Sofitel-Dubai-Wafi-Luxury-Room-Bedroom-Skyline-View-Image1_WEB.jpg",
  },
  {
    roomId: 302,
    roomNumber: "302",
    type: "Suite",
    pricePerNight: 400,
    bookings: [],
    image:
      "https://www.exoticadubai.tajhotels.com/wp-content/uploads/sites/470/2025/08/Grand-Luxury-Suite-Sea-View-With-Open-Jacuzzi-5-2000x1000.jpg",
  },
];

const GuestDetailsSchema = Yup.object().shape({
  fullName: Yup.string().required("Full name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  phone: Yup.string().required("Phone number is required"),
});

export function Secure() {
  const [searchParams] = useSearchParams();
  const roomId = searchParams.get("roomId");
  const checkIn = searchParams.get("checkIn");
  const checkOut = searchParams.get("checkOut");

  const [guest, setGuest] = useState({});
  const [room, setRoom] = useState({});

  const [currentStep, setCurrentStep] = useState(0);
  const [isNextDisabled, setIsNextDisabled] = useState(true);

  const formik = useFormik({
    initialValues: {
      guest: { fullName: "", email: "", phone: "" },
      payment: { cardName: "", cardNumber: "", expiry: "", cvv: "" },
    },
    validationSchema: Yup.object({
      guest: Yup.object({
        fullName: Yup.string().required("Full name required"),
        email: Yup.string().email().required("Email required"),
        phone: Yup.string().required("Phone required"),
      }),
      payment: Yup.object({
        cardName: Yup.string().required("Cardholder name required"),
        cardNumber: Yup.string()
          .matches(/^[0-9]{16}$/, "16-digit card number")
          .required(),
        expiry: Yup.string().required("Expiry required"),
        cvv: Yup.string()
          .matches(/^[0-9]{3,4}$/, "Invalid CVV")
          .required(),
      }),
    }),
    onSubmit: (values) => console.log("Final Booking Payload:", values),
  });

  useEffect(() => {
    if (roomId && rooms?.length) {
      console.log(rooms);
      const selectedRoom = rooms.find((r) => r.roomId == roomId);
      setRoom(selectedRoom || null);
    }
  }, [roomId, rooms]);

  useEffect(() => {
    // Enable next button only if form is valid AND at least one field has been touched
    if (
      currentStep === 0 &&
      formik.values.guest.fullName &&
      formik.values.guest.email &&
      formik.values.guest.phone
    ) {
      setIsNextDisabled(false);
    } else if (
      currentStep === 1 &&
      formik.values.payment.cardName &&
      formik.values.payment.cardNumber &&
      formik.values.payment.expiry &&
      formik.values.payment.cvv
    ) {
      setIsNextDisabled(false);
    } else if (currentStep === 2) {
      setIsNextDisabled(false);
    } else {
      setIsNextDisabled(true);
    }
  }, [formik]);

  const onConfirm = () => {};

  const handleBooking = async () => {
    const success = await createBooking(
      room.roomId,
      dayjs(checkIn).format("YYYY-MM-DD"),
      dayjs(checkOut).format("YYYY-MM-DD"),
      formik.values.guest.fullName
    );
    if (success) {
      alert("Booking Completed!");
      // Update state to reflect new booking
      // setRooms([...roomsDB]); // refresh rooms list
    }
  };

  const handleNext = async () => {
    // if (currentStep === 2) {
    //   window.close();
    // }
    if (currentStep === 1) {
      await handleBooking();
    }

    setCurrentStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    setCurrentStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleReset = () => {
    setCurrentStep(0);
  };

  // console.log(formik.isValid, formik.dirty, formik.errors, isNextDisabled);
  return (
    <main className="flex w-full min-h-screen pt-16 pb-4 bg-white">
      {/* LEFT COLUMN */}
      <aside className="w-[480px] border-r border-zinc-200 px-6 py-6 flex flex-col gap-8">
        {/* Hotel Header */}
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900">
            Sunny Beach Hotel
          </h1>
          <p className="text-md text-zinc-600 font-extralight">
            Experience the perfect seaside getaway.
          </p>
        </div>

        {/* Selected Room Card */}
        <div className="bg-zinc-100 p-4 rounded-xl shadow-sm flex flex-col gap-2">
          <p className="text-sm text-zinc-600 uppercase font-extralight tracking-widest">
            You selected
          </p>
          <img
            src={room.image}
            alt={`Room ${room.roomNumber}`}
            className="w-full h-48 object-cover rounded-xl"
          />
          <p className="text-sm text-zinc-600">
            {room.type} Room, ${room.pricePerNight}/night
          </p>
          {/* <p className="text-sm text-zinc-600">Room #{room.roomNumber}</p> */}
          {/* <p className="text-sm text-zinc-600"></p> */}

          <Divider className="h-8" />
          <p className="text-sm text-zinc-600 uppercase font-extralight tracking-widest mt-8">
            Booking dates
          </p>
          {checkIn && checkOut && (
            <p className="text-sm text-zinc-600">
              {dayjs(checkIn).format("ddd, DD MMM YYYY")} →{" "}
              {dayjs(checkOut).format("ddd, DD MMM YYYY")}
            </p>
          )}
          <Divider className="h-8" />
          <p className="text-sm text-zinc-600 uppercase font-extralight tracking-widest mt-8">
            Price summary
          </p>
          <div className="text-sm text-zinc-700 mt-1 space-y-1">
            {/* Nights */}
            <p>
              {dayjs(checkOut).diff(dayjs(checkIn), "day")} night(s) × $
              {room.pricePerNight}
            </p>

            {/* Total */}
            <h2 className="text-lg font-semibold text-zinc-800">
              Total: $
              {dayjs(checkOut).diff(dayjs(checkIn), "day") * room.pricePerNight}
            </h2>
          </div>
        </div>
      </aside>

      {/* RIGHT COLUMN */}
      <section className="px-6 py-6 flex flex-col gap-8 w-full items-center">
        {currentStep < 2 ? (
          <p className="text-xl font-extralight uppercase tracking-widest my-4 text-center">
            Almost There! Complete Your Booking
          </p>
        ) : (
          <p className="text-xl font-extralight uppercase tracking-widest my-4 text-center">
            Booking Confirmed!
          </p>
        )}

        <div className="w-full max-w-2xl">
          <SecureStepper
            disabled={isNextDisabled}
            activeStep={currentStep}
            handleNext={handleNext}
            handleBack={handleBack}
            handleReset={handleReset}
          >
            {currentStep === 0 && <Details formik={formik} />}
            {currentStep === 1 && (
              <ReviewPayment
                guest={formik.values.guest}
                room={room}
                checkIn={checkIn}
                checkOut={checkOut}
                onConfirm={onConfirm}
                formik={formik}
              />
            )}
            {currentStep === 2 && (
              <Confirmation
                guest={formik.values.guest}
                room={room}
                checkIn={checkIn}
                checkOut={checkOut}
                payment={formik.values.payment}
              />
            )}
          </SecureStepper>
        </div>
      </section>
    </main>
  );
}
