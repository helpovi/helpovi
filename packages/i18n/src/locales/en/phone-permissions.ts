/**
 * What a phone's system shows when the app first asks for each permission. They are built into the
 * app, so they have a file of their own: a changed word here needs a new native build (ADR-033).
 */
export const phonePermissions = {
  camera: "Helpovi uses the camera to scan a sign-in code and to take pictures you send to a Bot.",
  microphone: "Helpovi uses the microphone when you record a voice note or talk with a Bot.",
  photos: "Helpovi reads the photos you choose to send to a Bot.",
  savePhotos: "Helpovi saves the pictures you choose to keep to your photos.",
  faceId: "Helpovi uses Face ID to unlock the app.",
  localNetwork: "Helpovi connects to your workspace when it runs on your own network.",
  /** Not a permission: what a notification says that the phone could not read. */
  news: "You have news. Open Helpovi to see it.",
} as const;
