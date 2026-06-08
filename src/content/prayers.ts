import { Prayer } from "./types";

// Traditional English texts of the prayers used in the Holy Rosary.
export const PRAYERS: Record<string, Prayer> = {
  signOfTheCross: {
    id: "signOfTheCross",
    title: "The Sign of the Cross",
    text: "In the name of the Father, and of the Son, and of the Holy Spirit. Amen.",
  },
  apostlesCreed: {
    id: "apostlesCreed",
    title: "The Apostles' Creed",
    text:
      "I believe in God, the Father almighty, Creator of heaven and earth, " +
      "and in Jesus Christ, his only Son, our Lord, who was conceived by the Holy Spirit, " +
      "born of the Virgin Mary, suffered under Pontius Pilate, was crucified, died and was buried; " +
      "he descended into hell; on the third day he rose again from the dead; " +
      "he ascended into heaven, and is seated at the right hand of God the Father almighty; " +
      "from there he will come to judge the living and the dead.\n\n" +
      "I believe in the Holy Spirit, the holy catholic Church, the communion of saints, " +
      "the forgiveness of sins, the resurrection of the body, and life everlasting. Amen.",
  },
  ourFather: {
    id: "ourFather",
    title: "The Our Father",
    text:
      "Our Father, who art in heaven, hallowed be thy name; thy kingdom come; thy will be done " +
      "on earth as it is in heaven. Give us this day our daily bread; and forgive us our trespasses, " +
      "as we forgive those who trespass against us; and lead us not into temptation, but deliver us from evil. Amen.",
  },
  hailMary: {
    id: "hailMary",
    title: "The Hail Mary",
    note: "Pray three times",
    text:
      "Hail Mary, full of grace, the Lord is with thee; blessed art thou amongst women, and " +
      "blessed is the fruit of thy womb, Jesus. Holy Mary, Mother of God, pray for us sinners, " +
      "now and at the hour of our death. Amen.",
  },
  gloryBe: {
    id: "gloryBe",
    title: "The Glory Be",
    text:
      "Glory be to the Father, and to the Son, and to the Holy Spirit. As it was in the beginning, " +
      "is now, and ever shall be, world without end. Amen.",
  },
  fatimaPrayer: {
    id: "fatimaPrayer",
    title: "The Fatima Prayer",
    text:
      "O my Jesus, forgive us our sins, save us from the fires of hell, lead all souls to heaven, " +
      "especially those in most need of thy mercy. Amen.",
  },
  hailHolyQueen: {
    id: "hailHolyQueen",
    title: "Hail, Holy Queen",
    text:
      "Hail, holy Queen, Mother of mercy, our life, our sweetness, and our hope. To thee do we cry, " +
      "poor banished children of Eve. To thee do we send up our sighs, mourning and weeping in this " +
      "valley of tears. Turn then, most gracious Advocate, thine eyes of mercy toward us, and after " +
      "this our exile show unto us the blessed fruit of thy womb, Jesus. O clement, O loving, O sweet " +
      "Virgin Mary.\n\nV. Pray for us, O holy Mother of God.\nR. That we may be made worthy of the promises of Christ.",
  },
  letUsPrayRosary: {
    id: "letUsPrayRosary",
    title: "Let Us Pray",
    text:
      "O God, whose only-begotten Son, by his life, death, and resurrection, has purchased for us " +
      "the rewards of eternal life: grant, we beseech thee, that meditating upon these mysteries of " +
      "the most holy Rosary of the Blessed Virgin Mary, we may imitate what they contain and obtain " +
      "what they promise, through the same Christ our Lord. Amen.",
  },
  litanyOfLoreto: {
    id: "litanyOfLoreto",
    title: "Litany of the Blessed Virgin Mary",
    note: "Litany of Loreto",
    text:
      "Lord, have mercy. — Lord, have mercy.\nChrist, have mercy. — Christ, have mercy.\n" +
      "Lord, have mercy. — Lord, have mercy.\nChrist, hear us. — Christ, graciously hear us.\n\n" +
      "God the Father of heaven, — have mercy on us.\nGod the Son, Redeemer of the world, — have mercy on us.\n" +
      "God the Holy Spirit, — have mercy on us.\nHoly Trinity, one God, — have mercy on us.\n\n" +
      "Holy Mary, — pray for us.\nHoly Mother of God, — pray for us.\nHoly Virgin of virgins, — pray for us.\n" +
      "Mother of Christ, — pray for us.\nMother of the Church, — pray for us.\nMother of divine grace, — pray for us.\n" +
      "Mother most pure, — pray for us.\nMother most chaste, — pray for us.\nMother inviolate, — pray for us.\n" +
      "Mother undefiled, — pray for us.\nMother most amiable, — pray for us.\nMother most admirable, — pray for us.\n" +
      "Mother of good counsel, — pray for us.\nMother of our Creator, — pray for us.\nMother of our Saviour, — pray for us.\n" +
      "Virgin most prudent, — pray for us.\nVirgin most venerable, — pray for us.\nVirgin most renowned, — pray for us.\n" +
      "Virgin most powerful, — pray for us.\nVirgin most merciful, — pray for us.\nVirgin most faithful, — pray for us.\n" +
      "Mirror of justice, — pray for us.\nSeat of wisdom, — pray for us.\nCause of our joy, — pray for us.\n" +
      "Spiritual vessel, — pray for us.\nVessel of honour, — pray for us.\nSingular vessel of devotion, — pray for us.\n" +
      "Mystical rose, — pray for us.\nTower of David, — pray for us.\nTower of ivory, — pray for us.\n" +
      "House of gold, — pray for us.\nArk of the covenant, — pray for us.\nGate of heaven, — pray for us.\n" +
      "Morning star, — pray for us.\nHealth of the sick, — pray for us.\nRefuge of sinners, — pray for us.\n" +
      "Comforter of the afflicted, — pray for us.\nHelp of Christians, — pray for us.\nQueen of angels, — pray for us.\n" +
      "Queen of patriarchs, — pray for us.\nQueen of prophets, — pray for us.\nQueen of apostles, — pray for us.\n" +
      "Queen of martyrs, — pray for us.\nQueen of confessors, — pray for us.\nQueen of virgins, — pray for us.\n" +
      "Queen of all saints, — pray for us.\nQueen conceived without original sin, — pray for us.\n" +
      "Queen assumed into heaven, — pray for us.\nQueen of the most holy Rosary, — pray for us.\n" +
      "Queen of families, — pray for us.\nQueen of peace, — pray for us.\n\n" +
      "Lamb of God, who takest away the sins of the world, — spare us, O Lord.\n" +
      "Lamb of God, who takest away the sins of the world, — graciously hear us, O Lord.\n" +
      "Lamb of God, who takest away the sins of the world, — have mercy on us.\n\n" +
      "V. Pray for us, O holy Mother of God.\nR. That we may be made worthy of the promises of Christ.",
  },
  letUsPrayLitany: {
    id: "letUsPrayLitany",
    title: "Let Us Pray",
    text:
      "Grant, we beseech thee, O Lord God, that we thy servants may enjoy perpetual health of mind " +
      "and body; and by the glorious intercession of the Blessed Mary, ever Virgin, may be delivered " +
      "from present sorrow, and obtain eternal joy. Through Christ our Lord. Amen.",
  },
  memorare: {
    id: "memorare",
    title: "The Memorare",
    text:
      "Remember, O most gracious Virgin Mary, that never was it known that anyone who fled to thy " +
      "protection, implored thy help, or sought thy intercession, was left unaided. Inspired by this " +
      "confidence, I fly unto thee, O Virgin of virgins, my Mother; to thee do I come, before thee I " +
      "stand, sinful and sorrowful. O Mother of the Word Incarnate, despise not my petitions, but in " +
      "thy mercy hear and answer me. Amen.",
  },
  intentionsOfHolyFather: {
    id: "intentionsOfHolyFather",
    title: "For the Intentions of the Holy Father",
    note: "Pray one Our Father, one Hail Mary, and one Glory Be",
    text:
      "For the intentions of the Holy Father, and to obtain the indulgences granted to those who pray " +
      "the Rosary, we pray:\n\nOur Father…\nHail Mary…\nGlory Be…",
  },
};
