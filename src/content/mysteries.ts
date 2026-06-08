import { MysterySet, MysterySetId } from "./types";

export const MYSTERY_SETS: Record<MysterySetId, MysterySet> = {
  joyful: {
    id: "joyful",
    name: "Joyful Mysteries",
    traditionalDays: "Mondays & Saturdays",
    mysteries: [
      { index: 1, title: "The Annunciation", meditation: "The angel Gabriel announces to Mary that she will conceive the Son of God. (Luke 1:26–38)" },
      { index: 2, title: "The Visitation", meditation: "Mary visits her cousin Elizabeth, who greets her as the Mother of the Lord. (Luke 1:39–56)" },
      { index: 3, title: "The Nativity", meditation: "Jesus is born in Bethlehem and laid in a manger. (Luke 2:1–20)" },
      { index: 4, title: "The Presentation in the Temple", meditation: "Mary and Joseph present the infant Jesus in the Temple. (Luke 2:22–38)" },
      { index: 5, title: "The Finding in the Temple", meditation: "After three days, Jesus is found teaching in the Temple. (Luke 2:41–52)" },
    ],
  },
  sorrowful: {
    id: "sorrowful",
    name: "Sorrowful Mysteries",
    traditionalDays: "Tuesdays & Fridays",
    mysteries: [
      { index: 1, title: "The Agony in the Garden", meditation: "Jesus prays in Gethsemane as his Passion begins. (Matthew 26:36–46)" },
      { index: 2, title: "The Scourging at the Pillar", meditation: "Jesus is bound and cruelly scourged. (John 19:1)" },
      { index: 3, title: "The Crowning with Thorns", meditation: "A crown of thorns is pressed upon the head of Jesus. (Matthew 27:27–31)" },
      { index: 4, title: "The Carrying of the Cross", meditation: "Jesus carries his cross to Calvary. (John 19:17)" },
      { index: 5, title: "The Crucifixion", meditation: "Jesus is crucified and dies for our salvation. (Luke 23:33–46)" },
    ],
  },
  glorious: {
    id: "glorious",
    name: "Glorious Mysteries",
    traditionalDays: "Sundays & Wednesdays",
    mysteries: [
      { index: 1, title: "The Resurrection", meditation: "Jesus rises from the dead on the third day. (Matthew 28:1–10)" },
      { index: 2, title: "The Ascension", meditation: "Jesus ascends into heaven forty days after the Resurrection. (Acts 1:6–11)" },
      { index: 3, title: "The Descent of the Holy Spirit", meditation: "The Holy Spirit descends upon the apostles at Pentecost. (Acts 2:1–13)" },
      { index: 4, title: "The Assumption of Mary", meditation: "Mary is assumed body and soul into heavenly glory." },
      { index: 5, title: "The Coronation of Mary", meditation: "Mary is crowned Queen of Heaven and Earth." },
    ],
  },
  luminous: {
    id: "luminous",
    name: "Luminous Mysteries",
    traditionalDays: "Thursdays",
    mysteries: [
      { index: 1, title: "The Baptism in the Jordan", meditation: "Jesus is baptized by John in the Jordan. (Matthew 3:13–17)" },
      { index: 2, title: "The Wedding at Cana", meditation: "Jesus performs his first miracle at Mary’s request. (John 2:1–11)" },
      { index: 3, title: "The Proclamation of the Kingdom", meditation: "Jesus proclaims the Kingdom of God and calls all to conversion. (Mark 1:14–15)" },
      { index: 4, title: "The Transfiguration", meditation: "Jesus is transfigured in glory on the mountain. (Matthew 17:1–8)" },
      { index: 5, title: "The Institution of the Eucharist", meditation: "Jesus institutes the Eucharist at the Last Supper. (Matthew 26:26–29)" },
    ],
  },
};

export const MYSTERY_SET_ORDER: MysterySetId[] = ["joyful", "sorrowful", "glorious", "luminous"];

/**
 * The mystery set traditionally prayed on a given weekday.
 * @param day Date.getDay() (0 = Sunday … 6 = Saturday)
 */
export function defaultMysterySetForDay(day: number): MysterySetId {
  const byDay: MysterySetId[] = [
    "glorious", // Sunday
    "joyful", // Monday
    "sorrowful", // Tuesday
    "glorious", // Wednesday
    "luminous", // Thursday
    "sorrowful", // Friday
    "joyful", // Saturday
  ];
  return byDay[day] ?? "joyful";
}
