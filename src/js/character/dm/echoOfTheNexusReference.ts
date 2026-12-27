import type { Reference } from "@/js/utils/render-5etools/ReferenceTypes";

export const echoOfTheNexusReference: Reference = {
  name: "Echo of the Nexus",
  source: "DM",
  entries: [
    "Opening the Nexus left a magical mark on you. Something within you awakened and connected to the flow of ancient magic in the world.",
    {
      type: "entries",
      name: "Passive – Magical Sensitivity",
      entries: ["You may sense the presence of ancient, wild, or unstable magic in your surroundings."],
    },
    {
      type: "entries",
      name: "Active – Ancient Resonance",
      entries: [
        "Once per Long Rest, you can add 1d4 to an Arcana, Nature, or Religion check related to ancient magic, nexuses, or wild magic. You can add the die after the roll but before the outcome is determined.",
      ],
    },
    "This is a permanent blessing that does not require Attunement.",
  ],
};
