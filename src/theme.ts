export type PlatformId = "upwork" | "linkedin";

export interface Theme {
  id: PlatformId;
  name: string;
  primary: string;
  primaryDark: string;
  soft: string;
  bg: string;
  text: string;
  muted: string;
  border: string;
}

export const themes: Record<PlatformId, Theme> = {
  upwork: {
    id: "upwork",
    name: "Upwork",
    primary: "#14a800",
    primaryDark: "#108a00",
    soft: "#e4f5e1",
    bg: "#f9fdf8",
    text: "#001e00",
    muted: "#5e6d55",
    border: "#d5e0d2",
  },
  linkedin: {
    id: "linkedin",
    name: "LinkedIn",
    primary: "#0a66c2",
    primaryDark: "#004182",
    soft: "#e3effa",
    bg: "#f3f2ef",
    text: "#191919",
    muted: "#666666",
    border: "#d0d7de",
  },
};

export interface StepDef {
  title: string;
  instruction: string;
  hint: string;
  kind: "smile" | "right" | "left" | "up" | "down" | "nid" | "passport" | "etin";
}

export const STEP_SECONDS = 20;

export const steps: StepDef[] = [
  { kind: "smile", title: "Smile", instruction: "Look at the camera and smile", hint: "Keep your face centered inside the frame." },
  { kind: "right", title: "Turn right", instruction: "Slowly turn your face to the right side", hint: "Keep your shoulders still and turn only your head." },
  { kind: "left", title: "Turn left", instruction: "Slowly turn your face to the left side", hint: "Keep your shoulders still and turn only your head." },
  { kind: "up", title: "Look up", instruction: "Tilt your head up and look upward", hint: "Raise your chin gently until your forehead is visible." },
  { kind: "down", title: "Look down", instruction: "Tilt your head down and look downward", hint: "Lower your chin gently toward your chest." },
  { kind: "nid", title: "NID card", instruction: "Hold up and stand with your NID card", hint: "Keep the card flat, fully visible and free of glare." },
  { kind: "passport", title: "Passport", instruction: "Hold up and stand with your Passport", hint: "Open to the photo page and hold it steady." },
  { kind: "etin", title: "e-TIN certificate", instruction: "Show a photo or copy of your e-TIN certificate", hint: "Make sure the TIN number is readable." },
];
