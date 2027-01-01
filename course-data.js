// LEOAF course: single source of lesson order.
// Edit this file, then run /workspace/leoaf/stage1-work/apply.py to refresh static copies.
(function () {
  var M = function (m, from, to) { var a = []; for (var i = from; i <= to; i++) a.push('m' + m + '-' + i); return a; };
  var RF = function (from, to) { var a = []; for (var i = from; i <= to; i++) a.push('rf-' + i); return a; };
  var MOB = function (from, to) { var a = []; for (var i = from; i <= to; i++) a.push('mobile-' + i); return a; };

  var parts = [
    { name: 'The big picture', purpose: 'See why LEO constellations exist and how orbit, delay, cost and spectrum shape a satellite system.', prereq: 'None. Start here.', lessons: M(1, 1, 7) },
    { name: 'Radio waves and signals', purpose: 'Learn how radio waves carry information, and how to use decibels, frequency and modulation.', prereq: 'Part 1, or start here if you only want the radio physics.', lessons: RF(1, 11) },
    { name: 'Orbits and constellations', purpose: 'Calculate how satellites move, what a ground observer sees, and how many satellites give coverage.', prereq: 'Part 1.', lessons: M(2, 1, 7) },
    { name: 'Link budgets', purpose: 'Work out whether enough signal reaches a receiver, allowing for noise, weather and interference.', prereq: 'Part 2 (waves and decibels) and Part 3 (slant range).', lessons: ['rf-17', 'm4-1', 'rf-19', 'm4-2', 'rf-20', 'm4-3', 'm4-4', 'm4-5', 'm4-6', 'm4-7'] },
    { name: 'Satellites and payloads', purpose: 'See how a satellite is built and how its payload processes signals and forms beams.', prereq: 'Parts 3 and 4.', lessons: ['m3-1', 'm3-2', 'rf-21', 'm3-3', 'm3-4', 'm3-5', 'm3-6'] },
    { name: 'Waveforms and access', purpose: 'Turn a link budget into data rate, and see how many users share a radio channel.', prereq: 'Part 2 (modulation and I/Q) and Part 4 (C/N₀). Part 5 is useful for beams and payloads.', lessons: ['m5-1', 'rf-12', 'm5-2', 'rf-16', 'm5-3', 'm5-4', 'rf-13', 'rf-14', 'rf-15', 'm5-5', 'm5-6', 'rf-23', 'm5-7'] },
    { name: 'User terminals and antennas', purpose: 'Understand how user terminals track moving satellites and hand over between them.', prereq: 'Parts 4, 5 and 6.', lessons: ['m6-1', 'm6-2', 'rf-18', 'm6-3', 'm6-4', 'm6-5', 'm6-6', 'm6-7'] },
    { name: 'Networks, laser links and ground stations', purpose: 'Follow data across laser links and down through gateways, and see how a fleet is operated.', prereq: 'Parts 3, 4, 6 and 7.', lessons: M(7, 1, 7).concat(M(8, 1, 7), ['rf-24']) },
    { name: '5G NTN and direct-to-device', purpose: 'Learn how satellites connect directly to ordinary phones, and how 5G NTN integrates with a mobile network.', prereq: 'Parts 3, 4, 6 and 8.', recap: ['m5-5', 'm5-6'], lessons: MOB(1, 4).concat(['rf-22'], MOB(5, 5), ['mobile-11'], MOB(6, 8), ['mobile-12'], MOB(9, 10)) },
    { name: 'Regulation, safety, economics and case studies', purpose: 'Put the technical system into its regulatory, operational and commercial setting.', prereq: 'Earlier parts as needed for each case study.', lessons: ['q1-5', 'q1-6', 'q1-7', 'q1-8', 'q1-9', 'q1-10'] }
  ];

  var titles = {
    "m1-1": ["Why did internet from space take so long?", "m1-1"],
    "m1-2": ["How high should a satellite fly?", "m1-2"],
    "m1-3": ["Why does a signal take so long to come back?", "m1-3"],
    "m1-4": ["Why use more than one orbit?", "m1-4"],
    "m1-5": ["How do GEO and LEO make money?", "m1-5"],
    "m1-6": ["Who is allowed to use the radio waves?", "m1-6"],
    "m1-7": ["How do you choose a satellite system?", "m1-7"],
    "m2-1": ["Kepler & Newton: The Two-Body Foundation", "m2-1"],
    "m2-2": ["Real Orbits: Perturbations & Orbital Elements", "m2-2"],
    "m2-3": ["Ground Tracks & Doppler", "m2-3"],
    "m2-4": ["Walker Patterns & Coverage Geometry", "m2-4"],
    "m2-5": ["Station-Keeping & Orbital Decay", "m2-5"],
    "m2-6": ["Launch & Deployment Logistics", "m2-6"],
    "m2-7": ["Constellation Architecture Synthesis", "m2-7"],
    "m3-1": ["Bus Architecture: Power, Structure & Thermal", "m3-1"],
    "m3-2": ["ADCS & Propulsion", "m3-2"],
    "m3-3": ["Payload Architectures: Transparent vs Regenerative", "m3-3"],
    "m3-4": ["Multibeam Antennas & Phased Arrays", "m3-4"],
    "m3-5": ["Frequency Reuse, Beam-Hopping & Flexible Payloads", "m3-5"],
    "m3-6": ["Manufacturing at Scale", "m3-6"],
    "m4-1": ["The Link Budget: EIRP, Path Loss & G/T", "m4-1"],
    "m4-2": ["Noise: Sources, Temperature & the Receiver Chain", "m4-2"],
    "m4-3": ["Frequency Bands: Ka, Ku, V & E — Tradeoffs", "m4-3"],
    "m4-4": ["Propagation, Rain Fade & Atmospherics", "m4-4"],
    "m4-5": ["Ionosphere, Scintillation & Space Weather", "m4-5"],
    "m4-6": ["Interference: EPFD, C/I & Co-Channel Physics", "m4-6"],
    "m4-7": ["Link Budget Synthesis: The Full Engine", "m4-7"],
    "m5-1": ["Waveforms & Modulation Fundamentals", "m5-1"],
    "m5-2": ["MODCOD & Adaptive Coding/Modulation", "m5-2"],
    "m5-3": ["Multiple Access & Scheduling", "m5-3"],
    "m5-4": ["DVB-S2X vs Proprietary Air Interfaces", "m5-4"],
    "m5-5": ["The 3GPP NTN Air Interface", "m5-5"],
    "m5-6": ["Direct-to-Device Physical Layer", "m5-6"],
    "m5-7": ["Synthesis: Throughput per Beam", "m5-7"],
    "m6-1": ["The Terminal Design Problem", "m6-1"],
    "m6-2": ["Phased Arrays: Elements & the Array Factor", "m6-2"],
    "m6-3": ["Beamforming Architectures", "m6-3"],
    "m6-4": ["Scan Loss, Skew & the Regulatory Mask", "m6-4"],
    "m6-5": ["Pointing, Tracking & Handover Dynamics", "m6-5"],
    "m6-6": ["Terminal Types & Aviation Certification", "m6-6"],
    "m6-7": ["Synthesis: The Terminal Trade Space", "m6-7"],
    "m7-1": ["Bent-Pipe vs Mesh: The Architecture Decision", "m7-1"],
    "m7-2": ["Optical Inter-Satellite Links: Physics & Pointing", "m7-2"],
    "m7-3": ["The ISL Topology & Its Dynamics", "m7-3"],
    "m7-4": ["Routing Under Churn", "m7-4"],
    "m7-5": ["SDN & Segment Routing in Space", "m7-5"],
    "m7-6": ["End-to-End Latency & the Transport Layer", "m7-6"],
    "m7-7": ["Synthesis: The Routing & Latency Model", "m7-7"],
    "m8-1": ["The Gateway & the Feeder Link", "m8-1"],
    "m8-2": ["Site Diversity & Feeder-Link Availability", "m8-2"],
    "m8-3": ["Gateway Placement & the PoP Topology", "m8-3"],
    "m8-4": ["TT&C at Scale", "m8-4"],
    "m8-5": ["Early-Orbit Operations & Commissioning", "m8-5"],
    "m8-6": ["Anomalies, Playbooks & Automated Fleet Operations", "m8-6"],
    "m8-7": ["Synthesis: The Ground & Operations Model", "m8-7"],
    "rf-1": ["What is an electromagnetic wave?", "rf-1"],
    "rf-2": ["From digital bits to electromagnetic waves", "rf-2"],
    "rf-3": ["The Electromagnetic Spectrum", "rf-3"],
    "rf-4": ["Power, Energy and Decibels", "rf-4"],
    "rf-5": ["Frequency Bands and Allocation", "rf-5"],
    "rf-6": ["Carriers, Channels and Bandwidth", "rf-6"],
    "rf-7": ["Time Domain vs. Frequency Domain", "rf-7"],
    "rf-8": ["Multiplexing and Spectrum Sharing", "rf-8"],
    "rf-9": ["From Bits to Electromagnetic Signals", "rf-9"],
    "rf-10": ["Modulation Fundamentals", "rf-10"],
    "rf-11": ["I/Q and QAM", "rf-11"],
    "rf-12": ["Bandwidth and Data Throughput", "rf-12"],
    "rf-13": ["OFDM from First Principles", "rf-13"],
    "rf-14": ["Building an OFDM Waveform", "rf-14"],
    "rf-15": ["OFDMA and Resource Allocation", "rf-15"],
    "rf-16": ["Making Communication Reliable", "rf-16"],
    "rf-17": ["Antennas and Polarization", "rf-17"],
    "rf-18": ["Phased Arrays, Beamforming and MIMO", "rf-18"],
    "rf-19": ["Propagation and Link Budgets", "rf-19"],
    "rf-20": ["Inside a Radio Transceiver", "rf-20"],
    "rf-22": ["LEO and 5G NTN", "rf-22"],
    "rf-23": ["Wi-Fi and Terrestrial 5G", "rf-23"],
    "rf-24": ["End-to-End Connectivity Architecture", "rf-24"],
    "rf-21": ["GEO and MEO Satellite Communications", "rf-21"],
    "mobile-1": ["Orientation: LEO, MEO, IRIS² & Starlink", "mobile-1"],
    "mobile-2": ["The Direct-to-Device Landscape", "mobile-2"],
    "mobile-3": ["Closing the Link to a Handset", "mobile-3"],
    "mobile-4": ["The 3GPP NTN Standard, Plainly", "mobile-4"],
    "mobile-5": ["Payload for D2D: What's Actually New", "mobile-5"],
    "mobile-6": ["Core Network Integration", "mobile-6"],
    "mobile-7": ["O-RAN, SMO & Orchestration", "mobile-7"],
    "mobile-8": ["Architecture Comparison, Revisited", "mobile-8"],
    "mobile-9": ["In-Service Operations & Troubleshooting", "mobile-9"],
    "mobile-10": ["Field Vocabulary", "mobile-10"],
    "mobile-11": ["Can a small sensor talk to a satellite?", "mobile-11"],
    "mobile-12": ["What happens when the satellite moves on?", "mobile-12"],
    "q1-5": ["Historical Failures — Iridium Original", "q1-5"],
    "q1-6": ["Historical Failures — Teledesic & O3b Gen1", "q1-6"],
    "q1-7": ["Starlink", "q1-7"],
    "q1-8": ["OneWeb", "q1-8"],
    "q1-9": ["Amazon Leo", "q1-9"],
    "q1-10": ["Telesat Lightspeed", "q1-10"]
  };
  var open = ['m1-1', 'rf-1'];

  var planned = {
    10: ['Space debris, conjunctions, space situational awareness and disposal', 'Satellite and NTN security: jamming, spoofing and resilience', 'ITU regulation: filings, EPFD and direct-to-device rules', 'Constellation economics and cost per bit']
  };

  var byId = {}, all = [];
  parts.forEach(function (p, i) {
    p.n = i + 1;
    p.planned = planned[p.n] || [];
    p.items = p.lessons.map(function (id, j) {
      var file = id.indexOf('rf-') === 0 ? 'electro/' + id + '.html' : id.indexOf('mobile-') === 0 ? 'mobile/' + id + '.html' : id + '.html';
      var t = titles[id];
      var l = {
        id: id, file: file, title: t[0],
        open: open.indexOf(id) >= 0,
        // user_progress.section value (single source of truth for progress tracking).
        progressId: t[1] || id,
        part: p.n, x: j + 1, y: p.lessons.length
      };
      byId[id] = l; all.push(l); return l;
    });
  });

  var script = document.currentScript;
  var root = script ? new URL('.', script.src) : new URL('.', location.href);
  function url(file) { return new URL(file, root).href; }
  // One ordered sequence for everyone; earlier core-path choices no longer change it.
  function isCore() { return false; }
  function setCore(on) {}
  function sequence(coreOnly) { return all; }
  function neighbours(l, coreOnly) {
    var i = all.indexOf(l);
    var list = coreOnly ? sequence(true) : all;
    var before = list.filter(function (o) { return all.indexOf(o) < i; });
    var after = list.filter(function (o) { return all.indexOf(o) > i; });
    var coreAfter = all.filter(function (o, k) { return k > i && o.core; });
    return { prev: before.length ? before[before.length - 1] : null, next: after.length ? after[0] : null, nextCore: coreAfter.length ? coreAfter[0] : null };
  }
  window.LEOAF_COURSE = { parts: parts, all: all, byId: byId, url: url, isCore: isCore, setCore: setCore, sequence: sequence, neighbours: neighbours };
})();
