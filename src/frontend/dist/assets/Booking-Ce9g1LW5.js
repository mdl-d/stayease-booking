import { j as jsxRuntimeExports, a as useSearch, u as useNavigate, d as useToast, e as useAuth, r as reactExports, S as Spinner } from "./index-BUwMmFMU.js";
import { L as Layout } from "./Layout-XgbalAGA.js";
import { P as ProtectedRoute } from "./ProtectedRoute-C3FKlS1r.js";
import { u as useCheckAvailability, a as useCreateBooking, b as useSimulatePayment } from "./useBookings-CKZl5cjl.js";
import { b as useRoomById, u as useAllRooms } from "./useRooms-Bs4ToUvE.js";
import { L as Lock } from "./lock-QaNO8Ep6.js";
import { C as CalendarDays } from "./calendar-days-w-EiwKkn.js";
import { U as Users } from "./users-BiiUoPTh.js";
import { C as Check } from "./check-DsqsDTMe.js";
import { C as CreditCard } from "./credit-card-DnlcosWv.js";
import "./x-BserjJ8_.js";
import "./useMutation-BScDfT2o.js";
const STEPS = [
  { id: 1, label: "Select Dates" },
  { id: 2, label: "Review" },
  { id: 3, label: "Payment" }
];
function StepIndicator({ current }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center gap-0 mb-8", children: STEPS.map((step, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: `h-9 w-9 rounded-full flex items-center justify-center text-sm font-semibold transition-smooth ${current > step.id ? "bg-primary text-primary-foreground" : current === step.id ? "bg-primary text-primary-foreground ring-4 ring-primary/20" : "bg-muted text-muted-foreground"}`,
          children: current > step.id ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-4 w-4" }) : step.id
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "span",
        {
          className: `text-xs mt-1.5 font-medium ${current >= step.id ? "text-primary" : "text-muted-foreground"}`,
          children: step.label
        }
      )
    ] }),
    idx < STEPS.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: `h-0.5 w-16 mx-1 mb-5 transition-smooth ${current > idx + 1 ? "bg-primary" : "bg-border"}`
      }
    )
  ] }, step.id)) });
}
function RoomCard({ room }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-5 mb-6 shadow-subtle flex gap-4 items-start", children: [
    room.imageUrls[0] && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "img",
      {
        src: room.imageUrls[0],
        alt: room.name,
        className: "w-24 h-20 rounded-lg object-cover flex-shrink-0",
        onError: (e) => {
          e.target.src = "/assets/images/placeholder.svg";
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground text-lg leading-tight", children: room.name }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground capitalize", children: room.roomType }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-primary font-bold mt-1 text-lg", children: [
        "$",
        room.pricePerNight,
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-normal text-muted-foreground", children: [
          " ",
          "/ night"
        ] })
      ] })
    ] })
  ] });
}
function BookingForm() {
  const search = useSearch({ strict: false });
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { currentUser } = useAuth();
  const urlRoomId = search.roomId ?? "";
  const { data: urlRoom, isLoading: roomLoading } = useRoomById(
    urlRoomId || void 0
  );
  const { data: allRooms } = useAllRooms();
  const [selectedRoomId, setSelectedRoomId] = reactExports.useState(urlRoomId);
  const { data: selectedRoom } = useRoomById(
    selectedRoomId && selectedRoomId !== urlRoomId ? selectedRoomId : void 0
  );
  const room = urlRoomId ? urlRoom : selectedRoom;
  const [step, setStep] = reactExports.useState(1);
  const [checkIn, setCheckIn] = reactExports.useState("");
  const [checkOut, setCheckOut] = reactExports.useState("");
  const [guestCount, setGuestCount] = reactExports.useState(1);
  const [dateError, setDateError] = reactExports.useState("");
  const [availabilityChecked, setAvailabilityChecked] = reactExports.useState(false);
  const [createdBookingId, setCreatedBookingId] = reactExports.useState("");
  const [cardHolder, setCardHolder] = reactExports.useState("");
  const [cardNumber, setCardNumber] = reactExports.useState("");
  const [cardExpiry, setCardExpiry] = reactExports.useState("");
  const [cardCvc, setCardCvc] = reactExports.useState("");
  const checkInTs = checkIn ? BigInt(new Date(checkIn).getTime()) * BigInt(1e6) : null;
  const checkOutTs = checkOut ? BigInt(new Date(checkOut).getTime()) * BigInt(1e6) : null;
  const nights = checkIn && checkOut ? Math.max(
    0,
    Math.ceil(
      (new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1e3 * 60 * 60 * 24)
    )
  ) : 0;
  const total = room ? nights * room.pricePerNight : 0;
  const { data: isAvailable, isFetching: checkingAvailability } = useCheckAvailability(
    availabilityChecked ? (room == null ? void 0 : room.id) ?? void 0 : void 0,
    availabilityChecked ? checkInTs : null,
    availabilityChecked ? checkOutTs : null
  );
  const createBooking = useCreateBooking();
  const simulatePayment = useSimulatePayment();
  const today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
  const validateDates = () => {
    if (!checkIn) {
      setDateError("Please select a check-in date.");
      return false;
    }
    if (!checkOut) {
      setDateError("Please select a check-out date.");
      return false;
    }
    if (checkIn < today) {
      setDateError("Check-in must be today or a future date.");
      return false;
    }
    if (checkOut <= checkIn) {
      setDateError("Check-out must be after check-in.");
      return false;
    }
    if (!room) {
      setDateError("Please select a room.");
      return false;
    }
    setDateError("");
    return true;
  };
  const handleCheckAvailability = () => {
    if (!validateDates()) return;
    setAvailabilityChecked(true);
  };
  const handleProceedToReview = () => {
    if (!availabilityChecked) {
      setDateError("Please check availability first.");
      return;
    }
    if (isAvailable === false) {
      setDateError("This room is not available for the selected dates.");
      return;
    }
    setStep(2);
  };
  const handleProceedToPayment = async () => {
    if (!room) return;
    try {
      const booking = await createBooking.mutateAsync({
        roomId: room.id,
        checkIn: checkInTs,
        checkOut: checkOutTs,
        guestCount: BigInt(guestCount)
      });
      setCreatedBookingId(booking.id);
      setStep(3);
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : "Could not create booking",
        "error"
      );
    }
  };
  const formatCardNumber = (val) => {
    const digits = val.replace(/\D/g, "").slice(0, 16);
    return digits.replace(/(.{4})/g, "$1 ").trim();
  };
  const handlePayment = async (e) => {
    e.preventDefault();
    try {
      await simulatePayment.mutateAsync({
        bookingId: createdBookingId,
        cardNumber: cardNumber.replace(/\s/g, ""),
        cardExpiry
      });
      showToast("Payment successful! Booking confirmed.", "success");
      navigate({
        to: "/booking/confirm",
        search: { bookingId: createdBookingId }
      });
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Payment failed", "error");
    }
  };
  if (!currentUser) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "max-w-md mx-auto text-center py-16",
        "data-ocid": "booking-login-required",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "h-8 w-8 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold text-foreground mb-2", children: "Login Required" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-6", children: "Please log in to complete your booking and manage your reservations." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              className: "btn-primary px-8 py-3 text-base font-semibold",
              onClick: () => navigate({ to: "/login" }),
              "data-ocid": "booking-login-btn",
              children: "Login to Continue"
            }
          )
        ]
      }
    );
  }
  if (roomLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Spinner, { size: "lg" }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl font-bold text-foreground", children: "Book Your Stay" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-1", children: "Complete the steps below to secure your reservation." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StepIndicator, { current: step }) }),
    !urlRoomId && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-5 mb-6 shadow-subtle", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "label",
        {
          htmlFor: "room-select",
          className: "block text-sm font-medium text-foreground mb-1.5",
          children: "Select a Room"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "select",
        {
          id: "room-select",
          value: selectedRoomId,
          onChange: (e) => {
            setSelectedRoomId(e.target.value);
            setAvailabilityChecked(false);
          },
          className: "input-field w-full",
          "data-ocid": "booking-room-select",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "-- Choose a room --" }),
            allRooms == null ? void 0 : allRooms.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: r.id, children: [
              r.name,
              " — $",
              r.pricePerNight,
              "/night"
            ] }, r.id))
          ]
        }
      )
    ] }),
    room && /* @__PURE__ */ jsxRuntimeExports.jsx(RoomCard, { room }),
    step === 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-card border border-border rounded-xl p-6 shadow-subtle space-y-5",
        "data-ocid": "booking-step-1",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-semibold text-foreground text-base flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "h-5 w-5 text-primary" }),
            " Select Dates & Guests"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "check-in",
                  className: "block text-sm font-medium text-foreground mb-1.5",
                  children: "Check-in Date"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  id: "check-in",
                  type: "date",
                  required: true,
                  min: today,
                  value: checkIn,
                  onChange: (e) => {
                    setCheckIn(e.target.value);
                    setAvailabilityChecked(false);
                    setDateError("");
                  },
                  "data-ocid": "booking-checkin",
                  className: "input-field w-full"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "check-out",
                  className: "block text-sm font-medium text-foreground mb-1.5",
                  children: "Check-out Date"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  id: "check-out",
                  type: "date",
                  required: true,
                  min: checkIn || today,
                  value: checkOut,
                  onChange: (e) => {
                    setCheckOut(e.target.value);
                    setAvailabilityChecked(false);
                    setDateError("");
                  },
                  "data-ocid": "booking-checkout",
                  className: "input-field w-full"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "label",
              {
                htmlFor: "guests",
                className: "block text-sm font-medium text-foreground mb-1.5",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "inline h-4 w-4 mr-1" }),
                  " Number of Guests"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "guests",
                type: "number",
                min: 1,
                max: room ? Number(room.capacity) : 10,
                required: true,
                value: guestCount,
                onChange: (e) => setGuestCount(Number(e.target.value)),
                "data-ocid": "booking-guests",
                className: "input-field w-48"
              }
            ),
            room && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-1", children: [
              "Maximum ",
              Number(room.capacity),
              " guests"
            ] })
          ] }),
          dateError && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-destructive text-sm font-medium bg-destructive/10 px-3 py-2 rounded-md",
              "data-ocid": "booking-date-error",
              children: dateError
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: handleCheckAvailability,
              disabled: !checkIn || !checkOut || !room || checkingAvailability,
              "data-ocid": "booking-check-availability",
              className: "btn-primary px-5 py-2.5 text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2",
              children: checkingAvailability ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Spinner, { size: "sm" }),
                " Checking…"
              ] }) : "Check Availability"
            }
          ),
          availabilityChecked && !checkingAvailability && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `flex items-center gap-2 text-sm font-medium px-4 py-3 rounded-lg ${isAvailable ? "bg-green-50 text-green-700 border border-green-200" : "bg-destructive/10 text-destructive border border-destructive/20"}`,
              "data-ocid": "booking-availability-result",
              children: isAvailable ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-4 w-4" }),
                " Room is available for your selected dates!"
              ] }) : "This room is not available for the selected dates. Please choose different dates."
            }
          ),
          nights > 0 && room && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/40 rounded-lg p-4 border border-border space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
                "$",
                room.pricePerNight,
                " × ",
                nights,
                " night",
                nights !== 1 ? "s" : ""
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium text-foreground", children: [
                "$",
                total.toFixed(2)
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-semibold text-foreground border-t border-border pt-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Estimated Total" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-primary text-lg", children: [
                "$",
                total.toFixed(2)
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: handleProceedToReview,
              disabled: !availabilityChecked || isAvailable === false || nights <= 0 || !room,
              "data-ocid": "booking-next-step",
              className: "btn-accent w-full py-3 text-base font-semibold disabled:opacity-50 disabled:cursor-not-allowed",
              children: "Continue to Review →"
            }
          )
        ]
      }
    ),
    step === 2 && room && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-card border border-border rounded-xl p-6 shadow-subtle space-y-5",
        "data-ocid": "booking-step-2",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-foreground text-base", children: "Booking Summary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 divide-y divide-border", children: [
            [
              { label: "Room", value: room.name },
              { label: "Room Type", value: room.roomType },
              {
                label: "Check-in",
                value: new Date(checkIn).toLocaleDateString("en-US", {
                  weekday: "short",
                  year: "numeric",
                  month: "long",
                  day: "numeric"
                })
              },
              {
                label: "Check-out",
                value: new Date(checkOut).toLocaleDateString("en-US", {
                  weekday: "short",
                  year: "numeric",
                  month: "long",
                  day: "numeric"
                })
              },
              {
                label: "Duration",
                value: `${nights} night${nights !== 1 ? "s" : ""}`
              },
              {
                label: "Guests",
                value: `${guestCount} guest${guestCount !== 1 ? "s" : ""}`
              }
            ].map(({ label, value }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex justify-between py-2.5 first:pt-0",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-sm", children: label }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground text-sm capitalize", children: value })
                ]
              },
              label
            )),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between py-3 font-bold text-base", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: "Total" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-primary", children: [
                "$",
                total.toFixed(2)
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 pt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setStep(1),
                className: "px-5 py-3 border border-border rounded-md text-sm font-medium text-foreground hover:bg-muted/50 transition-smooth",
                "data-ocid": "booking-back-step1",
                children: "← Back"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: handleProceedToPayment,
                disabled: createBooking.isPending,
                "data-ocid": "booking-proceed-payment",
                className: "btn-accent flex-1 py-3 text-base font-semibold disabled:opacity-50 flex items-center justify-center gap-2",
                children: createBooking.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Spinner, { size: "sm" }),
                  " Processing…"
                ] }) : "Proceed to Payment →"
              }
            )
          ] })
        ]
      }
    ),
    step === 3 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "form",
      {
        onSubmit: handlePayment,
        className: "bg-card border border-border rounded-xl p-6 shadow-subtle space-y-5",
        "data-ocid": "booking-step-3",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 font-semibold text-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "h-5 w-5 text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Payment Details" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-auto text-xs text-muted-foreground font-normal flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "h-3.5 w-3.5" }),
              " Simulation Only"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "label",
              {
                htmlFor: "card-holder",
                className: "block text-sm font-medium text-foreground mb-1.5",
                children: "Cardholder Name"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "card-holder",
                type: "text",
                required: true,
                placeholder: "Jane Smith",
                value: cardHolder,
                onChange: (e) => setCardHolder(e.target.value),
                "data-ocid": "payment-card-holder",
                className: "input-field w-full"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "label",
              {
                htmlFor: "card-number",
                className: "block text-sm font-medium text-foreground mb-1.5",
                children: "Card Number"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "card-number",
                type: "text",
                required: true,
                placeholder: "4242 4242 4242 4242",
                value: cardNumber,
                maxLength: 19,
                onChange: (e) => setCardNumber(formatCardNumber(e.target.value)),
                "data-ocid": "payment-card-number",
                className: "input-field w-full font-mono tracking-widest"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "card-expiry",
                  className: "block text-sm font-medium text-foreground mb-1.5",
                  children: "Expiry (MM/YY)"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  id: "card-expiry",
                  type: "text",
                  required: true,
                  placeholder: "09/26",
                  value: cardExpiry,
                  maxLength: 5,
                  onChange: (e) => setCardExpiry(e.target.value),
                  "data-ocid": "payment-card-expiry",
                  className: "input-field w-full"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "card-cvc",
                  className: "block text-sm font-medium text-foreground mb-1.5",
                  children: "CVC"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  id: "card-cvc",
                  type: "text",
                  required: true,
                  placeholder: "123",
                  value: cardCvc,
                  maxLength: 4,
                  onChange: (e) => setCardCvc(e.target.value),
                  "data-ocid": "payment-card-cvc",
                  className: "input-field w-full"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/40 rounded-lg p-4 border border-border flex justify-between items-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-muted-foreground", children: "Amount to Pay" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-primary font-bold text-xl", children: [
              "$",
              total.toFixed(2)
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground text-center", children: "This is a simulated payment. No real charges will be made." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setStep(2),
                className: "px-5 py-3 border border-border rounded-md text-sm font-medium text-foreground hover:bg-muted/50 transition-smooth",
                "data-ocid": "booking-back-step2",
                children: "← Back"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "submit",
                disabled: simulatePayment.isPending,
                "data-ocid": "payment-submit",
                className: "btn-accent flex-1 py-3 text-base font-semibold disabled:opacity-50 flex items-center justify-center gap-2",
                children: simulatePayment.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Spinner, { size: "sm" }),
                  " Processing Payment…"
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "h-4 w-4" }),
                  " Pay $",
                  total.toFixed(2),
                  " Securely"
                ] })
              }
            )
          ] })
        ]
      }
    )
  ] });
}
function BookingPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProtectedRoute, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookingForm, {}) }) });
}
export {
  BookingPage as default
};
