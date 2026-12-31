// Shared by the inquiry dialog and the contact form.
export const INQUIRY_FIELDS = [
  {
    key: "firstName",
    label: "First Name",
    autoComplete: "given-name",
  },
  {
    key: "lastName",
    label: "Last Name",
    autoComplete: "family-name",
  },
  {
    key: "email",
    label: "Email",
    type: "email",
    inputMode: "email",
    autoComplete: "email",
  },
  {
    key: "phone",
    label: "Phone",
    type: "tel",
    inputMode: "tel",
    autoComplete: "tel",
    hint: "So somebody can reach back on it.",
  },
  {
    key: "message",
    label: "Tell Us About the Job",
    multiline: true,
    autoComplete: "off",
    hint: "Vessel particulars, timing and port pairs are what we need to quote it.",
  },
];

// Both the field limit and the counter read this, so they always agree.
export const MESSAGE_CAP = 1200;
