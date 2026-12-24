// The list of apps shown in the store.
// To add an app: put its APK in downloads/, its icon in icons/, then add an entry here.
const APPS = [
  {
    name: "Reply Later",
    description:
      "Remembers the messages you still need to answer. It lists the chats that are waiting and reminds you until you mark them replied. A home-screen widget lets you tick replies off.",
    version: "1.17",
    android: "Android 10+",
    size: "101 KB",
    icon: "icons/reply-later.png",
    file: "downloads/ReplyLater.apk",
    tags: ["Widget available", "Works offline", "No account"],
  },
  {
    name: "Inkbook",
    description:
      "Handwritten notebooks for a stylus tablet. Write page after page, insert pictures and text, then export to PDF. Works offline.",
    version: "1.11",
    android: "Android 10+",
    size: "76 KB",
    icon: "icons/inkbook.png",
    file: "downloads/Inkbook.apk",
    tags: ["For tablets", "Works offline", "No account"],
    extra: {
      label: "Open web version",
      href: "https://site-59886e3cece043748bdfb144ebcbf695.freebuff.page",
    },
  },
  {
    name: "Coming Up",
    description:
      "Keeps track of reminders, tasks, birthdays and anniversaries. Everything stays on the phone, so nothing is sent to a server.",
    version: "2.27",
    android: "Android 7+",
    size: "5.4 MB",
    icon: "icons/coming-up.png",
    file: "downloads/ComingUp.apk",
    tags: ["Widget available", "Works offline", "No account"],
  },
  {
    name: "Basket",
    description:
      "A shopping list that sorts itself into supermarket aisles, in the order you walk the shop. Tick items off as you go, in the app or from the home-screen widget.",
    version: "1.0",
    android: "Android 7+",
    size: "4.6 MB",
    icon: "icons/basket.png",
    file: "downloads/Basket.apk",
    tags: ["Widget available", "Works offline", "No account"],
  },
  {
    name: "On Track",
    description:
      "A private daily tracker for workouts, food and steps. See your day on one screen and follow your progress over time.",
    version: "1.6",
    android: "Android 8+",
    size: "35 MB",
    icon: "icons/on-track.png",
    file: "downloads/OnTrack.apk",
    tags: ["Widget available", "Works offline", "No account"],
  },
  {
    name: "Ember Quest",
    description:
      "A fantasy adventure role-playing game. Explore 7 maps, fight turn-based battles, defeat bosses, find the Sword of Ember and pick one of two endings. Works offline.",
    version: "1.0.0",
    android: "Android 10+",
    size: "65 KB",
    icon: "icons/ember-quest.png",
    file: "downloads/EmberQuest.apk",
    tags: ["Works offline", "Mobile Game"],
  },
];
