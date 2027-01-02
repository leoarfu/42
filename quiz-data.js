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
 },
 "2": {
   "n": 2,
   "name": "Radio waves and signals",
   "last": "rf-11",
   "next": {
    "file": "m2-1.html",
    "title": "Kepler & Newton: The Two-Body Foundation",
    "part": 3
   },
   "pass": 7,
   "questions": [
    {
     "id": "p2-q1",
     "lesson": "rf-1",
     "type": "mcq",
     "q": "What actually travels from a transmitting antenna to a satellite?",
     "options": [
      "The electrons from the antenna wire fly through space to the satellite.",
      "A changing electromagnetic field, moving at the speed of light.",
      "Small packets of bits carried by the air.",
      "Sound waves."
     ],
     "correct": 1,
     "explanation": "The charges only move back and forth inside the antenna. The wave that leaves is a changing electric and magnetic field, and it needs no air to travel."
    },
    {
     "id": "p2-q2",
     "lesson": "rf-3",
     "type": "mcq",
     "q": "What does a frequency of 2 GHz mean?",
     "options": [
      "2 billion bits per second.",
      "2 billion cycles (oscillations) per second.",
      "A wavelength of 2 metres.",
      "A signal power of 2 watts."
     ],
     "correct": 1,
     "explanation": "Hertz counts cycles per second. 2 GHz is 2 billion cycles per second. It says nothing by itself about the data rate."
    },
    {
     "id": "p2-q3",
     "lesson": "rf-3",
     "type": "mcq",
     "q": "Does a higher carrier frequency, by itself, give a higher data rate?",
     "options": [
      "Yes, the data rate grows in step with the carrier frequency.",
      "No. The data rate depends mainly on the bandwidth used and on how many bits each hertz carries.",
      "Yes, but only above 10 GHz.",
      "No, because higher frequencies travel more slowly."
     ],
     "correct": 1,
     "explanation": "Carrier frequency and information rate are different things. All radio waves travel at the same speed in vacuum."
    },
    {
     "id": "p2-q4",
     "lesson": "rf-4",
     "type": "mcq",
     "q": "A received carrier drops from −80 dBm to −86 dBm. About what fraction of its power is left?",
     "options": [
      "About three quarters.",
      "About one half.",
      "About one quarter.",
      "About one tenth."
     ],
     "correct": 2,
     "explanation": "A drop of 6 dB means the power is divided by about 4, because 10^(−6/10) is about 0.25."
    },
    {
     "id": "p2-q5",
     "lesson": "rf-5",
     "type": "mcq",
     "q": "Does a primary allocation in the ITU table give one operator exclusive use of a frequency band?",
     "options": [
      "Yes. A primary allocation belongs to one operator.",
      "No. Several primary services can share a band, and footnotes, coordination and national authorizations decide who may use it.",
      "Yes, but only for GEO satellites.",
      "No, because primary allocations are only suggestions with no legal meaning."
     ],
     "correct": 1,
     "explanation": "An allocation names the radio services allowed in a band. It does not hand the band to a single operator.",
     "source": {
      "text": "ITU Radio Regulations, Article 5 (frequency allocations)",
      "url": "https://www.itu.int/pub/R-REG-RR"
     }
    },
    {
     "id": "p2-q6",
     "lesson": "rf-6",
     "type": "mcq",
     "q": "A signal runs at 30 MBd with a roll-off of 0.20. What is its ideal bandwidth?",
     "options": [
      "24 MHz.",
      "30 MHz.",
      "36 MHz.",
      "60 MHz."
     ],
     "correct": 2,
     "explanation": "Ideal bandwidth = symbol rate × (1 + roll-off) = 30 × 1.20 = 36 MHz."
    },
    {
     "id": "p2-q7",
     "lesson": "rf-8",
     "type": "mcq",
     "q": "What is the difference between FDD and TDD?",
     "options": [
      "FDD uses two frequencies, one for each direction. TDD uses one frequency, with the two directions taking turns in time.",
      "FDD is for satellites and TDD is for phones.",
      "FDD sends data and TDD sends voice.",
      "There is no difference."
     ],
     "correct": 0,
     "explanation": "FDD separates the two directions by frequency. TDD separates them by time. Either can be combined with ways of sharing among users, such as TDMA."
    },
    {
     "id": "p2-q8",
     "lesson": "rf-9",
     "type": "mcq",
     "q": "How many bits does one QPSK symbol carry?",
     "options": [
      "1 bit.",
      "2 bits.",
      "4 bits.",
      "8 bits."
     ],
     "correct": 1,
     "explanation": "QPSK has four possible symbols, and four choices can stand for every pair of bits."
    },
    {
     "id": "p2-q9",
     "lesson": "rf-11",
     "type": "mcq",
     "q": "What does a Gray label (Gray coding) do in a constellation?",
     "options": [
      "It makes neighbouring points differ by only one bit, so the most likely symbol mistake spoils only one bit.",
      "It doubles the number of bits per symbol.",
      "It removes noise from the signal.",
      "It makes the signal use less bandwidth."
     ],
     "correct": 0,
     "explanation": "When noise pushes a symbol onto a neighbour, usually only one bit is wrong."
    },
    {
     "id": "p2-q10",
     "lesson": "rf-3",
     "type": "calc",
     "q": "What is the wavelength of a 6 GHz radio wave in vacuum? Use 300,000,000 m/s for the speed of light.",
     "answer": "0.05 m, or 5 cm.",
     "working": [
      "Wavelength = speed of light / frequency.",
      "6 GHz = 6,000,000,000 Hz.",
      "300,000,000 / 6,000,000,000 = 0.05 m = 5 cm."
     ],
     "explanation": "Higher frequency means shorter wavelength. The lesson's more exact speed of light, 299,792,458 m/s, gives almost the same answer."
    }
   ]
  },
 "3": {
   "n": 3,
   "name": "Orbits and constellations",
   "last": "m2-7",
   "next": {
    "file": "electro/rf-17.html",
    "title": "Antennas and Polarization",
    "part": 4
   },
   "pass": 7,
   "questions": [
    {
     "id": "p3-q1",
     "lesson": "m2-1",
     "type": "mcq",
     "q": "On an elliptical orbit, where does a satellite move fastest?",
     "options": [
      "At apogee, the point farthest from Earth.",
      "At perigee, the point closest to Earth.",
      "It moves at the same speed everywhere.",
      "Where it crosses the equator."
     ],
     "correct": 1,
     "explanation": "This is Kepler's second law. The satellite speeds up as it falls closer to Earth and slows down as it climbs away."
    },
    {
     "id": "p3-q2",
     "lesson": "m2-1",
     "type": "mcq",
     "q": "What happens to a satellite's speed as its circular orbit gets higher?",
     "options": [
      "It increases.",
      "It decreases. Higher orbits move more slowly.",
      "It stays the same.",
      "It depends on the satellite's mass."
     ],
     "correct": 1,
     "explanation": "Circular speed is √(μ/r). A larger radius r gives a lower speed, and a longer lap."
    },
    {
     "id": "p3-q3",
     "lesson": "m2-2",
     "type": "mcq",
     "q": "Which orbital element sets how the orbital plane is turned around Earth's axis?",
     "options": [
      "The inclination.",
      "The argument of perigee.",
      "The right ascension of the ascending node (RAAN).",
      "The true anomaly."
     ],
     "correct": 2,
     "explanation": "Inclination is the tilt of the plane. RAAN says where the plane is rotated around the polar axis."
    },
    {
     "id": "p3-q4",
     "lesson": "m2-3",
     "type": "mcq",
     "q": "During a satellite pass, when is the Doppler shift zero?",
     "options": [
      "When the satellite rises at the horizon.",
      "At closest approach, when the distance to the satellite stops shrinking and starts growing.",
      "When the satellite sets.",
      "It is never zero."
     ],
     "correct": 1,
     "explanation": "Doppler depends on how fast the distance is changing. At closest approach that rate passes through zero."
    },
    {
     "id": "p3-q5",
     "lesson": "m2-4",
     "type": "mcq",
     "q": "In the Walker notation T/P/F, what does F control?",
     "options": [
      "The number of frequencies used.",
      "The offset in position between satellites in neighbouring orbital planes.",
      "The altitude.",
      "The minimum elevation angle."
     ],
     "correct": 1,
     "explanation": "T is the total number of satellites and P is the number of planes. F sets the phasing between planes, which affects how evenly satellites are spread."
    },
    {
     "id": "p3-q6",
     "lesson": "m2-5",
     "type": "mcq",
     "q": "Why do large LEO constellations prefer Hall-effect thrusters to chemical thrusters for station-keeping?",
     "options": [
      "They give much more thrust.",
      "Their much higher specific impulse means far less propellant is needed, so the satellite can be lighter.",
      "They need no electric power.",
      "They are the only thrusters allowed in LEO."
     ],
     "correct": 1,
     "explanation": "Hall thrusters reach about 1,200–2,000 s of specific impulse, against about 220–330 s for chemical thrusters. Less propellant means less launch mass."
    },
    {
     "id": "p3-q7",
     "lesson": "m2-6",
     "type": "mcq",
     "q": "Why are Starlink satellites released into a low staging orbit, around 350 km, before raising themselves?",
     "options": [
      "Signals are stronger at low altitude.",
      "Failed satellites there fall back quickly, which is safer for debris, and the lower orbit lets each launch carry more mass.",
      "The rocket cannot reach 550 km.",
      "There is no radiation below 400 km."
     ],
     "correct": 1,
     "explanation": "A low staging orbit is a debris safety choice and a launch efficiency choice."
    },
    {
     "id": "p3-q8",
     "lesson": "m2-6",
     "type": "mcq",
     "q": "How can an operator fill several orbital planes without costly plane-change burns?",
     "options": [
      "By launching from different countries.",
      "By releasing batches at slightly different altitudes, so Earth's bulge makes their planes drift apart at different rates.",
      "By waiting for solar storms.",
      "By using chemical thrusters to turn each plane."
     ],
     "correct": 1,
     "explanation": "This is the J2 drift technique. Planes at different heights drift at different speeds, so their spacing changes over time."
    },
    {
     "id": "p3-q9",
     "lesson": "m2-7",
     "type": "mcq",
     "q": "In constellation design, what is fixed first, before any engineering choice?",
     "options": [
      "The Walker geometry.",
      "The service requirements: coverage area, minimum elevation, delay and data rate.",
      "The satellite design.",
      "The launch vehicle."
     ],
     "correct": 1,
     "explanation": "The market sets what the service must do. Orbit, satellite and launch choices follow from that."
    },
    {
     "id": "p3-q10",
     "lesson": "m2-1",
     "type": "calc",
     "q": "A geostationary orbit has a radius of 42,164 km from the centre of the Earth. Earth's radius is about 6,378 km. How high is the satellite above the ground?",
     "answer": "About 35,786 km.",
     "working": [
      "Height above the ground = orbit radius − Earth's radius.",
      "42,164 − 6,378 = 35,786 km."
     ],
     "explanation": "This is why GEO is described as about 35,786 km high. The radius is measured from Earth's centre, the altitude from the ground."
    }
   ]
  },
 "4": {
   "n": 4,
   "name": "Link budgets",
   "last": "m4-7",
   "next": {
    "file": "m3-1.html",
    "title": "Bus Architecture: Power, Structure & Thermal",
    "part": 5
   },
   "pass": 7,
   "questions": [
    {
     "id": "p4-q1",
     "lesson": "rf-17",
     "type": "mcq",
     "q": "What is the difference between an antenna's directivity and its gain?",
     "options": [
      "They are the same thing.",
      "Directivity describes how much the antenna concentrates energy. Gain also allows for losses inside the antenna.",
      "Gain is measured in watts and directivity in decibels.",
      "Directivity only applies to dishes."
     ],
     "correct": 1,
     "explanation": "Gain is directivity reduced by the antenna's own losses."
    },
    {
     "id": "p4-q2",
     "lesson": "m4-1",
     "type": "mcq",
     "q": "A satellite sends 10 W (+10 dBW) into an antenna with 40 dBi gain. What is the EIRP?",
     "options": [
      "30 dBW.",
      "40 dBW.",
      "50 dBW.",
      "400 dBW."
     ],
     "correct": 2,
     "explanation": "EIRP = transmit power + antenna gain = 10 + 40 = 50 dBW. It is the power an antenna radiating equally in all directions would need to match the beam."
    },
    {
     "id": "p4-q3",
     "lesson": "rf-19",
     "type": "mcq",
     "q": "Why does the received power fall as the distance grows, even in a vacuum?",
     "options": [
      "The vacuum absorbs the wave.",
      "The power spreads over a larger area, so a receiving antenna of fixed size catches a smaller share.",
      "The frequency drops with distance.",
      "The wave slows down."
     ],
     "correct": 1,
     "explanation": "Nothing absorbs the wave in a vacuum. It simply spreads out, so the power per square metre falls."
    },
    {
     "id": "p4-q4",
     "lesson": "m4-2",
     "type": "mcq",
     "q": "Why is the low-noise amplifier (LNA) placed as close to the antenna as possible?",
     "options": [
      "To keep it cool.",
      "Loss before the LNA adds noise directly, while loss after the LNA matters much less because the signal is already amplified.",
      "To shorten the cable for cost reasons only.",
      "To increase the transmit power."
     ],
     "correct": 1,
     "explanation": "The first amplifier sets most of the receiver noise. Anything lossy before it hurts the most."
    },
    {
     "id": "p4-q5",
     "lesson": "rf-20",
     "type": "mcq",
     "q": "Why is a power amplifier often run 'backed off', below its maximum output?",
     "options": [
      "To save electricity only.",
      "To leave headroom so peaks are not squashed, which keeps the constellation clean and limits spill into neighbouring channels.",
      "To lower the carrier frequency.",
      "To make the antenna gain larger."
     ],
     "correct": 1,
     "explanation": "Near its limit an amplifier distorts. Back-off trades some output power for a cleaner signal."
    },
    {
     "id": "p4-q6",
     "lesson": "m4-3",
     "type": "mcq",
     "q": "Why do satellite links avoid the frequencies around 60 GHz for paths through the atmosphere?",
     "options": [
      "No antennas work there.",
      "Oxygen absorbs strongly there, about 10–15 dB per km at sea level.",
      "The ITU has banned all use of 60 GHz.",
      "Rain has no effect there, so the band is kept for radar."
     ],
     "correct": 1,
     "explanation": "The oxygen absorption peak makes a path through the air impractical. Between satellites, where there is no air, the band can be used."
    },
    {
     "id": "p4-q7",
     "lesson": "m4-4",
     "type": "mcq",
     "q": "What does adaptive coding and modulation (ACM) do during a rain fade?",
     "options": [
      "It boosts the transmit power.",
      "It switches to a more robust modulation and coding, so the link stays up but carries less data.",
      "It moves the signal to another satellite.",
      "It stops the rain affecting the signal."
     ],
     "correct": 1,
     "explanation": "ACM keeps the link open through rain at the cost of lower throughput."
    },
    {
     "id": "p4-q8",
     "lesson": "m4-5",
     "type": "mcq",
     "q": "Why do L-band mobile satellite systems such as Iridium use circular polarization?",
     "options": [
      "Circular polarization is cheaper to build.",
      "The ionosphere twists linear polarization (Faraday rotation), and at L-band the twist can be large, so a fixed linear orientation cannot be relied on.",
      "Circular polarization avoids rain fade.",
      "Linear polarization is not allowed at L-band."
     ],
     "correct": 1,
     "explanation": "Faraday rotation falls quickly as frequency rises, so it matters much more at L-band than at Ka-band."
    },
    {
     "id": "p4-q9",
     "lesson": "m4-6",
     "type": "mcq",
     "q": "What do the ITU EPFD limits protect?",
     "options": [
      "LEO satellites from the Sun.",
      "GEO systems, by limiting the total power that all the LEO satellites together may deliver to a GEO earth station.",
      "Phones from satellite signals.",
      "Radio astronomers only."
     ],
     "correct": 1,
     "explanation": "EPFD limits cap the combined interference from a non-GEO constellation into GEO earth stations.",
     "source": {
      "text": "ITU Radio Regulations, Article 22 (EPFD limits for non-GSO systems)",
      "url": "https://www.itu.int/pub/R-REG-RR"
     }
    },
    {
     "id": "p4-q10",
     "lesson": "rf-19",
     "type": "calc",
     "q": "A link has a free-space path loss of 170 dB. The distance then doubles, and the frequency stays the same. What is the new path loss?",
     "answer": "About 176 dB.",
     "working": [
      "Doubling the distance multiplies the path loss by 4 in power terms.",
      "10 × log₁₀(4) = 6.02 dB, about 6 dB.",
      "170 + 6 = about 176 dB."
     ],
     "explanation": "Free-space loss grows with the square of the distance, so doubling the distance adds about 6 dB."
    }
   ]
  },
 "5": {
   "n": 5,
   "name": "Satellites and payloads",
   "last": "m3-6",
   "next": {
    "file": "m5-1.html",
    "title": "Waveforms & Modulation Fundamentals",
    "part": 6
   },
   "pass": 7,
   "questions": [
    {
     "id": "p5-q1",
     "lesson": "m3-1",
     "type": "mcq",
     "q": "What mainly sets how much energy a LEO satellite's battery must store?",
     "options": [
      "The launch date.",
      "The power the satellite uses during eclipse, multiplied by how long the eclipse lasts.",
      "The number of ground stations.",
      "The satellite's mass alone."
     ],
     "correct": 1,
     "explanation": "The battery carries the satellite through the time in Earth's shadow, when the solar panels make no power."
    },
    {
     "id": "p5-q2",
     "lesson": "m3-2",
     "type": "mcq",
     "q": "How do reaction wheels turn a satellite without using propellant?",
     "options": [
      "They push against the air.",
      "They are electrically driven flywheels that swap angular momentum with the satellite body.",
      "They use the solar wind.",
      "They fire tiny gas jets."
     ],
     "correct": 1,
     "explanation": "Speeding up or slowing down a wheel turns the satellite the other way. No propellant is used."
    },
    {
     "id": "p5-q3",
     "lesson": "rf-21",
     "type": "mcq",
     "q": "Can a digital satellite payload still be transparent?",
     "options": [
      "No. Digital always means regenerative.",
      "Yes. It can split the signal into channels and switch them without decoding the user data.",
      "Only if it is in GEO.",
      "Only on the uplink."
     ],
     "correct": 1,
     "explanation": "Transparent means the satellite does not demodulate the signal into bits. Doing the relay digitally does not change that."
    },
    {
     "id": "p5-q4",
     "lesson": "m3-3",
     "type": "mcq",
     "q": "What is the defining feature of a transparent (bent-pipe) payload?",
     "options": [
      "It decodes the signal and routes the bits.",
      "It amplifies the signal and shifts its frequency, but never turns it into bits.",
      "It stores data until it passes a gateway.",
      "It only works with laser links."
     ],
     "correct": 1,
     "explanation": "A transparent satellite repeats the signal. Demodulation and routing happen on the ground."
    },
    {
     "id": "p5-q5",
     "lesson": "m3-4",
     "type": "mcq",
     "q": "When do grating lobes appear in a phased array?",
     "options": [
      "When the elements are spaced more than about half a wavelength apart.",
      "When the array has fewer than 10 elements.",
      "When the signal is weak.",
      "Only in GEO."
     ],
     "correct": 0,
     "explanation": "If elements are too far apart, full-strength copies of the main beam appear in other directions."
    },
    {
     "id": "p5-q6",
     "lesson": "m3-5",
     "type": "mcq",
     "q": "How does beam-hopping differ from a fixed multibeam system?",
     "options": [
      "It uses lasers instead of radio.",
      "Instead of lighting all beams at once, each with a share of the power, it lights beams in turn with all the available power, and spends more time on beams with more demand.",
      "It needs no antenna.",
      "All beams are always on with equal power."
     ],
     "correct": 1,
     "explanation": "Beam-hopping puts capacity where the demand is, instead of wasting it on quiet beams."
    },
    {
     "id": "p5-q7",
     "lesson": "m3-5",
     "type": "mcq",
     "q": "Where do the four 'colours' of a four-colour reuse plan come from?",
     "options": [
      "Four different satellites.",
      "Two frequency sub-bands combined with two orthogonal polarizations.",
      "Four time slots.",
      "Four orbital planes."
     ],
     "correct": 1,
     "explanation": "Two frequencies × two polarizations = four combinations, given to neighbouring beams so they do not interfere."
    },
    {
     "id": "p5-q8",
     "lesson": "m3-6",
     "type": "mcq",
     "q": "Why can LEO broadband fleets accept that a small share of satellites fail?",
     "options": [
      "Failed satellites repair themselves.",
      "The fleet gives redundancy: one lost satellite has only a small effect on coverage, and the next launch replaces it.",
      "Failures only happen in GEO.",
      "Insurance pays for lost customers."
     ],
     "correct": 1,
     "explanation": "Fleet-level redundancy lets operators trade some unit reliability for lower unit cost."
    },
    {
     "id": "p5-q9",
     "lesson": "m3-3",
     "type": "mcq",
     "q": "Why does a transparent LEO constellation need a gateway in view of the satellite at the same time as the user?",
     "options": [
      "Because the satellite cannot see the user otherwise.",
      "Because the satellite does not route traffic, so everything must go down to a gateway to be routed.",
      "Because gateways power the satellite.",
      "It does not need one."
     ],
     "correct": 1,
     "explanation": "With a bent pipe, user and gateway must both be visible to the same satellite. A regenerative satellite with laser links can avoid this."
    },
    {
     "id": "p5-q10",
     "lesson": "m3-1",
     "type": "calc",
     "q": "A satellite uses 5 kW during an eclipse that lasts 37 minutes. How much battery energy does it need for the eclipse?",
     "answer": "About 3.1 kWh.",
     "working": [
      "Energy = power × time.",
      "37 minutes = 37 / 60 = 0.617 hours.",
      "5 kW × 0.617 h = 3.08 kWh, about 3.1 kWh."
     ],
     "explanation": "Battery size follows from the eclipse load and the eclipse length. In practice some margin is added."
    }
   ]
  },
 "6": {
   "n": 6,
   "name": "Waveforms and access",
   "last": "m5-7",
   "next": {
    "file": "m6-1.html",
    "title": "The Terminal Design Problem",
    "part": 7
   },
   "pass": 7,
   "questions": [
    {
     "id": "p6-q1",
     "lesson": "m5-1",
     "type": "mcq",
     "q": "Why do satellite systems often use 16-APSK rather than 16-QAM?",
     "options": [
      "16-APSK uses less bandwidth.",
      "16-APSK has fewer amplitude levels, so the satellite amplifier can run closer to full power with less back-off.",
      "16-QAM cannot be decoded on the ground.",
      "16-APSK needs no error correction."
     ],
     "correct": 1,
     "explanation": "APSK keeps the signal's envelope steadier, which suits amplifiers that work near saturation."
    },
    {
     "id": "p6-q2",
     "lesson": "rf-12",
     "type": "mcq",
     "q": "What does a symbol rate of 30 MBd tell you?",
     "options": [
      "The carrier is at 30 MHz.",
      "The modem sends 30 million symbol intervals per second.",
      "The link carries 30 megabits per second.",
      "The signal is 30 MHz wide."
     ],
     "correct": 1,
     "explanation": "Baud counts symbols per second. The bit rate depends on how many bits each symbol carries."
    },
    {
     "id": "p6-q3",
     "lesson": "m5-2",
     "type": "mcq",
     "q": "Why does ACM give more average throughput than a fixed modulation chosen to survive heavy rain?",
     "options": [
      "ACM uses more bandwidth.",
      "Most of the time the sky is clear, and ACM uses that spare margin for faster modulation and coding instead of holding it in reserve.",
      "ACM removes rain fade.",
      "ACM turns off error correction."
     ],
     "correct": 1,
     "explanation": "A fixed mode sized for the worst case wastes capacity in clear sky. ACM spends it."
    },
    {
     "id": "p6-q4",
     "lesson": "rf-16",
     "type": "mcq",
     "q": "What does a CRC do?",
     "options": [
      "It corrects all errors.",
      "It helps detect a decoded block that is still wrong. The error-correcting code does the correcting.",
      "It compresses the data.",
      "It encrypts the data."
     ],
     "correct": 1,
     "explanation": "A CRC is a check value. Forward error correction, such as LDPC codes, repairs errors."
    },
    {
     "id": "p6-q5",
     "lesson": "m5-3",
     "type": "mcq",
     "q": "What is the cost of demand-assigned access (DAMA) on the return link?",
     "options": [
      "It wastes most of the bandwidth.",
      "A delay: the terminal must ask for capacity and wait for a grant before it can send.",
      "It needs a larger antenna.",
      "It only works in GEO."
     ],
     "correct": 1,
     "explanation": "DAMA is efficient, but a new burst waits about one request-and-grant round trip plus the scheduler's time."
    },
    {
     "id": "p6-q6",
     "lesson": "m5-4",
     "type": "mcq",
     "q": "Why is the DVB-S2 frame header (PLHEADER) sent in a very robust way?",
     "options": [
      "It carries the most important user data.",
      "Every terminal must decode it, including the announcement of the frame's modulation and coding, before it knows how to read the rest.",
      "It is sent by the satellite's backup transmitter.",
      "It is not protected."
     ],
     "correct": 1,
     "explanation": "The header announces how the payload is modulated, so it must be readable even in the worst conditions."
    },
    {
     "id": "p6-q7",
     "lesson": "rf-13",
     "type": "mcq",
     "q": "Why can neighbouring OFDM subcarriers overlap in frequency and still be separated?",
     "options": [
      "They are sent at different times.",
      "They are orthogonal: over one useful symbol, each other subcarrier goes through a whole number of cycles and averages to zero at the centre of the one being read.",
      "They use different polarizations.",
      "They cannot overlap."
     ],
     "correct": 1,
     "explanation": "Orthogonality lets the receiver's FFT separate tones whose spectra overlap."
    },
    {
     "id": "p6-q8",
     "lesson": "rf-14",
     "type": "mcq",
     "q": "How is a cyclic prefix made?",
     "options": [
      "A copy of the end of the OFDM symbol is placed in front of it.",
      "Zeros are added after the symbol.",
      "The symbol is sent twice.",
      "A pilot tone is added."
     ],
     "correct": 0,
     "explanation": "The prefix is a copy of the last samples of the symbol. It absorbs delayed echoes and small timing errors."
    },
    {
     "id": "p6-q9",
     "lesson": "rf-15",
     "type": "mcq",
     "q": "How many consecutive subcarriers make one NR physical resource block (PRB)?",
     "options": [
      "6.",
      "12.",
      "14.",
      "24."
     ],
     "correct": 1,
     "explanation": "An NR PRB is 12 consecutive subcarriers in frequency.",
     "source": {
      "text": "3GPP TS 38.211, clause 4.4.4 (resource blocks)",
      "url": "https://www.3gpp.org/ftp/Specs/archive/38_series/38.211/"
     }
    },
    {
     "id": "p6-q10",
     "lesson": "rf-12",
     "type": "calc",
     "q": "A carrier runs at 10 MBd using QPSK with code rate 3/4. What information rate does it carry, before framing overhead?",
     "answer": "15 Mb/s.",
     "working": [
      "QPSK carries 2 coded bits per symbol.",
      "10 million symbols/s × 2 = 20 million coded bits/s.",
      "Code rate 3/4: 20 × 3/4 = 15 Mb/s."
     ],
     "explanation": "Information rate = symbol rate × bits per symbol × code rate."
    }
   ]
  },
 "7": {
   "n": 7,
   "name": "User terminals and antennas",
   "last": "m6-7",
   "next": {
    "file": "m7-1.html",
    "title": "Bent-Pipe vs Mesh: The Architecture Decision",
    "part": 8
   },
   "pass": 7,
   "questions": [
    {
     "id": "p7-q1",
     "lesson": "m6-1",
     "type": "mcq",
     "q": "Why did electronically steered flat panels win the consumer market for LEO terminals?",
     "options": [
      "They are always cheaper than dishes.",
      "Following fast LEO satellites and switching to the next one without a break needs very fast repointing, and two beams at once, which cheap motors cannot do reliably.",
      "Dishes cannot receive Ka-band.",
      "Panels need no power."
     ],
     "correct": 1,
     "explanation": "A panel steers its beam electronically in microseconds and can form two beams for make-before-break handover."
    },
    {
     "id": "p7-q2",
     "lesson": "m6-2",
     "type": "mcq",
     "q": "How is a grating lobe different from an ordinary sidelobe?",
     "options": [
      "It is weaker.",
      "It is a full-strength copy of the main beam, which appears when the elements are spaced too far apart.",
      "It only appears at night.",
      "It points straight up."
     ],
     "correct": 1,
     "explanation": "Sidelobes are small. A grating lobe is as strong as the main beam and points the wrong way."
    },
    {
     "id": "p7-q3",
     "lesson": "rf-18",
     "type": "mcq",
     "q": "What is the difference between scan loss and pointing error?",
     "options": [
      "They are the same.",
      "Scan loss happens even when the beam points exactly where it should, because the array performs worse when steered off centre. Pointing error means the beam and the target point in different directions.",
      "Scan loss only affects dishes.",
      "Pointing error only affects GEO."
     ],
     "correct": 1,
     "explanation": "Scan loss is a property of steering. Pointing error is a mistake in direction."
    },
    {
     "id": "p7-q4",
     "lesson": "m6-3",
     "type": "mcq",
     "q": "During a make-before-break handover, what does an analog panel that splits its aperture into two beams lose on each transmit beam?",
     "options": [
      "Nothing.",
      "About 6 dB of EIRP, because each beam uses half the elements.",
      "About 1 dB.",
      "The whole link."
     ],
     "correct": 1,
     "explanation": "Halving the elements cuts total power and array gain, and transmit EIRP falls by about 6 dB. Receive G/T falls by about 3 dB."
    },
    {
     "id": "p7-q5",
     "lesson": "m6-4",
     "type": "mcq",
     "q": "Why is a flat panel sometimes mounted tilted on a terminal at high latitude?",
     "options": [
      "To shed snow.",
      "Satellites there are mostly low in the sky, so tilting the panel keeps the beam nearer the panel's centre and recovers several dB of scan loss.",
      "To point at GEO satellites.",
      "To reduce wind load."
     ],
     "correct": 1,
     "explanation": "A flat panel scans far off centre toward low satellites. A tilt moves the scan range toward where the satellites usually are."
    },
    {
     "id": "p7-q6",
     "lesson": "m6-4",
     "type": "mcq",
     "q": "Why must an NGSO terminal avoid pointing close to the GEO arc?",
     "options": [
      "GEO satellites block the view of the sky.",
      "Its main beam, which no design can suppress, would point at GEO satellites and could interfere with them, so it lowers power or switches to another satellite.",
      "The GEO arc is reserved for aircraft.",
      "Signals bounce off the GEO arc."
     ],
     "correct": 1,
     "explanation": "GSO-arc avoidance protects GEO systems from the terminal's main beam."
    },
    {
     "id": "p7-q7",
     "lesson": "m6-5",
     "type": "mcq",
     "q": "Why does a dish with a narrower beam need more accurate pointing than a wider-beam panel?",
     "options": [
      "Dishes are heavier.",
      "The allowed pointing error is a fraction of the beamwidth, so a narrower beam leaves less room for error.",
      "Panels do not need pointing.",
      "Dishes move faster."
     ],
     "correct": 1,
     "explanation": "Pointing loss grows with the square of the error measured in beamwidths. Higher gain brings a tighter pointing duty."
    },
    {
     "id": "p7-q8",
     "lesson": "m6-6",
     "type": "mcq",
     "q": "What does an STC (supplemental type certificate) approve for an aircraft terminal?",
     "options": [
      "The equipment alone, on a test bench.",
      "A specific installation on a specific aircraft type, as airworthy.",
      "The satellite operator.",
      "The radio licence only."
     ],
     "correct": 1,
     "explanation": "DO-160 qualifies the equipment against the flight environment. An STC approves the installation on the aircraft."
    },
    {
     "id": "p7-q9",
     "lesson": "m6-7",
     "type": "mcq",
     "q": "According to the terminal comparison, what is the dish's real advantage over a consumer panel?",
     "options": [
      "Much higher peak throughput.",
      "Availability: the dish keeps a better link in poor conditions, while peak throughput is often similar.",
      "Lower price in every case.",
      "Smaller size."
     ],
     "correct": 1,
     "explanation": "The dish-versus-panel choice is mainly about availability, not throughput."
    },
    {
     "id": "p7-q10",
     "lesson": "m6-1",
     "type": "calc",
     "q": "At a fixed wavelength and efficiency, a dish's diameter is doubled. By how much does its gain change, in dB?",
     "answer": "It increases by about 6 dB.",
     "working": [
      "Gain grows with the antenna area, and area grows with the square of the diameter.",
      "Doubling the diameter multiplies the area, and so the gain, by 2² = 4.",
      "10 × log₁₀(4) = 6.02 dB, about 6 dB."
     ],
     "explanation": "A bigger dish collects more signal and makes a narrower beam."
    }
   ]
  },
 "8": {
   "n": 8,
   "name": "Networks, laser links and ground stations",
   "last": "rf-24",
   "next": {
    "file": "mobile/mobile-1.html",
    "title": "Orientation: LEO, MEO, IRIS² & Starlink",
    "part": 9
   },
   "pass": 7,
   "questions": [
    {
     "id": "p8-q1",
     "lesson": "m7-1",
     "type": "mcq",
     "q": "Why can a bent-pipe LEO constellation not serve a ship in the middle of an ocean?",
     "options": [
      "Ships cannot carry antennas.",
      "The satellite must see the ship and a gateway at the same time, and far out at sea no gateway is close enough.",
      "Ocean water blocks satellite signals.",
      "Bent-pipe satellites cannot fly over oceans."
     ],
     "correct": 1,
     "explanation": "A bent pipe relays straight to the ground. Without laser links, the user and a gateway must share one satellite's view."
    },
    {
     "id": "p8-q2",
     "lesson": "m7-2",
     "type": "mcq",
     "q": "Why must an optical inter-satellite link aim slightly ahead of where the other satellite appears to be?",
     "options": [
      "To avoid the Sun.",
      "Light takes a few milliseconds to cross, and the other satellite moves during that time, so the beam must go where it will be.",
      "Because lasers bend in space.",
      "To reduce power."
     ],
     "correct": 1,
     "explanation": "This is the point-ahead angle. The beam is narrow, so the aim must be exact."
    },
    {
     "id": "p8-q3",
     "lesson": "m7-3",
     "type": "mcq",
     "q": "What makes the constant changes in a LEO laser-link network (churn) manageable?",
     "options": [
      "The changes are random but rare.",
      "The changes are predictable: every link's future state can be worked out from the orbits, so routes can be planned ahead.",
      "Ground stations stop the changes.",
      "The links never change."
     ],
     "correct": 1,
     "explanation": "The network changes all the time, but on a known schedule set by orbital mechanics."
    },
    {
     "id": "p8-q4",
     "lesson": "m7-4",
     "type": "mcq",
     "q": "Why is OSPF, a common internet routing protocol, a poor fit for a LEO mesh?",
     "options": [
      "It cannot handle optical links.",
      "It reacts to each change by flooding updates and recomputing, and the mesh changes constantly, so it would never settle.",
      "It only works with IPv6.",
      "It is too fast."
     ],
     "correct": 1,
     "explanation": "Terrestrial protocols assume changes are rare events. In a constellation, change is continuous but predictable, so routes are computed in advance."
    },
    {
     "id": "p8-q5",
     "lesson": "m7-5",
     "type": "mcq",
     "q": "How does segment routing decide the path of a packet?",
     "options": [
      "Each satellite looks up the destination and picks the next hop from its own table.",
      "The source writes the path into the packet as a list of segments, and each satellite forwards to the next one on the list.",
      "The packet is broadcast to all satellites.",
      "The ground station sends each packet by hand."
     ],
     "correct": 1,
     "explanation": "The path travels with the packet, so a flow can be steered without changing the tables of the satellites in between."
    },
    {
     "id": "p8-q6",
     "lesson": "m7-6",
     "type": "mcq",
     "q": "Why can TCP slow down badly after a satellite handover?",
     "options": [
      "TCP cannot work over satellites.",
      "TCP treats any lost packet as a sign of congestion and cuts its sending rate, even when the loss came from the handover.",
      "Handovers change the IP address.",
      "TCP waits for the satellite to return."
     ],
     "correct": 1,
     "explanation": "Handover loss is a change of path, not overload, but ordinary TCP cannot tell the difference."
    },
    {
     "id": "p8-q7",
     "lesson": "m8-1",
     "type": "mcq",
     "q": "What does the feeder link carry?",
     "options": [
      "Only control commands.",
      "The combined traffic of all the user beams the satellite is serving.",
      "Only one user's data.",
      "Power to the satellite."
     ],
     "correct": 1,
     "explanation": "The feeder link is a trunk between the satellite and its gateway, so it needs much more bandwidth than any single user link."
    },
    {
     "id": "p8-q8",
     "lesson": "m8-2",
     "type": "mcq",
     "q": "How does site diversity keep feeder links working in heavy rain?",
     "options": [
      "It uses bigger dishes.",
      "Several gateways are placed far enough apart that rain rarely hits all of them at once, and the feeder uses one that is clear.",
      "It waits for the rain to stop.",
      "It switches to GEO."
     ],
     "correct": 1,
     "explanation": "Availability is bought with geography. The sites must also be close enough for one satellite to see them together."
    },
    {
     "id": "p8-q9",
     "lesson": "m8-4",
     "type": "mcq",
     "q": "Why must the TT&C (telemetry, tracking and command) link work through the satellite's small omnidirectional antenna?",
     "options": [
      "Omnidirectional antennas are cheaper.",
      "It must work even when the satellite cannot point its main antennas, for example just after release, in safe mode or while tumbling.",
      "The main antennas are only for lasers.",
      "It carries the user data."
     ],
     "correct": 1,
     "explanation": "TT&C is the control link, and it has to work in exactly the situations where the satellite is not healthy."
    },
    {
     "id": "p8-q10",
     "lesson": "m8-4",
     "type": "calc",
     "q": "A fleet has 1,584 satellites, and each needs 4 ground contacts per day. How many contacts is that per day?",
     "answer": "6,336 contacts per day.",
     "working": [
      "Contacts per day = number of satellites × contacts per satellite per day.",
      "1,584 × 4 = 6,336."
     ],
     "explanation": "That is one contact about every 14 seconds, all day. This is why large fleets rely on autonomy instead of a contact for every routine task."
    }
   ]
  },
 "10": {
   "n": 10,
   "name": "Regulation, safety, economics and case studies",
   "last": "q1-10",
   "next": null,
   "pass": 7,
   "questions": [
    {
     "id": "p10-q1",
     "lesson": "q1-5",
     "type": "mcq",
     "q": "What was the main business assumption behind the original Iridium that turned out to be wrong?",
     "options": [
      "That satellites could cover the poles.",
      "That mobile phone networks would stay split into incompatible regional systems, so travellers would need one global phone.",
      "That launch costs would rise.",
      "That people would not want mobile phones."
     ],
     "correct": 1,
     "explanation": "GSM spread worldwide and allowed roaming, so the fragmented market Iridium was built for disappeared during its long development."
    },
    {
     "id": "p10-q2",
     "lesson": "q1-5",
     "type": "mcq",
     "q": "What does the lesson mean by 'the terminal is the product'?",
     "options": [
      "Satellites are sold directly to users.",
      "Users deal with the terminal, not the satellite, so its size, price, ease of use and indoor coverage decide whether they adopt the service.",
      "Only the terminal maker earns money.",
      "The terminal must be made by the satellite builder."
     ],
     "correct": 1,
     "explanation": "Iridium's satellites worked well, but its bulky, costly handset that did not work indoors put customers off."
    },
    {
     "id": "p10-q3",
     "lesson": "q1-6",
     "type": "mcq",
     "q": "How did Teledesic end?",
     "options": [
      "It launched all 840 satellites.",
      "It was cancelled in 2002 without launching a single satellite.",
      "It merged with Iridium and kept flying.",
      "It became a GEO operator."
     ],
     "correct": 1,
     "explanation": "Teledesic shrank from 840 to 288 satellites, then closed after the dot-com crash, with no satellite launched."
    },
    {
     "id": "p10-q4",
     "lesson": "q1-6",
     "type": "mcq",
     "q": "Why did O3b choose medium Earth orbit (MEO), at about 8,062 km?",
     "options": [
      "MEO has no radiation.",
      "It gave much lower delay than GEO while each satellite covered a wide area, so a small fleet could serve the equatorial belt.",
      "MEO satellites stay fixed in the sky.",
      "It was the cheapest orbit to reach."
     ],
     "correct": 1,
     "explanation": "MEO sits between LEO and GEO: lower delay than GEO, and wider coverage per satellite than LEO."
    },
    {
     "id": "p10-q5",
     "lesson": "q1-6",
     "type": "mcq",
     "q": "In the lesson's failure taxonomy, what was O3b Gen1's main problem?",
     "options": [
      "The technology did not work.",
      "Its finances: the system worked and found customers, but its debts could not wait for revenue to grow, and SES took it over.",
      "It launched no satellites.",
      "It chose the wrong market."
     ],
     "correct": 1,
     "explanation": "The lesson calls it the right idea with the wrong balance sheet."
    },
    {
     "id": "p10-q6",
     "lesson": "q1-7",
     "type": "mcq",
     "q": "What is Starlink's main structural advantage, according to the lesson?",
     "options": [
      "It was the first satellite company.",
      "Vertical integration: SpaceX builds its own satellites and launches them on its own rockets, at its own cost.",
      "It uses GEO satellites.",
      "It has no competitors."
     ],
     "correct": 1,
     "explanation": "Owning the rockets, factories, terminals and gateways lets Starlink launch and upgrade cheaply and often."
    },
    {
     "id": "p10-q7",
     "lesson": "q1-8",
     "type": "mcq",
     "q": "What was true of the first-generation OneWeb satellites?",
     "options": [
      "They had laser links between satellites.",
      "They had no links between satellites, so all traffic went down to a ground gateway, a bent-pipe design.",
      "They flew at 550 km.",
      "They served only home users."
     ],
     "correct": 1,
     "explanation": "OneWeb Gen1 flew at about 1,200 km in near-polar orbits and relied on a network of gateways."
    },
    {
     "id": "p10-q8",
     "lesson": "q1-9",
     "type": "mcq",
     "q": "What does the lesson call Amazon Leo's defining commercial advantage?",
     "options": [
      "Polar coverage.",
      "Its link with AWS, Amazon's cloud business, which can bring satellite traffic straight into the cloud.",
      "Owning its own rockets from the start.",
      "The lowest satellite altitude."
     ],
     "correct": 1,
     "explanation": "Amazon Leo's shells focus on mid-latitudes, and the lesson presents AWS integration as its key selling point."
    },
    {
     "id": "p10-q9",
     "lesson": "q1-10",
     "type": "mcq",
     "q": "What is the defining technical feature of Telesat Lightspeed?",
     "options": [
      "It has no ground stations.",
      "A full mesh of optical links between satellites, planned from the first satellite.",
      "It uses GEO satellites.",
      "It serves only consumers."
     ],
     "correct": 1,
     "explanation": "Every Lightspeed satellite is designed with four optical links, so the network can route traffic across oceans without a gateway in between."
    },
    {
     "id": "p10-q10",
     "lesson": "q1-5",
     "type": "calc",
     "q": "The original Iridium needed about 500,000 subscribers to break even. Its peak before bankruptcy was about 50,000. What fraction of the needed subscribers did it reach?",
     "answer": "About one tenth, or 10%.",
     "working": [
      "Fraction = peak subscribers / subscribers needed.",
      "50,000 / 500,000 = 0.1.",
      "0.1 = 10%, or one tenth."
     ],
     "explanation": "Iridium reached only about a tenth of the customers its debts required."
    }
   ]
  }
};
