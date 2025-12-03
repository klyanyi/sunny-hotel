import * as React from "react";
import Box from "@mui/material/Box";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import Button from "@mui/material/Button";
import { Divider } from "@mui/material";

const steps = ["Your details", "Review & Payment", "Confirmation"];

export default function SecureStepper({
  children,
  disabled,
  activeStep,
  handleNext,
  handleBack,
}) {
  const handleFinish = () => {
    if (window.opener) {
      // Try to close the window (works if it's a popup)
      window.close();
    } else {
      // Fallback: redirect to homepage
      window.location.href = "/";
    }
  };
  return (
    <Box sx={{ width: "100%" }} gap={6} display="flex" flexDirection="column">
      {activeStep !== steps.length && (
        <Stepper activeStep={activeStep}>
          {steps.map((label, index) => {
            const stepProps: { completed?: boolean } = {};
            const labelProps: {
              optional?: React.ReactNode;
            } = {};

            return (
              <Step key={label} {...stepProps}>
                <StepLabel {...labelProps}>{label}</StepLabel>
              </Step>
            );
          })}
        </Stepper>
      )}

      <Box
        sx={{ width: "100%" }}
        alignItems="center"
        display="flex"
        flexDirection="column"
      >
        {children}
      </Box>

      {activeStep === steps.length ? (
        <Box
          display="flex"
          flexDirection="column"
          gap={2}
          alignItems="center"
          mt={4}
        >
          <Divider />
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900">
            Thank you for booking!
          </h1>
          <p className="text-md text-zinc-600 font-extralight">
            You may close this window or return to the homepage.
          </p>
          <Button variant="contained" color="primary" onClick={handleFinish}>
            Finish
          </Button>
        </Box>
      ) : (
        <React.Fragment>
          <Box sx={{ display: "flex", flexDirection: "row", pt: 2 }}>
            {activeStep !== 2 && (
              <Button
                color="inherit"
                disabled={activeStep === 0}
                onClick={handleBack}
                sx={{ mr: 1 }}
              >
                Back
              </Button>
            )}

            <Box sx={{ flex: "1 1 auto" }} />

            <Button onClick={handleNext} disabled={disabled}>
              {activeStep === steps.length - 1 ? "Finish" : "Next"}
            </Button>
          </Box>
        </React.Fragment>
      )}
    </Box>
  );
}
