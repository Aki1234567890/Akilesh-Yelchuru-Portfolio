const projects = [
  {
    "key": "raptor",
    "title": "Project RAPTOR",
    "role": "Aerodynamics Lead Engineer",
    "org": "Florida Institute of Technology | Senior Design",
    "status": "Preliminary design and development",
    "overview": "RAPTOR explores rocket-assisted delivery of an autonomous UAV for rapid aerial reconnaissance, disaster response and access to difficult terrain. The complete system integrates a delivery vehicle, payload deployment, rocket recovery, UAV propulsion, autonomous stabilization, target observation, communications and data collection. The objectives are integrated and remain subject to flight demonstration."
  },
  {
    "key": "lunabotics",
    "title": "NASA Lunabotics Rover",
    "role": "Structures Lead; former Mechanical Systems Engineer",
    "org": "Panther Robotics | Florida Tech",
    "status": "Physical prototype development and testing",
    "overview": "A terrestrial competition rover explores lunar regolith traversal, excavation, material transport and deposition. Loose granular terrain introduces traction, sinkage, slip, power and load-path challenges. Quad-screw mobility and an excavation system are integrated within a restrictive mass and power envelope. This is not a lunar flight rover."
  },
  {
    "key": "panther-rocket-lab",
    "title": "Panther Rocket Lab",
    "role": "Aerodynamics and Propulsion Engineer",
    "org": "Florida Institute of Technology",
    "status": "Developmental flight testing",
    "overview": "The collegiate experimental rocket program develops progressively higher-altitude vehicles toward a long-term Karman-line objective (approximately 100 km). Developmental launches support telemetry collection, flight-performance assessment and simulation-to-flight correlation."
  },
  {
    "key": "bifrost",
    "title": "Project BIFROST",
    "role": "Lead Systems Engineer; Proposal Review Chair",
    "org": "NASA L'SPACE NPWEE",
    "status": "Technology proposal / conceptual development",
    "overview": "A hybrid lunar positioning, navigation and timing (PNT) architecture combines orbiting nodes and surface beacons to reduce reliance on Earth-based Deep Space Network services. Target applications include polar exploration, astronauts, surface vehicles and orbital spacecraft. Orbital nodes provide wider coverage; local beacons improve localized navigation. The proposed network considers ranging modes, sensor fusion and distributed corrections."
  },
  {
    "key": "venus-aerobot",
    "title": "Venus Aerobot",
    "role": "Mechanical, Thermal and CDH Engineer",
    "org": "NASA L'SPACE Mission Concept Academy",
    "status": "Preliminary Design Review",
    "overview": "A low-mass atmospheric exploration platform is conceived for the demanding Venus environment, integrating scientific payloads, mechanical structure, thermal protection, power, communications and command-and-data-handling (CDH). The design considers spacecraft mass, volume, materials, survivability and interfaces."
  },
  {
    "key": "orbit-optimization",
    "title": "Low-Thrust LEO-to-GEO Transfer",
    "role": "Complete MATLAB software development and integration (reported)",
    "org": "Florida Tech | AEE 4263 Space Flight Mechanics",
    "status": "Completed numerical simulation",
    "overview": "A continuous electric-propulsion transfer raises a spacecraft from inclined 250 km low Earth orbit to near-equatorial GEO while reducing eccentricity and inclination. The coupled seven-state ECI model integrates position, velocity and mass; thrust feedback, mass depletion and mission constraints are propagated together."
  },
  {
    "key": "adcs",
    "title": "Satellite Attitude Control",
    "role": "Complete MATLAB software development and integration (reported)",
    "org": "Florida Tech | AEE 4807 Space Vehicle Control",
    "status": "Integrated computational simulation",
    "overview": "A six-satellite constellation represents an observation mission targeting a moving Airbus Beluga. The mission sequence involves nominal sun pointing, predictive slew, tracking, an image-event flag, storage and modeled downlink. It integrates orbit/target geometry, rigid-body control, reaction wheel constraints and communication routing."
  },
  {
    "key": "glider",
    "title": "High-Performance Glider",
    "role": "Aerodynamic and Mechanical Designer",
    "org": "Florida Tech",
    "status": "Physical prototype and testing",
    "overview": "A lightweight unpowered fixed-wing glider seeks aerodynamic efficiency and horizontal range under limited energy, geometry and structural constraints. The design integrates wing, fuselage, stabilizers, composite support and mass distribution; low-Reynolds-number behavior influences airfoil performance."
  },
  {
    "key": "nar-l1",
    "title": "NAR Level 1 Certification",
    "role": "Independent Designer and Builder",
    "org": "National Association of Rocketry",
    "status": "Certification achieved",
    "overview": "An independent rocket certification required design, fabrication, preflight verification, successful physical flight and safe recovery. The emphasis was reliable operation rather than maximum altitude."
  },
  {
    "key": "self-balancing-rocket",
    "title": "Self-Balancing Rocket",
    "role": "Mechanical and Controls Developer",
    "org": "Independent engineering project",
    "status": "Ongoing concept and prototype development",
    "overview": "A personal engineering project investigates maintaining a commanded orientation through inertial sensing, embedded feedback and electromechanical actuation. The project connects rigid-body dynamics, sensor estimation, real-time software and mechanical design."
  },
  {
    "key": "vex-u-robotics",
    "title": "VEX U Over Under (2023–2024)",
    "role": "Mechanical Systems Engineer",
    "org": "Florida Tech collegiate robotics",
    "status": "Competitive hardware development",
    "overview": "PNTHR built two robots for VEX U Over Under. The wide chassis uses a low front intake to collect Triballs. High Roller carries its rollers on a raised mast. Both robots use climbing arms for endgame elevation. The models are proportional reconstructions based on competition photographs."
  },
  {
    "key": "vex-u-over-under",
    "title": "VEX U Over Under · Mechanisms (2023–2024)",
    "role": "Mechanical Designer and Systems Integrator",
    "org": "VEX competition robotics",
    "status": "Competition hardware · 2023–2024",
    "overview": "The two PNTHR robots use different roller layouts to handle Triballs. The red gears turn the climbing arms into position. When an arm bears on the elevation bar, the bar supports the chassis through the arm pivot. The competition photographs show both robots suspended above the field."
  },
  {
    "key": "hubble-cad",
    "title": "Hubble Space Telescope",
    "role": "Complete CAD modeling and assembly (reported)",
    "org": "Florida Tech | MEE 2024 Solids Modeling",
    "status": "Completed native CAD deliverable",
    "overview": "A complex space observatory is represented through individual parametric hardware models and hierarchical assemblies. The reference architecture includes telescope optics, spacecraft structural packaging, power generation, communications, attitude determination and scientific instrumentation. This is a geometric model, not an original functional or flight-certified telescope."
  },
  {
    "key": "vise",
    "title": "Mechanical Vise and Bench Clamp",
    "role": "Complete CAD modeling and assembly (reported)",
    "org": "Florida Tech | MEE 2024 Mini Project 4",
    "status": "Completed CAD drawings",
    "overview": "A workholding mechanism represents a stationary and moving jaw, guided translation and threaded rotary-to-linear actuation. A separate mounting clamp secures the mechanism to a support surface, emphasizing mechanical interfaces, thread geometry and functional alignment."
  },
  {
    "key": "virtual-motor",
    "title": "Virtual Motor Performance Tool",
    "role": "MATLAB Software Developer (reported)",
    "org": "Independent computational project",
    "status": "Documented scope; implementation unverified",
    "overview": "The proposed computational engineering application explores performance estimation and statistical variability. It connects deterministic predictions with uncertainty propagation to understand the influence of manufacturing and material variability on modeled outputs."
  }
];
