/** Whether what a Bot says it did has a successful call behind it. */
export const claims = {
  proven: "Confirmed",
  script: "Done by a script, not confirmed by the service",
  unconfirmed: "Not confirmed",
  title: {
    proven: "The record shows it was done",
    script: "The service did not confirm it",
    unconfirmed: "The record does not show it",
  },
  explain: {
    proven: "{{name}} made these calls, and they went through.",
    script:
      "{{name}} used a script or a web page. It ran, but the service itself did not say that it was done.",
    unconfirmed: "{{name}} says this was done, but no successful call stands behind it.",
  },
  said: "What {{name}} said",
  open: "Open on {{site}}",
  number: "Number: {{number}}",
  check: "Check it",
  /** Sent to the Bot in the person’s name when they press “Check it”. */
  ask: "Look in the service itself whether this was really done, and tell me what you find. Do not do it again before you know:\n\n{{words}}",
  nobodyChecked: "Nobody checked this.",
};
