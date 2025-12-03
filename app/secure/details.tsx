import React, { useEffect, useState } from "react";
import { Box, Button, TextField } from "@mui/material";

export function Details({ formik, onNext }: any) {
  // const [isNextDisabled, setIsNextDisabled] = useState(true);

  // // Disable Next until guest fields are valid and touched
  // useEffect(() => {
  //   const guest = formik.values.guest;
  //   const errors = formik.errors.guest || {};
  //   const dirty = Object.keys(guest).some((key) => guest[key]);
  //   const isValid = Object.keys(errors).length === 0;
  //   setIsNextDisabled(!(dirty && isValid));
  // }, [formik.values.guest, formik.errors.guest]);

  return (
    <Box display="flex" flexDirection="column" gap={3} width={400}>
      <TextField
        label="Full Name"
        name="guest.fullName"
        value={formik.values.guest.fullName}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={Boolean(
          formik.touched.guest?.fullName && formik.errors.guest?.fullName
        )}
        helperText={
          formik.touched.guest?.fullName && formik.errors.guest?.fullName
        }
        fullWidth
      />

      <TextField
        label="Email"
        name="guest.email"
        value={formik.values.guest.email}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={Boolean(
          formik.touched.guest?.email && formik.errors.guest?.email
        )}
        helperText={formik.touched.guest?.email && formik.errors.guest?.email}
        fullWidth
      />

      <TextField
        label="Phone Number"
        name="guest.phone"
        value={formik.values.guest.phone}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={Boolean(
          formik.touched.guest?.phone && formik.errors.guest?.phone
        )}
        helperText={formik.touched.guest?.phone && formik.errors.guest?.phone}
        fullWidth
      />
    </Box>
  );
}
