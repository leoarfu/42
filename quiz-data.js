// LEOAF end-of-part quizzes. One entry per part: questions, options, correct option, explanation, lesson.
// Add a part by adding its questions here and a quiz/part-N.html page.
window.LEOAF_QUIZZES = {
 "1": {
  "n": 1,
  "name": "The big picture",
  "last": "m1-7",
  "next": {
   "file": "electro/rf-1.html",
   "title": "What is an electromagnetic wave?",
   "part": 2
  },
  "pass": 7,
  "questions": [
   {
    "id": "p1-q1",
    "lesson": "m1-1",
    "type": "mcq",
    "q": "Why did the LEO ventures of the 1990s fail?",
    "options": [
     "Their orbits were calculated wrongly.",
     "Satellites, launches and customer equipment were too expensive, and they ran out of money before finding enough customers.",
     "Radio spectrum was not available.",
     "Signals from LEO were too slow."
    ],
    "correct": 1,
    "explanation": "The physics worked. The costs were too high for the number of customers at the time."
   },
   {
    "id": "p1-q2",
    "lesson": "m1-2",
    "type": "mcq",
    "q": "Why can three GEO satellites cover almost the whole Earth, while LEO needs hundreds or thousands?",
    "options": [
     "GEO satellites transmit more power.",
     "GEO satellites move faster.",
     "A GEO satellite is much higher, so it sees a much larger area.",
     "LEO satellites cannot cover oceans."
    ],
    "correct": 2,
    "explanation": "Height sets how much of the Earth one satellite can see. A LEO satellite sees a small patch."
   },
   {
    "id": "p1-q3",
    "lesson": "m1-2",
    "type": "mcq",
    "q": "Why is a satellite at 1,200 km a bigger debris worry than one at 550 km?",
    "options": [
     "It moves faster.",
     "It is closer to the radiation belts.",
     "At 550 km thin air pulls a satellite down in about five years, but at 1,200 km it can stay up for centuries.",
     "It is harder to track."
    ],
    "correct": 2,
    "explanation": "The thin upper air slows low satellites, but higher up there is too little air to do this."
   },
   {
    "id": "p1-q4",
    "lesson": "m1-3",
    "type": "mcq",
    "q": "How many hops are in a simple relay round trip?",
    "options": [
     "One.",
     "Two.",
     "Four.",
     "Eight."
    ],
    "correct": 2,
    "explanation": "Up and down for the request, then up and down for the reply."
   },
   {
    "id": "p1-q5",
    "lesson": "m1-4",
    "type": "mcq",
    "q": "Which orbit suits live television sent to many homes?",
    "options": [
     "LEO.",
     "GEO.",
     "A very low orbit.",
     "Any orbit works equally well."
    ],
    "correct": 1,
    "explanation": "One GEO signal reaches a wide area, and television can tolerate the longer delay."
   },
   {
    "id": "p1-q6",
    "lesson": "m1-4",
    "type": "mcq",
    "q": "Is a LEO system with several shells a multi-orbit system?",
    "options": [
     "Yes, because the shells are at different heights.",
     "No. Every shell is still LEO. Multi-orbit means combining different orbit types, such as LEO and GEO.",
     "Yes, if the shells have different inclinations.",
     "Only if the shells are above 1,000 km."
    ],
    "correct": 1,
    "explanation": "Multi-orbit means different kinds of orbit, not several layers of the same kind."
   },
   {
    "id": "p1-q7",
    "lesson": "m1-5",
    "type": "mcq",
    "q": "About what fraction of a LEO fleet must be replaced each year if the satellites last five years?",
    "options": [
     "About one tenth.",
     "About one fifth.",
     "About one half.",
     "All of it."
    ],
    "correct": 1,
    "explanation": "1 / 5 = 0.2, or 20 percent a year."
   },
   {
    "id": "p1-q8",
    "lesson": "m1-6",
    "type": "mcq",
    "q": "Does an ITU filing give the right to sell service in every country?",
    "options": [
     "Yes, once the filing is complete.",
     "Yes, after the first satellite is launched.",
     "No. Each country separately decides market access for its own users.",
     "Only for GEO satellites."
    ],
    "correct": 2,
    "explanation": "Permission has two levels: international coordination through the ITU, and national licences and market access."
   },
   {
    "id": "p1-q9",
    "lesson": "m1-7",
    "type": "mcq",
    "q": "What should you look at first when choosing a satellite system?",
    "options": [
     "The orbit.",
     "The launch cost.",
     "The users: who they are, where they are, and what service they need.",
     "The frequency band."
    ],
    "correct": 2,
    "explanation": "The users' needs decide the delay, coverage and capacity the system must provide."
   },
   {
    "id": "p1-q10",
    "lesson": "m1-3",
    "type": "calc",
    "q": "A signal travels straight up to a GEO satellite at 35,786 km. Use 300,000 km/s for the speed of light. How long is a simple relay round trip, with four hops?",
    "answer": "About 477 milliseconds.",
    "working": [
     "One hop: 35,786 km / 300,000 km/s = 0.1193 s = about 119 ms.",
     "Four hops: 4 x 119 ms = about 477 ms."
    ],
    "explanation": "The round trip through a relay counts four hops, and more capacity cannot shorten this travel time."
   }
  ]
 },
 "9": {
  "n": 9,
  "name": "5G NTN and direct-to-device",
  "last": "mobile-10",
  "next": {
   "file": "q1-5.html",
   "title": "Historical Failures — Iridium Original",
   "part": 10
  },
  "pass": 7,
  "questions": [
   {
    "id": "p9-q1",
    "lesson": "mobile-1",
    "type": "mcq",
    "q": "What is the main purpose of IRIS²?",
    "options": [
     "To match Starlink's size in consumer broadband.",
     "Secure, sovereign connectivity for governments and institutions, with commercial broadband second.",
     "Emergency texting for ordinary phones.",
     "Television broadcast."
    ],
    "correct": 1,
    "explanation": "The lesson describes IRIS² as government and institutional resilience, not a copy of Starlink's scale."
   },
   {
    "id": "p9-q2",
    "lesson": "mobile-2",
    "type": "mcq",
    "q": "In a transparent payload, where is the base station?",
    "options": [
     "On the satellite.",
     "On the ground.",
     "In the phone.",
     "There is no base station."
    ],
    "correct": 1,
    "explanation": "A transparent satellite relays the signal without demodulating it, so the base station stays on the ground.",
    "source": {
     "text": "3GPP TS 38.300 clause 16.14",
     "url": "https://www.3gpp.org/ftp/Specs/archive/38_series/38.300/38300-j50.zip"
    }
   },
   {
    "id": "p9-q3",
    "lesson": "mobile-3",
    "type": "mcq",
    "q": "Why is a phone a weak satellite terminal?",
    "options": [
     "It has low antenna gain and low transmit power.",
     "It cannot receive frequencies above 1 GHz.",
     "It has no battery for long sessions.",
     "It cannot decode satellite signals."
    ],
    "correct": 0,
    "explanation": "A phone was built to reach a nearby tower. SpaceX's Direct to Cell description gives at most 0.2 W."
   },
   {
    "id": "p9-q4",
    "lesson": "mobile-4",
    "type": "mcq",
    "q": "What unit is K_offset measured in?",
    "options": [
     "Milliseconds.",
     "Kilometres.",
     "Slots, for a subcarrier spacing of 15 kHz.",
     "Hertz."
    ],
    "correct": 2,
    "explanation": "It is a scheduling offset counted in slots, not a time in milliseconds.",
    "source": {
     "text": "3GPP TS 38.331, cellSpecificKoffset field description",
     "url": "https://www.3gpp.org/ftp/Specs/archive/38_series/38.331/"
    }
   },
   {
    "id": "p9-q5",
    "lesson": "rf-22",
    "type": "mcq",
    "q": "What is the Doppler shift when the satellite is directly overhead, in the simplified model?",
    "options": [
     "At its largest.",
     "Zero, because the motion is sideways to the line of sight.",
     "Half of the horizon value.",
     "Negative."
    ],
    "correct": 1,
    "explanation": "Overhead, the distance is at its minimum and is momentarily not changing."
   },
   {
    "id": "p9-q6",
    "lesson": "mobile-5",
    "type": "mcq",
    "q": "What can a digital transparent processor do that a fixed bent pipe cannot?",
    "options": [
     "Demodulate the signal into bits.",
     "Split the band into sub-channels and route them, for example between beams, without demodulating.",
     "Store data until it reaches a gateway.",
     "Act as the core network."
    ],
    "correct": 1,
    "explanation": "It digitises and routes pieces of spectrum, but it still does not recover the bits."
   },
   {
    "id": "p9-q7",
    "lesson": "mobile-11",
    "type": "mcq",
    "q": "What can a sensor do in a coverage gap if it knows when the next satellite will arrive?",
    "options": [
     "Transmit anyway.",
     "Sleep, and wake for the next pass, to save battery.",
     "Switch to a ground mast.",
     "Increase its transmit power."
    ],
    "correct": 1,
    "explanation": "The network can give assistance so the device can predict the next coverage.",
    "source": {
     "text": "3GPP TS 36.300 clause 23.21",
     "url": "https://www.3gpp.org/ftp/Specs/archive/36_series/36.300/36300-j20.zip"
    }
   },
   {
    "id": "p9-q8",
    "lesson": "mobile-6",
    "type": "mcq",
    "q": "What does the AMF do in the 5G core?",
    "options": [
     "It forwards user data packets.",
     "It handles registration, connection and mobility.",
     "It assigns IP addresses and controls sessions.",
     "It schedules radio resources."
    ],
    "correct": 1,
    "explanation": "The SMF handles sessions and the UPF forwards user data.",
    "source": {
     "text": "3GPP TS 23.501 clause 6.2",
     "url": "https://www.3gpp.org/ftp/Specs/archive/23_series/23.501/"
    }
   },
   {
    "id": "p9-q9",
    "lesson": "mobile-12",
    "type": "mcq",
    "q": "What is the difference between cell reselection and handover?",
    "options": [
     "They are two names for the same thing.",
     "Reselection is how an idle or inactive phone chooses another cell by itself. Handover moves a connected phone under the network's control.",
     "Reselection only happens on the ground.",
     "Handover is chosen by the phone."
    ],
    "correct": 1,
    "explanation": "The phone's state decides which one applies.",
    "source": {
     "text": "3GPP TS 38.300 clause 16.14.3",
     "url": "https://www.3gpp.org/ftp/Specs/archive/38_series/38.300/38300-j50.zip"
    }
   },
   {
    "id": "p9-q10",
    "lesson": "mobile-4",
    "type": "calc",
    "q": "A satellite is directly overhead at 550 km. Use 300,000 km/s for the speed of light. How long is the round trip on the service link, from the phone up to the satellite and back?",
    "answer": "About 3.67 milliseconds.",
    "working": [
     "One way: 550 km / 300,000 km/s = 0.001833 s = about 1.83 ms.",
     "Round trip: 2 x 1.83 ms = about 3.67 ms."
    ],
    "explanation": "This is the service link only. With a transparent satellite, the feeder link to the ground adds more delay."
   }
  ]
 }
};
