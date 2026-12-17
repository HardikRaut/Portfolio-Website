/**
 * Initial Central Data Store for Hardik Raut Portfolio
 * Based on Discription.md specifications
 */

export const INITIAL_DATA = {
  config: {
    name: "Hardik Raut",
    title: "Independent Deep-Tech Builder",
    supportingTitle: "Engineer · Researcher · Inventor",
    tagline: "Building experimental technology across space systems, propulsion, robotics, electronics and manufacturing.",
    bio: "I work across space systems, propulsion, robotics, electronics and manufacturing — turning ideas into experiments, prototypes and physical systems.",
    aboutHeading: "I like building things that shouldn't be easy to build.",
    aboutBio: "My formal background is in manufacturing engineering, but the problems I am interested in rarely belong to a single discipline. I move between mechanical design, simulation, electronics, robotics, manufacturing and space systems depending on what needs to be built. Rather than specializing in narrow boundaries, I focus on the end-to-end cycle: understanding the underlying physics, designing mechanisms in CAD, machining and fabricating prototypes, writing embedded firmware, and setting up experimental test rigs to measure what actually happens.",
    email: "hardikrautworkspace08@gmail.com",
    linkedin: "https://www.linkedin.com/in/hardik-raut-09164936b",
    location: "Nagpur, India",
    currentlyBuilding: "Experimental propulsion systems and compact spacecraft mechanisms.",
    currentlyBuildingDate: "December 2026",
    currentlyThinking: [
      "Space manufacturing",
      "Micropropulsion",
      "Robotics & Kinematics",
      "Advanced manufacturing",
      "Optical computing",
      "AI-assisted engineering"
    ],
    philosophy: {
      headline: "Think. Build. Test. Learn.",
      text: "Most of my work moves through the same cycle: an idea, a sketch, a CAD model, a prototype, a test, a failure and another iteration."
    }
  },

  projects: [
    {
      id: "01",
      slug: "deployable-boom-mechanism",
      title: "A Controlled Retractable Boom Deployer with Dual-Spindle Freewheel Drive",
      projectNumber: "PROJECT 01",
      category: "Space Systems",
      subcategory: "Deployable Mechanisms",
      year: "2025",
      status: "Operational Prototype",
      statusType: "active",
      featured: true,
      heroImage: "assets/images/hero_boom.jpg",
      shortDescription: "A reversible, sensor-free CubeSat boom deployer that uses two freewheel-clutched spindles and a self-tensioning ribbon to extend and retract structures without motors' active feedback.",
      leadQuote: "A reversible, sensor-free CubeSat boom deployer that uses two freewheel-clutched spindles and a self-tensioning ribbon to extend and retract structures without motors' active feedback.",
      overview: "Most CubeSat booms deploy once and never come back — spring-driven, irreversible, and prone to shock loads. This project is a dual-spindle mechanism that deploys and retracts a boom repeatably, using only mechanical clutches and ribbon tension to self-regulate speed and prevent \"blossoming\" — no motors controlling direction, no electronic feedback loop.",
      
      story: {
        problem: `Most CubeSat booms deploy once and never come back — spring-driven, irreversible, and prone to shock loads. Traditional deployers either occupy excessive payload volume, risk catastrophic high-velocity disturbance torques during release, or cannot retract deployed sensors and solar arrays for re-stowage or orbit re-entry.`,
        
        idea: `<p>A dual-spindle mechanism that deploys and retracts a boom repeatably, using only mechanical clutches and ribbon tension to self-regulate speed and prevent blossoming — no motors controlling direction, no electronic feedback loop.</p>
        <p style="margin-top: 1rem; font-weight: 600; color: var(--text-primary);">Key Highlights:</p>
        <ul>
          <li>Mechanically synchronized dual-spindle architecture for fully reversible boom deployment</li>
          <li>Bidirectional freewheel clutches provide passive torque regulation and overspeed protection — no active control needed</li>
          <li>Tension-driven ribbon actuation inherently suppresses boom "blossoming" without compression rollers</li>
          <li>Compact sub-1U footprint (94 × 94 × 41.5 mm), validated through a fully 3D-printed prototype</li>
          <li>Demonstrated 1 metre of repeatable deployment/retraction travel with vibration-free, synchronized motion</li>
        </ul>`,

        engineering: `<p>Two identical spindle assemblies — a Boom Spindle and a Ribbon Spindle — each contain a one-way freewheel clutch made of hinged, spring-loaded drive pins that engage ratchet grooves inside the hub. During deployment, the ribbon spindle winds in, pulling the ribbon and unspooling the boom while the boom spindle freewheels.</p>
        <p>During retraction, the roles reverse: the boom spindle drives and rewinds both boom and ribbon while the ribbon spindle freewheels. Both clutch housings stay geared together at a fixed 2:1 ratio, so the system self-regulates — if either hub tries to spin faster than its housing (overspeed), the pins lock instantly, halting it. The ribbon itself does double duty as both the power-transmission element and the tensioning element, which is what suppresses blossoming without needing rollers or springs.</p>
        <figure class="chapter-media-frame" style="margin-top: 1.75rem;">
          <div class="project-img-frame" style="cursor: zoom-in;" data-img-zoom="assets/images/Boom Deployer/boom-deployer-working-explanation.png">
            <img src="assets/images/Boom Deployer/boom-deployer-working-explanation.png" alt="Dual-Spindle Freewheel Drive Functional Working Explanation" loading="lazy" />
          </div>
          <figcaption style="font-family: var(--font-mono); font-size: 0.78rem; color: var(--text-muted); margin-top: 0.75rem;">
            How It Works — Dual-Spindle Freewheel Drive kinematic synchronization and clutching architecture
          </figcaption>
        </figure>`,

        design: `<p>Designed in CAD to fit within a 1U CubeSat envelope, the full assembly — dual spindles, redirection shaft, gear train, and boom guide — occupies just 94 × 94 × 41.5 mm. The boom guide is contoured to match the boom's transition from a flattened stowed state to its deployed C-shaped cross-section, minimizing torsional stress.</p>
        <p>The entire prototype was 3D-printed in PLA via FDM directly from CAD geometry with no scaling, validating a clean print-to-functional pipeline.</p>
        <figure class="chapter-media-frame" style="margin-top: 1.75rem;">
          <div class="project-img-frame" style="cursor: zoom-in;" data-img-zoom="assets/images/Boom Deployer/boom-deployer-spindle-design.png">
            <img src="assets/images/Boom Deployer/boom-deployer-spindle-design.png" alt="Central spindle CAD design detailing ratchet grooves and spring-loaded drive pins" loading="lazy" />
          </div>
          <figcaption style="font-family: var(--font-mono); font-size: 0.78rem; color: var(--text-muted); margin-top: 0.75rem;">
            Design & CAD — Central spindle design with integrated ratchet hub and spring-loaded drive pins
          </figcaption>
        </figure>`,

        building: `Fabricated directly from CAD models using precision FDM 3D printing in PLA. The assembly features an integrated dual-spindle layout, redirection shaft, contoured exit guide, and a 2:1 synchronized gear train connecting the two freewheel clutch housings, validating a direct print-to-functional assembly pipeline.`,

        testing: `<p>The prototype was driven by a NEMA 17 stepper motor (2 A, 1/16 microstepping) and tested with a 1-metre C-section measuring tape standing in for a composite boom.</p>
        <ul>
          <li><strong>Deployment time (1 m):</strong> 2 min 2 sec</li>
          <li><strong>Retraction time (1 m):</strong> 2 min 30 sec</li>
          <li><strong>Overspeed Protection:</strong> Instantaneous clutch engagement under overspeed conditions</li>
          <li><strong>Blossoming Suppression:</strong> Ribbon tension consistently suppressed blossoming during powered operation</li>
        </ul>
        <figure class="chapter-media-frame" style="margin-top: 1.75rem;">
          <div class="project-img-frame" style="cursor: zoom-in;" data-img-zoom="assets/images/Boom Deployer/boom-deployer-prototype.jpg">
            <img src="assets/images/Boom Deployer/boom-deployer-prototype.jpg" alt="Controlled Retractable Boom Deployer 3D-Printed Hardware Prototype" loading="lazy" />
          </div>
          <figcaption style="font-family: var(--font-mono); font-size: 0.78rem; color: var(--text-muted); margin-top: 0.75rem;">
            Physical Prototype — Sub-1U FDM 3D-printed dual-spindle deployer apparatus during test bench trials
          </figcaption>
        </figure>
        <div class="chapter-videos-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.5rem; margin-top: 1.75rem;">
          <figure style="margin: 0;">
            <div class="project-video-frame" style="border-radius: var(--radius-md); overflow: hidden; background: #000; box-shadow: var(--shadow-md); border: var(--glass-border);">
              <video controls preload="metadata" style="width: 100%; display: block; max-height: 340px; object-fit: contain; background: #000;">
                <source src="assets/videos/Boom Deployer/boom-deployer-deployment-test.mp4" type="video/mp4">
                Your browser does not support HTML5 video.
              </video>
            </div>
            <figcaption style="font-family: var(--font-mono); font-size: 0.78rem; color: var(--text-muted); margin-top: 0.75rem;">
              Deployment Test — 1m automated deployment in 2 min 2 sec
            </figcaption>
          </figure>
          <figure style="margin: 0;">
            <div class="project-video-frame" style="border-radius: var(--radius-md); overflow: hidden; background: #000; box-shadow: var(--shadow-md); border: var(--glass-border);">
              <video controls preload="metadata" style="width: 100%; display: block; max-height: 340px; object-fit: contain; background: #000;">
                <source src="assets/videos/Boom Deployer/boom-deployer-retraction-test.mp4" type="video/mp4">
                Your browser does not support HTML5 video.
              </video>
            </div>
            <figcaption style="font-family: var(--font-mono); font-size: 0.78rem; color: var(--text-muted); margin-top: 0.75rem;">
              Retraction Test — 1m reverse spooling and boom restowage in 2 min 30 sec
            </figcaption>
          </figure>
        </div>`,

        whatFailed: `A minor unpowered ribbon slack was observed during transition states, traced to small backlash in the pin-ratchet interface.`,

        whatChanged: `Identified refinement path for future iterations: transitioning to continuous roller-ramp or sprag clutches and increasing ratchet groove density to eliminate backlash and prevent unpowered ribbon slack.`,

        currentStatus: `Demonstrated 1 metre of repeatable deployment/retraction travel with vibration-free, synchronized motion and passive overspeed protection.`,

        whatsNext: `Implementation of higher-density roller-ramp freewheel clutches, space-grade material selection (Al 6061-T6 housing and CuBe2 tape), and vacuum chamber thermal-cycling qualification.`
      },

      specs: [
        { label: "Footprint", value: "94 × 94 × 41.5 mm (sub-1U)" },
        { label: "Gear Ratio", value: "2:1 fixed (between clutch housings)" },
        { label: "Fabrication", value: "FDM 3D printing, PLA" },
        { label: "Test Motor", value: "NEMA 17 stepper, 2 A, 1/16 microstepping" },
        { label: "Demonstrated Travel", value: "1 m deployment + retraction" },
        { label: "Deployment Time", value: "2 min 2 sec (1 m)" },
        { label: "Retraction Time", value: "2 min 30 sec (1 m)" },
        { label: "Architecture", value: "Dual-Spindle Freewheel Drive" }
      ],

      gallery: [
        { url: "assets/images/Boom Deployer/boom-deployer-prototype.jpg", caption: "Controlled Retractable Boom Deployer sub-1U functional prototype." },
        { url: "assets/images/Boom Deployer/boom-deployer-working-explanation.png", caption: "Dual-spindle kinematic working explanation and freewheel clutch synchronization." },
        { url: "assets/images/Boom Deployer/boom-deployer-spindle-design.png", caption: "Central spindle CAD design detailing ratchet grooves and spring-loaded drive pins." },
        { url: "assets/images/workbench.jpg", caption: "Engineering bench setup during tape tension calibration." }
      ],

      tags: ["Space Structures", "Deployable Mechanisms", "CubeSat", "Mechanism Design", "FEA/CAD", "FDM Prototyping"]
    },

    {
      id: "02",
      slug: "water-based-satellite-propulsion",
      title: "Water-Based Satellite Propulsion",
      projectNumber: "PROJECT 02",
      category: "Space Systems",
      subcategory: "Propulsion",
      year: "2025",
      status: "Ground Electrolyzer Tested · Patent Granted",
      statusType: "active",
      featured: true,
      heroImage: "assets/images/water_propulsion.jpg",
      shortDescription: "A membrane-free water electrolysis propulsion concept that spins the water storage chamber to create artificial gravity for microgravity bubble separation—backed by a granted patent (473721-001) and ground electrolysis testing.",
      leadQuote: "Using centrifugal artificial gravity and space vacuum negative pressure to separate and extract electrolysis gases from water without a PEM membrane.",
      overview: "Traditional satellite chemical propellants like hydrazine are toxic, hazardous to handle, and heavily restricted for rideshare launches. This project explores a membrane-free (non-PEM) water electrolysis propulsion architecture: spinning the entire water chamber simulates gravity to separate generated H2 and O2 bubbles away from outer electrodes toward an inner extraction core, where controlled space-vacuum negative pressure feeds the gases to a thruster.",
      
      story: {
        problem: `Small satellites need safe, non-toxic orbital maneuvering capabilities instead of hazardous propellants like hydrazine. Water electrolysis is a compelling green alternative, but in orbital microgravity there is no natural buoyancy—gas bubbles cling to the electrode surfaces instead of rising, blocking further electrolysis and making reliable gas-liquid separation difficult without expensive, complex PEM membranes.`,

        idea: `<p>Instead of relying on a PEM membrane, the patented thruster concept (<strong>Patent Granted: 473721-001</strong>) spins the complete water storage chamber to simulate gravity via centrifugal force.</p>
        <ul>
          <li><strong>Centrifugal Phase Separation:</strong> Spinning forces denser liquid water outward against the outer circumference, where conductive electrode plates are mounted inside the chamber.</li>
          <li><strong>Inner Gas Accumulation:</strong> Lighter H₂ and O₂ gas bubbles generated at the outer wall migrate inward and collect cleanly along the inner circumference.</li>
          <li><strong>Vacuum-Assisted Extraction:</strong> Using controlled negative pressure created by the vacuum of space itself, accumulated gases are drawn through central extraction tubes directly toward the thruster stage.</li>
        </ul>`,

        engineering: `<p>The patented rotary architecture integrates the propellant tank, outer conductive electrode plates, spinning water chamber, inner extraction hub, and coaxial bell nozzle into a single compact unit supported between roller-bearing plates.</p>
        <p>To study the core electrolysis process on the ground before building a full spinning thruster, I built a membrane-free (non-PEM) multi-cell benchtop electrolyzer using saltwater electrolyte, dual pneumatic gas-collection manifolds, and a custom wireless relay controller driven by an ESP32 paired with a PS5 DualSense controller over Bluetooth.</p>
        <figure class="chapter-media-frame" style="margin-top: 1.75rem;">
          <div class="project-img-frame" style="cursor: zoom-in;" data-img-zoom="assets/images/Water Propulsion/thruster-cad.jpeg">
            <img src="assets/images/Water Propulsion/thruster-cad.jpeg" alt="CAD side view of the patented rotary water-based electrolytic thruster" loading="lazy" />
          </div>
          <figcaption style="font-family: var(--font-mono); font-size: 0.78rem; color: var(--text-muted); margin-top: 0.75rem;">
            Thruster CAD — Patented rotary water storage chamber, perimeter roller supports, upper extraction manifold, and coaxial nozzle
          </figcaption>
        </figure>`,

        design: `<p>The rotary storage chamber sub-assembly was designed in CAD and fabricated using 3D-printed cylindrical housing sections sealed with rubber O-rings, an outer metallic conductive ring, and an internal central core featuring radial gas-extraction holes around the inner circumference.</p>
        <p>Note: The propulsion/thruster stage itself (nozzle sizing, combustion/expansion calculations, and thrust verification) has not yet been calculated or tested—current engineering work focuses on validating membrane-free electrolysis behavior and chamber fabrication.</p>
        <figure class="chapter-media-frame" style="margin-top: 1.75rem;">
          <div class="project-img-frame" style="cursor: zoom-in;" data-img-zoom="assets/images/Water Propulsion/spinning-storage-chamber.jpeg">
            <img src="assets/images/Water Propulsion/spinning-storage-chamber.jpeg" alt="3D-printed spinning storage chamber sub-assembly with outer conductive ring and inner gas-extraction ports" loading="lazy" />
          </div>
          <figcaption style="font-family: var(--font-mono); font-size: 0.78rem; color: var(--text-muted); margin-top: 0.75rem;">
            Spinning Storage Chamber — Early physical sub-assembly showing O-ring sealed 3D-printed body, outer conductive plate, and central radial gas ports
          </figcaption>
        </figure>`,

        building: `<p>To benchmark electrolysis chemistry without a PEM membrane, I built a modular 3D-printed multi-cell ground electrolyzer clamped with end frames, a central threaded tie-rod, rubber O-ring gaskets, bolted ring-lug electrode terminals, and twin blue pneumatic push-to-connect manifolds routed into clear water-filled collection jars.</p>
        <p>On the electronics side, I soldered a custom perfboard controller powered by 18650 Li-ion cells, integrating an ESP32 microcontroller, dual relay modules, and DC-DC converters so the electrolyzer power circuit can be switched remotely during experiments.</p>
        <figure class="chapter-media-frame" style="margin-top: 1.75rem;">
          <div class="project-img-frame" style="cursor: zoom-in;" data-img-zoom="assets/images/Water Propulsion/ground-electrolyser.jpeg">
            <img src="assets/images/Water Propulsion/ground-electrolyser.jpeg" alt="Ground-based 3D-printed multi-cell membrane-free electrolyzer stack" loading="lazy" />
          </div>
          <figcaption style="font-family: var(--font-mono); font-size: 0.78rem; color: var(--text-muted); margin-top: 0.75rem;">
            Ground-Based Electrolyzer — Clamped 3D-printed multi-cell stack with O-ring seals, bolted electrode terminals, and dual pneumatic gas manifolds
          </figcaption>
        </figure>`,

        testing: `<p>Benchtop ground testing focused on the membrane-free electrolyzer setup rather than a functioning flight thruster:</p>
        <ul>
          <li><strong>Electrolyte Concentration & Efficiency Trials:</strong> Conducted timed gas-generation runs using twin water-filled collection jars and a stopwatch to study water-to-salt concentration percentages and overall electrolysis efficiency.</li>
          <li><strong>Wireless Circuit Control:</strong> Verified remote Bluetooth switching of the ESP32 dual-relay electrolyzer control circuit using a PS5 controller for safe, hands-off operation during test runs.</li>
          <li><strong>Scope Boundary:</strong> No thruster-stage performance calculations, ignition tests, or vacuum thrust measurements have been performed yet.</li>
        </ul>
        <figure class="chapter-media-frame" style="margin-top: 1.75rem;">
          <div class="project-img-frame" style="cursor: zoom-in;" data-img-zoom="assets/images/Water Propulsion/test-setup.jpeg">
            <img src="assets/images/Water Propulsion/test-setup.jpeg" alt="Benchtop electrolysis test setup with twin collection jars, stopwatch, and ESP32 control circuit" loading="lazy" />
          </div>
          <figcaption style="font-family: var(--font-mono); font-size: 0.78rem; color: var(--text-muted); margin-top: 0.75rem;">
            Benchtop Test Setup — Ground electrolyzer feeding twin collection jars alongside stopwatch timing and custom ESP32 relay controller
          </figcaption>
        </figure>
        <div class="chapter-videos-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.5rem; margin-top: 1.75rem;">
          <figure style="margin: 0;">
            <div class="project-video-frame" style="border-radius: var(--radius-md); overflow: hidden; background: #000; box-shadow: var(--shadow-md); border: var(--glass-border);">
              <video controls preload="metadata" style="width: 100%; display: block; max-height: 360px; object-fit: contain; background: #000;">
                <source src="assets/videos/Water Propulsion/ps5-controller-test.mp4" type="video/mp4">
                Your browser does not support HTML5 video.
              </video>
            </div>
            <figcaption style="font-family: var(--font-mono); font-size: 0.78rem; color: var(--text-muted); margin-top: 0.75rem;">
              Wireless Control Test — Switching the ESP32 + dual-relay electrolyzer circuit remotely via a PS5 controller over Bluetooth
            </figcaption>
          </figure>
        </div>`,

        whatFailed: ``,
        whatChanged: ``,

        currentStatus: `Patent Granted (App No: 473721-001, Electrolytic Thruster). Ground-based membrane-free electrolyzer built and tested for salt concentration and efficiency; spinning storage chamber partially fabricated; full rotary thruster prototype and thruster-stage calculations/testing have not yet been performed.`,

        whatsNext: `Complete the motorized spinning-chamber test rig to verify centrifugal bubble separation experimentally, perform thruster nozzle and gas-feed calculations, and test controlled negative-pressure gas extraction under vacuum.`
      },

      specs: [
        { label: "Patent Status", value: "Granted (App No: 473721-001)" },
        { label: "Propellant", value: "Water + Salt Electrolyte (Non-PEM)" },
        { label: "Phase Separation", value: "Centrifugal Artificial Gravity (Spinning Chamber)" },
        { label: "Gas Extraction", value: "Controlled Space-Vacuum Negative Pressure" },
        { label: "Ground Test Rig", value: "3D-Printed Multi-Cell Electrolyzer + Twin Jars" },
        { label: "Control Electronics", value: "ESP32 + Dual Relays + 18650 Pack (PS5 BT)" },
        { label: "Current Stage", value: "Ground Electrolysis Tested; Thruster Untested" }
      ],

      gallery: [
        { url: "assets/images/Water Propulsion/ground-electrolyser.jpeg", caption: "Ground-based 3D-printed multi-cell membrane-free electrolyzer stack with dual pneumatic manifolds." },
        { url: "assets/images/Water Propulsion/test-setup.jpeg", caption: "Benchtop test rig for timed salt-concentration and electrolysis efficiency runs." },
        { url: "assets/images/Water Propulsion/spinning-storage-chamber.jpeg", caption: "Early physical sub-assembly of the spinning storage chamber with radial inner gas-extraction ports." },
        { url: "assets/images/Water Propulsion/thruster-cad.jpeg", caption: "CAD side view of the patented rotary water-based electrolytic thruster." }
      ],

      tags: ["Space Systems", "Propulsion", "Green Propellants", "Electrolysis", "Patent Granted"]
    },

    {
      id: "03",
      slug: "experimental-micropropulsion",
      title: "Experimental Micropropulsion",
      projectNumber: "PROJECT 03",
      category: "Propulsion",
      subcategory: "Miniature Pulsed Plasma Thruster",
      year: "2025",
      status: "Early Benchtop Arc Testing",
      statusType: "active",
      featured: true,
      heroImage: "assets/images/micropropulsion.jpg",
      shortDescription: "An experimental miniature pulsed plasma thruster concept using solid paraffin wax propellant, resin 3D-printed housings, and a 4-thruster individually addressable PCB card architecture.",
      leadQuote: "Exploring miniature electric-arc micropropulsion by disintegrating solid paraffin wax across an electrode gap and expanding the vaporized fuel through a compact exhaust orifice.",
      overview: "Compact satellites need ultra-small, modular impulse units for fine attitude adjustments without bulky propellant tanks or complex valves. This project explores a miniature pulsed plasma thruster (PPT) built around a solid paraffin wax fuel block, high-voltage arc disintegration across a micro-gap, resin 3D-printed housings, and a scalable 4-thruster individually addressable PCB card.",
      
      story: {
        problem: `Compact satellites need ultra-small, modular impulse units for fine attitude control and small orbital corrections without the mass, volume, and valve complexity of traditional pressurized thrusters.`,

        idea: `<p>Build a miniature pulsed plasma thruster using a solid <strong>paraffin wax</strong> fuel block sandwiched in a simple two-electrode discharge geometry:</p>
        <ul>
          <li><strong>Electrode–Fuel–Gap Stack:</strong> A solid paraffin wax fuel block rests directly against one electrode, with a small air gap (or vacuum gap in space) above the wax and a second electrode positioned on top.</li>
          <li><strong>Arc-Induced Disintegration & Outflow:</strong> When sudden high-voltage arcing occurs between the two electrodes under the electric field, the paraffin wax disintegrates and vaporizes inside the gap. Because the ambient/space pressure outside is lower than the localized pressure inside the disintegrated fuel gap, the vaporized fuel rushes outward through the exhaust orifice to create thrust.</li>
          <li><strong>Modular 4-Thruster PCB Card:</strong> Extend the single thruster into a compact PCB card carrying four identical miniature thrusters, where each thruster can be addressed and fired independently.</li>
        </ul>`,

        engineering: `<p>The miniature thruster converts localized high-voltage arc energy into rapid solid-fuel disintegration without moving parts or liquid plumbing. The lower metal electrode makes direct contact with the paraffin wax block, while the upper electrode sits across the discharge gap next to a small exhaust orifice.</p>
        <p>At the system level, mounting four of these thruster units onto a single PCB creates an individually addressable thruster card—allowing independent firing of each thruster for directional impulse control.</p>
        <figure class="chapter-media-frame" style="margin-top: 1.75rem;">
          <div class="project-img-frame" style="cursor: zoom-in;" data-img-zoom="assets/images/Micropropulsion/thruster-card-cad.png">
            <img src="assets/images/Micropropulsion/thruster-card-cad.png" alt="CAD model of the 4-thruster individually addressable PCB card" loading="lazy" />
          </div>
          <figcaption style="font-family: var(--font-mono); font-size: 0.78rem; color: var(--text-muted); margin-top: 0.75rem;">
            Thruster Card CAD — 2×2 array of four individually addressable miniature thrusters mounted on a single PCB board
          </figcaption>
        </figure>`,

        design: `<p>The miniature thruster casing was designed in CAD with a compact square profile, four perimeter mounting tabs, an internal cavity for the solid paraffin wax fuel block, an upper electrode port, and a central exhaust pinhole. The prototype housing was fabricated via resin-based 3D printing to achieve clean small-scale features.</p>
        <p>Note: No analytical thrust, impulse, or efficiency calculations have been performed for this concept yet.</p>
        <figure class="chapter-media-frame" style="margin-top: 1.75rem;">
          <div class="project-img-frame" style="cursor: zoom-in;" data-img-zoom="assets/images/Micropropulsion/fuel-block-in-thruster.jpeg">
            <img src="assets/images/Micropropulsion/fuel-block-in-thruster.jpeg" alt="Resin 3D-printed miniature thruster housing loaded with solid paraffin wax fuel block" loading="lazy" />
          </div>
          <figcaption style="font-family: var(--font-mono); font-size: 0.78rem; color: var(--text-muted); margin-top: 0.75rem;">
            Resin Prototype & Fuel Block — Solid paraffin wax fuel block fitted inside the resin 3D-printed miniature thruster housing
          </figcaption>
        </figure>`,

        building: `Fabricated the miniature thruster housing using resin-based 3D printing, cast and fitted the solid paraffin wax fuel block into the chamber cavity, and assembled a single-unit benchtop test article mounted on a metal base electrode plate with an upper high-voltage wire lead.`,

        testing: `<p>Conducted an open-air benchtop wax evaporation / arc-discharge test on the single resin 3D-printed prototype. Under rapid high-voltage arcing across the electrode gap, the paraffin wax visibly disintegrated and ejected vapor puffs out through the top exhaust pinhole.</p>
        <p>Note: No quantitative thrust measurements, energy/ablation calculations, or vacuum chamber tests have been performed yet.</p>
        <div style="margin-top: 1.5rem; padding: 0.9rem 1.15rem; border-radius: var(--radius-sm); background: rgba(194, 65, 12, 0.08); border: 1px solid rgba(194, 65, 12, 0.3); font-size: 0.92rem; color: var(--text-primary);">
          <strong>⚠️ Audio Warning:</strong> The testing video below contains loud, sharp high-voltage arc discharge noise. Please lower your volume and be cautious if you are wearing headphones.
        </div>
        <div class="chapter-videos-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.5rem; margin-top: 1.25rem;">
          <figure style="margin: 0;">
            <div class="project-video-frame" style="border-radius: var(--radius-md); overflow: hidden; background: #000; box-shadow: var(--shadow-md); border: var(--glass-border);">
              <video controls preload="metadata" style="width: 100%; display: block; max-height: 420px; object-fit: contain; background: #000;">
                <source src="assets/videos/Micropropulsion/wax-evaporation-test.mp4" type="video/mp4">
                Your browser does not support HTML5 video.
              </video>
            </div>
            <figcaption style="font-family: var(--font-mono); font-size: 0.78rem; color: var(--text-muted); margin-top: 0.75rem;">
              Wax Evaporation & Arc Test (⚠️ Sharp audio — caution with headphones) — High-voltage arcing vaporizing paraffin wax and venting vapor through the top exhaust orifice
            </figcaption>
          </figure>
        </div>`,

        whatFailed: ``,
        whatChanged: ``,

        currentStatus: `Early experimental proof-of-concept: single resin 3D-printed thruster prototype fabricated and tested in open air for paraffin wax arc disintegration; 4-thruster individually addressable PCB card modeled in CAD. No thrust calculations, PCB fabrication, or vacuum tests have been performed yet.`,

        whatsNext: `Perform discharge energy and propellant-ablation calculations, fabricate and test the 4-thruster individually addressable PCB card, and evaluate arc behavior and thrust generation inside a vacuum environment.`
      },

      specs: [
        { label: "Architecture", value: "Miniature Pulsed Plasma Thruster (PPT)" },
        { label: "Propellant", value: "Solid Paraffin Wax Block" },
        { label: "Housing Fabrication", value: "Resin 3D Printing" },
        { label: "Discharge Principle", value: "High-Voltage Arc Disintegration Across Gap" },
        { label: "Array Concept", value: "4-Thruster Individually Addressable PCB Card (CAD)" },
        { label: "Current Stage", value: "Open-Air Wax Evaporation Test (No Calculations Yet)" }
      ],

      gallery: [
        { url: "assets/images/Micropropulsion/fuel-block-in-thruster.jpeg", caption: "Solid paraffin wax fuel block fitted inside the resin 3D-printed miniature thruster housing." },
        { url: "assets/images/Micropropulsion/thruster-card-cad.png", caption: "CAD model of the 4-thruster individually addressable PCB thruster card." }
      ],

      tags: ["Propulsion", "Micropropulsion", "Pulsed Plasma", "Paraffin Wax", "Resin 3D Printing"]
    },

    {
      id: "04",
      slug: "4-dof-robotic-manipulator",
      title: "4-DOF Robotic Manipulator",
      projectNumber: "PROJECT 04",
      category: "Robotics",
      subcategory: "Empirical Calibration & Data-Driven IK",
      year: "2026",
      status: "Calibrated & Operational",
      statusType: "completed",
      featured: true,
      heroImage: "assets/images/robotic_manipulator.jpg",
      shortDescription: "A 3D-printed closed-chain 4-DOF parallelogram robotic arm calibrated without CAD geometry using temporary dual ultrasonic sensors, cubic polynomial surface fitting (0.44 cm RMSE), and a real-time Levenberg–Marquardt Jacobian IK solver running sensor-free at 50 Hz on a Raspberry Pi 4.",
      leadQuote: "Instead of deriving fragile trigonometric kinematics from imperfect link dimensions, measure the real arm once, fit a smooth differentiable surface, invert it with its exact analytic Jacobian, and remove the sensors permanently.",
      overview: "Closed-chain parallelogram robotic arms keep heavy drive motors near the base to cut distal inertia, but couple motor motions non-linearly. Rather than relying on idealized CAD equations that break under real fabrication tolerances, this project implements a five-stage empirical calibration and data-driven inverse kinematics pipeline: sweeping a 24-point grid with two temporary HC-SR04 ultrasonic sensors, median-filtering outliers, fitting cubic polynomial surfaces (0.44 cm RMSE), inverting them in real time via a damped analytic Jacobian solver, and deploying the 20 learned weights sensor-free at 50 Hz.",
      
      story: {
        problem: `Closed-chain parallelogram linkages place both shoulder and elbow-equivalent motors near the stationary base to minimize tip inertia, but this closed loop couples the two drive motors non-linearly: actuating Motor X to extend reach also changes height Z, and actuating Motor Y to lift height also shifts reach X. Without exact link lengths, offset angles, and tight factory tolerances, textbook trigonometric forward-kinematics equations cannot be trusted numerically—preventing pure straight-line Cartesian motion.`,

        idea: `<p>Stop trying to derive the kinematic map analytically from uncertain geometry; instead, <strong>measure the physical arm once and fit it</strong> using a five-stage pipeline:</p>
        <ul>
          <li><strong>Step 1 — Empirical Ground-Truth Acquisition:</strong> Temporarily mount two HC-SR04 ultrasonic sensors on the end-effector (front-facing toward a flat calibration wall, downward-facing toward the table) and sweep a 24-point boustrophedon (snake) motor grid inside a safe envelope.</li>
          <li><strong>Step 2 — Multi-Sample Median Filtering:</strong> Record 7 consecutive sonar samples spaced 30 ms apart per point and take the median (50% breakdown point) to eliminate acoustic spike outliers.</li>
          <li><strong>Step 3 — Forward Kinematic Surface Modeling:</strong> Fit two independent 3rd-order (cubic) bivariate polynomials (10 monomial terms each) via closed-form ordinary least squares, producing smooth, differentiable surfaces for reach and height.</li>
          <li><strong>Step 4 — Exact Jacobian Inverse Kinematics:</strong> Compute the exact 2×2 analytic Jacobian directly from the polynomial derivatives and invert the map in real time using damped Newton–Raphson (Levenberg–Marquardt) iteration.</li>
          <li><strong>Step 5 — Memorization & Sensor-Free Deployment:</strong> Freeze the 20 learned scalar weights into <code>calibration_model.json</code>, physically remove the temporary sonar sensors, and run real-time 50 Hz Cartesian teleoperation purely from the memorized model.</li>
        </ul>`,

        engineering: `<p>The control and estimation system is split cleanly across three nodes:</p>
        <ul>
          <li><strong>Arduino Uno (<code>/dev/ttyACM0</code>):</strong> Runs GRBL firmware to drive the X, Y, and Z stepper motors and execute repeatable limit-switch homing (<code>$H</code>, <code>G91 Z0.65</code>, <code>G92 X0 Y0 Z0</code>, <code>G90</code>).</li>
          <li><strong>Arduino Nano (<code>/dev/ttyUSB0</code>):</strong> Interfaces with the two temporary HC-SR04 ultrasonic sensors during calibration—Front (<code>Trig D4 / Echo D2</code>) and Down (<code>Trig D5 / Echo D3</code>)—computing Cartesian coordinates via <code>X = D_home_wall − D_front</code> and <code>Z = D_down</code>.</li>
          <li><strong>Raspberry Pi 4:</strong> Hosts automated data acquisition, closed-form least-squares polynomial fitting (<code>W = (ΦᵀΦ)⁻¹ΦᵀY</code>), and the real-time 50 Hz Levenberg–Marquardt IK solver, which converges to <code>‖e‖ &lt; 0.001 mm</code> in 3–5 iterations (under 0.2 ms).</li>
        </ul>`,

        design: `<p>The manipulator uses a 3D-printed closed-chain parallelogram linkage with base-mounted stepper motors and belt drives to keep the moving forearm light. For calibration, a removable 3D-printed sensor bracket mounts directly to the end-effector, aligning one HC-SR04 forward toward a flat reference wall and the second downward toward the base shelf. Once the 20 polynomial coefficients are stored in <code>calibration_model.json</code>, the entire sensor bracket is unbolted to reduce tip mass and remove live sensor noise.</p>
        <figure class="chapter-media-frame" style="margin-top: 1.75rem;">
          <div class="project-img-frame" style="cursor: zoom-in;" data-img-zoom="assets/images/Robotic Manipulator/calibration-sensor-unit.jpeg">
            <img src="assets/images/Robotic Manipulator/calibration-sensor-unit.jpeg" alt="3D-printed 4-DOF parallelogram robotic arm with temporary dual HC-SR04 ultrasonic calibration sensor bracket mounted on the end-effector" loading="lazy" />
          </div>
          <figcaption style="font-family: var(--font-mono); font-size: 0.78rem; color: var(--text-muted); margin-top: 0.75rem;">
            Calibration Sensor Unit — 3D-printed closed-chain parallelogram arm fitted with temporary front and downward HC-SR04 sonar sensors
          </figcaption>
        </figure>`,

        building: `Fabricated the parallelogram linkage arms, belt pulleys, base assembly, and removable calibration sensor mount via 3D printing. Integrated base-mounted NEMA 17 stepper motors with timing belt drives, mechanical limit switches, an Arduino Uno with CNC shield running GRBL, a benchtop power supply, an Arduino Nano sensor bridge, and a Raspberry Pi 4 estimation engine.`,

        testing: `<p>Executed the automated 24-point boustrophedon (snake) calibration sweep inside a cupboard enclosure using the flat inner wall and shelf as absolute sonar reference planes (home baselines <code>D_home_wall = 43.89 cm</code>, <code>D_home_ground = 19.67 cm</code>; safe envelope <code>q_X ∈ [0.0, 0.7]</code>).</p>
        <ul>
          <li><strong>Forward Surface Fit Accuracy:</strong> <code>RMSE = 0.44 cm</code> across all 24 measured calibration points.</li>
          <li><strong>Real-Time IK Convergence:</strong> <code>‖e‖ &lt; 0.001 mm</code> in 3–5 iterations (<code>&lt; 0.2 ms</code>), running smoothly at <strong>50 Hz</strong> for joystick Cartesian teleoperation.</li>
          <li><strong>Verified Pure Lateral Motion (<code>Z = 23.00 cm</code>, <code>X = 2.0–9.0 cm</code>):</strong> <code>0.00 cm</code> solver self-consistency height deviation across the trajectory (physically bounded by the <code>0.44 cm</code> surface fit RMSE).</li>
          <li><strong>Verified Pure Vertical Motion (<code>X = 6.00 cm</code>, <code>Z = 18.0–26.0 cm</code>):</strong> <code>0.00 cm</code> solver self-consistency reach deviation, with non-monotonic Motor Y counter-adjustments confirming genuine non-linear kinematic decoupling rather than simple lookup interpolation.</li>
        </ul>
        <div class="chapter-videos-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.5rem; margin-top: 1.75rem;">
          <figure style="margin: 0;">
            <div class="project-video-frame" style="border-radius: var(--radius-md); overflow: hidden; background: #000; box-shadow: var(--shadow-md); border: var(--glass-border);">
              <video controls preload="metadata" style="width: 100%; display: block; max-height: 400px; object-fit: contain; background: #000;">
                <source src="assets/videos/Robotic Manipulator/cupboard-calibration-sweep.mp4" type="video/mp4">
                Your browser does not support HTML5 video.
              </video>
            </div>
            <figcaption style="font-family: var(--font-mono); font-size: 0.78rem; color: var(--text-muted); margin-top: 0.75rem;">
              Empirical Calibration Sweep — Automated 24-point boustrophedon workspace scan inside the cupboard reference enclosure
            </figcaption>
          </figure>
        </div>`,

        whatFailed: `HC-SR04 40 kHz ultrasonic beams have a wide cone angle and occasionally reflected off cables, edges, or linkage hinges—producing wild distance spikes (e.g., 9 cm reported on a true 25 cm gap) that would bend a least-squares polynomial surface if left unfiltered. In addition, direct matrix inversion (J⁻¹) in plain Newton–Raphson becomes unstable near kinematic singularities where det(J) approaches zero.`,

        whatChanged: `Added 7-sample multi-reading median filtering at every grid point (50% breakdown point, rejecting up to 3 arbitrary outlier echoes), switched to a boustrophedon (snake) sweep order to minimize backlash-inducing direction reversals, and added Levenberg–Marquardt Tikhonov damping (JᵀJ + λI)⁻¹Jᵀe for guaranteed numerical stability across the workspace.`,

        currentStatus: `Calibrated, documented in an in-house technical manuscript ("Empirical Kinematic Calibration & Data-Driven Inverse Kinematics for Closed-Chain Parallelogram Manipulators"), and operational in sensor-free 50 Hz Cartesian teleoperation using the 20 memorized weights in calibration_model.json.`,

        whatsNext: `Periodic re-validation with reattached sensors, dedicated end-effector/gripper integration, and applying the same acquire → filter → fit → invert → deploy calibration framework to other closed-chain and continuum mechanisms.`
      },

      specs: [
        { label: "Kinematics", value: "4-DOF Closed-Chain Parallelogram Linkage" },
        { label: "Calibration Grid", value: "24-Point Snake Sweep + 7-Sample Median Filter" },
        { label: "Surrogate Model", value: "3rd-Order Bivariate Polynomials (20 Weights)" },
        { label: "Surface Fit RMSE", value: "0.44 cm across sampled workspace" },
        { label: "IK Solver", value: "Analytic Jacobian + Levenberg–Marquardt (< 0.2 ms)" },
        { label: "Runtime Control", value: "50 Hz Sensor-Free Cartesian Teleoperation" },
        { label: "Hardware Stack", value: "Raspberry Pi 4 + Arduino Uno (GRBL) + Nano (2× HC-SR04)" }
      ],

      gallery: [
        { url: "assets/images/Robotic Manipulator/calibration-sensor-unit.jpeg", caption: "3D-printed 4-DOF parallelogram robotic arm with removable dual HC-SR04 ultrasonic calibration bracket." }
      ],

      tags: ["Robotics", "Kinematic Calibration", "Inverse Kinematics", "GRBL", "Raspberry Pi"]
    },

    {
      id: "05",
      slug: "emg-controlled-bionic-arm",
      title: "EMG-Controlled Bionic Arm",
      projectNumber: "PROJECT 05",
      category: "Robotics",
      subcategory: "Human-Machine Interaction & Prosthetics",
      year: "2025",
      status: "Award-Winning Prototype (Iter. 1) · Iter. 2 CAD",
      statusType: "completed",
      featured: true,
      heroImage: "assets/images/emg_bionic_arm.jpg",
      shortDescription: "A COEP Tech third-year mini project evolving across two architectures: an award-winning 3D-printed bionic hand driven by EMG-triggered Nitinol Shape Memory Alloy (SMA) artificial muscles (Iteration 1), followed by a compact palm-integrated gear-motor CAD redesign (Iteration 2) to overcome SMA actuation speed limits.",
      leadQuote: "Translating forearm muscle bio-potentials into biomimetic prosthetic finger motion—first with thermally trained Nitinol artificial muscles, then re-architected around micro gear motors for faster response.",
      overview: "Developed as a third-year mini project at COEP Technological University (Centre of Excellence for Manufacturing and Industrial Engineering) and awarded 1st Place in the Best Social Impact Category (June 2025). Iteration 1 explores biomimetic prosthetic actuation using EMG-triggered Nitinol (NiTi) Shape Memory Alloy artificial muscles printed on an industrial Pratham 6.0 3D printer, while Iteration 2 re-architects the hand in CAD around palm-embedded gear motors to compensate for the slow cooling cycle of thermal SMAs.",
      
      story: {
        problem: `Affordable upper-limb prosthetics face a difficult trade-off between compact, lightweight, quiet actuation and fast, practical grip speed. Developed as a third-year mini project at COEP Technological University, this project set out to explore muscle-triggered prosthetic actuation from first principles—starting with smart-material artificial muscles and iterating directly from real hardware constraints.`,

        idea: `<p>The bionic arm evolved across two distinct actuation architectures:</p>
        <ul>
          <li><strong>Iteration 1 — Nitinol (SMA) Artificial Muscles:</strong> Capture forearm surface EMG signals with three electrodes, amplify and filter them through an LM324 analog front-end, and trigger resistive Joule heating in thermally trained Nitinol (NiTi) Shape Memory Alloy wires/springs. As the Nitinol heats past its transition temperature, it contracts like a biological tendon to flex the 3D-printed finger, with a bias return spring extending it as it cools.</li>
          <li><strong>Iteration 2 — Palm-Embedded Gear-Motor Architecture (CAD Stage):</strong> To overcome the slow convective cooling delay of thermal SMA actuators, Iteration 2 redesigns the hand in CAD to integrate compact gear motors directly inside the palm alongside a streamlined articulated finger layout and rotary wrist collar.</li>
        </ul>`,

        engineering: `<p>In <strong>Iteration 1</strong>, the complete EMG-to-actuation pipeline runs through four stages:</p>
        <ul>
          <li><strong>Surface EMG Pickup:</strong> Three-electrode placement (two active electrodes across the forearm muscle belly and one reference electrode over nearby bone).</li>
          <li><strong>Analog Conditioning:</strong> Custom <strong>LM324 quad op-amp</strong> differential amplifier and active bandpass filter (20–450 Hz) powered by dual ±5 V rails (7805 / 7905 regulators) on breadboard to boost microvolt-to-millivolt muscle potentials into clean 1–2 V peaks.</li>
          <li><strong>Microcontroller Thresholding:</strong> An <strong>Arduino Nano</strong> samples the conditioned analog signal via its ADC and triggers actuation whenever intentional muscle flexion crosses the calibrated threshold.</li>
          <li><strong>SMA Thermal Drive:</strong> A power MOSFET/transistor fed by an <strong>LM2596 DC–DC step-down (buck) converter</strong> delivers controlled heating current through the Nitinol wire, inducing the martensite-to-austenite phase contraction (~4–6% strain) against a return bias spring.</li>
        </ul>`,

        design: `<p><strong>Iteration 1 CAD</strong> was modeled in <strong>Onshape</strong> as a five-finger articulated hand with routed palm tendon channels, wrist hinge, and an open structural forearm frame designed to anchor the Nitinol actuators and return bias springs.</p>
        <p><strong>Iteration 2 CAD</strong> re-engineered the hand with sleeker articulated phalanges, internal palm bays for compact gear motors to replace the slow SMA actuators, and an integrated rotary wrist interface. <em>Note: Iteration 2 has been developed up to the 3D CAD assembly stage only and has not yet been physically fabricated or tested.</em></p>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.5rem; margin-top: 1.75rem;">
          <figure class="chapter-media-frame" style="margin: 0;">
            <div class="project-img-frame" style="cursor: zoom-in;" data-img-zoom="assets/images/Bionic Arm/iteration-1-cad.jpeg">
              <img src="assets/images/Bionic Arm/iteration-1-cad.jpeg" alt="Onshape CAD model of Iteration 1 Nitinol SMA bionic hand and forearm frame" loading="lazy" />
            </div>
            <figcaption style="font-family: var(--font-mono); font-size: 0.78rem; color: var(--text-muted); margin-top: 0.75rem;">
              Iteration 1 CAD (Onshape) — Five-finger articulated hand and open forearm actuator frame
            </figcaption>
          </figure>
          <figure class="chapter-media-frame" style="margin: 0;">
            <div class="project-img-frame" style="cursor: zoom-in;" data-img-zoom="assets/images/Bionic Arm/iteration-2-motorized-cad.png">
              <img src="assets/images/Bionic Arm/iteration-2-motorized-cad.png" alt="CAD model of Iteration 2 compact gear-motor driven bionic hand" loading="lazy" />
            </div>
            <figcaption style="font-family: var(--font-mono); font-size: 0.78rem; color: var(--text-muted); margin-top: 0.75rem;">
              Iteration 2 CAD (Concept Only) — Palm-embedded gear-motor redesign compensating for slow SMA speed
            </figcaption>
          </figure>
        </div>`,

        building: `<p>Iteration 1 parts were exported from Onshape, sliced in <strong>Simplify3D</strong> (0.2 mm layer height), and 3D-printed in PLA on an industrial-grade <strong>Pratham 6.0 FDM 3D printer</strong> at COEP's Centre of Excellence for Manufacturing and Industrial Engineering. Mechanical joints were assembled with M3 fasteners, stainless-steel/aluminum guide rods, and routed tendon paths.</p>
        <p>To prepare the artificial muscle actuator, raw <strong>Nitinol (SMA)</strong> wire was thermally trained and programmed into a coiled muscle spring using a workshop furnace followed by water quenching.</p>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.5rem; margin-top: 1.75rem;">
          <figure class="chapter-media-frame" style="margin: 0;">
            <div class="project-img-frame" style="cursor: zoom-in;" data-img-zoom="assets/images/Bionic Arm/pratham-6-printing-finger.jpeg">
              <img src="assets/images/Bionic Arm/pratham-6-printing-finger.jpeg" alt="Articulated bionic finger printing in PLA on an industrial Pratham 6.0 3D printer" loading="lazy" />
            </div>
            <figcaption style="font-family: var(--font-mono); font-size: 0.78rem; color: var(--text-muted); margin-top: 0.75rem;">
              Industrial 3D Printing — Articulated finger segment printing on the Pratham 6.0 FDM printer
            </figcaption>
          </figure>
          <figure class="chapter-media-frame" style="margin: 0;">
            <div class="project-img-frame" style="cursor: zoom-in;" data-img-zoom="assets/images/Bionic Arm/iteration-1-3d-printed-arm.jpeg">
              <img src="assets/images/Bionic Arm/iteration-1-3d-printed-arm.jpeg" alt="Assembled Iteration 1 3D-printed bionic hand showing routed palm tendon channels and open forearm frame" loading="lazy" />
            </div>
            <figcaption style="font-family: var(--font-mono); font-size: 0.78rem; color: var(--text-muted); margin-top: 0.75rem;">
              Iteration 1 Physical Prototype — Assembled PLA hand with palm tendon routing and forearm frame
            </figcaption>
          </figure>
        </div>
        <div class="chapter-videos-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.5rem; margin-top: 1.75rem;">
          <figure style="margin: 0;">
            <div class="project-video-frame" style="border-radius: var(--radius-md); overflow: hidden; background: #000; box-shadow: var(--shadow-md); border: var(--glass-border);">
              <video controls preload="metadata" style="width: 100%; display: block; max-height: 400px; object-fit: contain; background: #000;">
                <source src="assets/videos/Bionic Arm/sma-furnace-programming.mp4" type="video/mp4">
                Your browser does not support HTML5 video.
              </video>
            </div>
            <figcaption style="font-family: var(--font-mono); font-size: 0.78rem; color: var(--text-muted); margin-top: 0.75rem;">
              SMA Thermal Programming — Heat-treating and quenching Nitinol wire in a furnace to set its coiled artificial muscle spring shape
            </figcaption>
          </figure>
        </div>`,

        testing: `Validated the complete Iteration 1 signal-to-motion chain on the benchtop prototype: forearm muscle flexion produced repeatable EMG waveform peaks cleanly read by the Arduino Nano ADC, triggering MOSFET/buck-converter Joule heating of the Nitinol tendon to flex the 3D-printed finger on demand and return to neutral upon cooling. The project won <strong>1st Place — Best Social Impact Category</strong> at the COEP Tech Undergraduate Project Competition (June 2025).`,

        whatFailed: `Three real engineering bottlenecks emerged during Iteration 1: (1) the initial linear regulator and series resistor wasted excessive electrical energy as heat when driving Nitinol current; (2) intricate PLA finger parts warped and detached from the Pratham 6.0 print bed due to adhesion issues; and (3) while Nitinol contracts cleanly when heated, passive air cooling takes several seconds per cycle—severely limiting continuous grasping speed.`,

        whatChanged: `(1) Replaced linear heating regulation with an LM2596 DC–DC step-down (buck) converter, sharply cutting wasted heat and current draw; (2) applied adhesive bed coating (Berina Gold spray) to eliminate warping on the Pratham 6.0; (3) designed Iteration 2 in CAD around compact palm-embedded gear motors to overcome slow SMA cooling speed; and (4) subsequently built a dedicated custom EMG sensor PCB (<a href="#/work/nerve-link-emg-sensor" style="color: var(--accent); text-decoration: underline;">Nerve Link</a>) to replace bulky breadboards and costly commercial EMG modules.`,

        currentStatus: `Iteration 1 completed, validated, and awarded 1st Place — Best Social Impact at COEP Tech (June 2025). Iteration 2 (gear-motor driven redesign) completed through full 3D CAD modeling (unfabricated). Follow-up custom EMG PCB fabricated independently as <a href="#/work/nerve-link-emg-sensor" style="color: var(--accent); text-decoration: underline;">Nerve Link</a>.`,

        whatsNext: `Fabricate and assemble the Iteration 2 gear-motor hand and integrate multi-channel <a href="#/work/nerve-link-emg-sensor" style="color: var(--accent); text-decoration: underline;">Nerve Link</a> custom sEMG sensor boards for fast, low-cost prosthetic control.`
      },

      specs: [
        { label: "Award", value: "1st Place — Best Social Impact (COEP Tech, Jun 2025)" },
        { label: "Context", value: "COEP Tech — Third-Year Mini Project" },
        { label: "Iter. 1 Actuation", value: "Thermally Trained Nitinol (NiTi) SMA Muscle" },
        { label: "Iter. 2 Concept", value: "Palm-Embedded Gear Motors + Rotary Wrist (CAD Only)" },
        { label: "EMG Front-End", value: "3-Electrode sEMG + LM324 Op-Amp (±5 V, 20–450 Hz)" },
        { label: "Control & Power", value: "Arduino Nano + MOSFET + LM2596 Buck Converter" },
        { label: "Fabrication", value: "Onshape · Simplify3D · Pratham 6.0 Industrial 3D Printer" }
      ],

      gallery: [
        { url: "assets/images/Bionic Arm/iteration-1-3d-printed-arm.jpeg", caption: "Assembled Iteration 1 3D-printed PLA bionic hand with palm tendon channels." },
        { url: "assets/images/Bionic Arm/pratham-6-printing-finger.jpeg", caption: "Articulated finger segment printing on the industrial Pratham 6.0 3D printer." },
        { url: "assets/images/Bionic Arm/iteration-1-cad.jpeg", caption: "Iteration 1 Onshape CAD assembly with forearm SMA actuator frame." },
        { url: "assets/images/Bionic Arm/iteration-2-motorized-cad.png", caption: "Iteration 2 gear-motor driven hand CAD redesign (concept stage)." }
      ],

      tags: ["Robotics", "Prosthetics", "Shape Memory Alloy", "EMG", "Industrial 3D Printing"]
    },

    {
      id: "06",
      slug: "custom-satellite-flight-computer",
      title: "Custom Flight Computer — Iteration 1",
      projectNumber: "PROJECT 06",
      category: "Electronics",
      subcategory: "Flight Control & Avionics",
      year: "2022",
      status: "Custom PCB Built (Early Archive)",
      statusType: "completed",
      featured: false,
      heroImage: "assets/images/flight_computer.jpg",
      shortDescription: "An early custom-designed flight computer PCB (Iteration 1, started in 2022) built around Arduino firmware to integrate radio modules and stabilization sensors for holding a drone steady at its position.",
      leadQuote: "An early hands-on exploration of custom flight-control PCB design—integrating radio links and position-stabilization sensors onto a single Arduino-based avionics board.",
      overview: "Started in 2022 as an early foundational hardware build, Iteration 1 consolidated a microcontroller running Arduino firmware, radio communication interfaces, and stabilization sensor connections onto a single custom-designed flight controller PCB built to stabilize a drone at its position.",
      
      story: {
        problem: `Jumper-wired breadboard drone controllers quickly become cluttered and unreliable when combining radio transceivers with multiple stabilization sensors. The goal was to bring the microcontroller, radio link, and stabilization sensor connections together onto a single custom-designed flight controller PCB capable of holding a drone stable at its position.`,

        idea: `Design a dedicated Iteration 1 custom flight computer PCB running Arduino firmware, exposing clean onboard interfaces for integrating radio modules and external position-stabilization sensors.`,

        engineering: `Built around an Arduino-compatible microcontroller environment (Arduino firmware) with organized hardware interfaces allowing modular integration of radio communication modules and position/attitude stabilization sensors on one unified board.`,

        design: `Designed and laid out a custom single-board flight controller PCB integrating the microcontroller core, radio module interface, and stabilization sensor headers into a compact layout.`,

        building: `Fabricated and assembled the Iteration 1 custom PCB as an early foundational embedded hardware build initiated in 2022.`,

        testing: `As an early archival build started in 2022, formal logged flight-test data and hardware photographs were not preserved for this iteration.`,

        whatFailed: ``,
        whatChanged: ``,

        currentStatus: `Archived early-stage hardware iteration (started in 2022) that laid the practical foundation for later custom PCB design and embedded flight-control work.`,

        whatsNext: `Applying the lessons from Iteration 1 toward more capable custom avionics and tighter sensor-fusion architectures.`
      },

      specs: [
        { label: "Iteration", value: "Iteration 1 (Started 2022)" },
        { label: "Application", value: "Drone Position Stabilization & Sensor Integration" },
        { label: "Hardware", value: "Custom-Designed Flight Computer PCB" },
        { label: "Firmware", value: "Arduino Firmware" },
        { label: "Capabilities", value: "Modular Radio & Stabilization Sensor Integration" },
        { label: "Archive Note", value: "Early Foundational Build (No Archived Test Logs / Photos)" }
      ],

      gallery: [],

      tags: ["Electronics", "Flight Control", "Avionics", "PCB Design", "Arduino"]
    },

    {
      id: "07",
      slug: "cloud-chamber",
      title: "Cloud Chamber",
      projectNumber: "PROJECT 07",
      category: "Physics",
      subcategory: "Experimental Hardware",
      year: "2024",
      status: "Patent Filed · Prototype Tested",
      statusType: "completed",
      featured: false,
      heroImage: "assets/images/cloud_chamber.jpg",
      shortDescription: "A patented (App No: 202421059911) low-power diffusion cloud chamber that shifts the 35–55 °C temperature gradient upward (40–67 °C heated vapor source, 5–12 °C Peltier-cooled base) to generate supersaturated isopropyl alcohol fumes without dry ice or extreme sub-zero cooling loads.",
      leadQuote: "Shifting the cloud chamber temperature gradient upward—reducing cooling power consumption while creating a 35–55 °C thermal differential on a compact 12V 5A benchtop apparatus.",
      overview: "Conventional cloud chambers rely on hard-to-source dry ice or power-hungry sub-zero chillers to drive the base plate far below 0 °C. Filed under Indian Patent Application 202421059911, this apparatus shifts the entire 35–55 °C temperature gradient upward—combining a nichrome-heated isopropyl alcohol sponge (40–67 °C) at the top with a fan-cooled Peltier base plate (5–12 °C) on a single 12V 5A supply.",
      
      story: {
        problem: `Conventional diffusion cloud chambers require dry ice—which is difficult to source reliably in many regions—or high-power sub-zero electrical chillers just to force the base plate below 0 °C and establish the temperature gradient required for alcohol vapor supersaturation.`,

        idea: `<p>Filed under <strong>Patent Application 202421059911</strong> (Aug 8, 2024), the core invention <strong>shifts the entire temperature gradient upward</strong> to cut cooling power consumption:</p>
        <ul>
          <li><strong>Heated Vapor Source (40 – 67 °C):</strong> Actively heating an isopropyl-alcohol-soaked sponge enhances vapor formation at the top of the chamber.</li>
          <li><strong>Moderate-Cold Base (5 – 12 °C):</strong> A Peltier module holds the base plate at 5–12 °C—establishing a full <strong>35–55 °C temperature gradient</strong> without fighting extreme sub-zero thermal loads.</li>
          <li><strong>Self-Contained 12V 5A Platform:</strong> Powered from standard 220V 50Hz AC mains converted to 12V 5A DC, with rear external 12V and 5V jacks ready for laser or UV illumination accessories.</li>
        </ul>`,

        engineering: `<ul>
          <li><strong>Upper Heating System:</strong> An isopropyl-alcohol-soaked sponge (50–1000 µm pore size) surrounded by a 25–50 turn nichrome wire heating coil (16–22 gauge) wired in parallel to the 12V supply inside a 3D-printed carrier.</li>
          <li><strong>Lower Cooling System:</strong> A Peltier thermoelectric module connected in parallel to 12V DC, backed by a dedicated heatsink stack and four parallel 12V cooling fans to reject waste heat and prevent base-plate temperature creep.</li>
          <li><strong>Embedded Monitoring & Expandability:</strong> An <strong>ATmega328P</strong> microcontroller (programmed in C++ on Arduino firmware, prototyped on breadboard and soldered onto a prototyping board) actively monitors cold-plate temperature and displays it on a 16×2 I2C LCD, while rear 12V and 5V power sockets support external laser and UV light sources.</li>
        </ul>`,

        design: `<p>Modeled around a 3D-printed base block with a precision friction-fit circular slot matching the glass bell jar (height 120–200 mm, diameter sized proportionally to the Peltier array length <em>a</em> from <code>a/√2</code> to <code>a/√2 + a/2</code>). The enclosure integrates dual-side fan shrouds, a rear SMPS mounting bracket, and back-panel IEC mains inlet plus external 12V/5V accessory ports.</p>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.5rem; margin-top: 1.75rem;">
          <figure class="chapter-media-frame" style="margin: 0;">
            <div class="project-img-frame" style="cursor: zoom-in;" data-img-zoom="assets/images/Cloud Chamber/cloud-chamber-cad-front.png">
              <img src="assets/images/Cloud Chamber/cloud-chamber-cad-front.png" alt="Front trimetric CAD view of the Cloud Chamber showing bell jar, upper heater ring, fan-cooled Peltier base, and LCD bay" loading="lazy" />
            </div>
            <figcaption style="font-family: var(--font-mono); font-size: 0.78rem; color: var(--text-muted); margin-top: 0.75rem;">
              CAD Front Trimetric — Friction-fit bell jar, upper sponge/heater assembly, dual-side cooling ducts, and display cutout
            </figcaption>
          </figure>
          <figure class="chapter-media-frame" style="margin: 0;">
            <div class="project-img-frame" style="cursor: zoom-in;" data-img-zoom="assets/images/Cloud Chamber/cloud-chamber-cad-back.png">
              <img src="assets/images/Cloud Chamber/cloud-chamber-cad-back.png" alt="Rear trimetric CAD view of the Cloud Chamber showing external 12V/5V accessory ports and AC mains power inlet" loading="lazy" />
            </div>
            <figcaption style="font-family: var(--font-mono); font-size: 0.78rem; color: var(--text-muted); margin-top: 0.75rem;">
              CAD Rear Trimetric — Expandable 12V/5V external sockets (for laser/UV illumination), terminals, and AC inlet
            </figcaption>
          </figure>
        </div>`,

        building: `<p>3D-printed the friction-fit bell jar base, upper heating-coil assembly, cooling fan shrouds, and power-supply brackets; assembled the glass bell jar, Peltier heatsink stack with four 12V fans, 220V-to-12V 5A power supply, routed cable looms, and soldered ATmega328P temperature-monitoring board into a compact benchtop unit.</p>
        <figure class="chapter-media-frame" style="margin-top: 1.75rem;">
          <div class="project-img-frame" style="cursor: zoom-in;" data-img-zoom="assets/images/Cloud Chamber/cloud-chamber-built.jpg">
            <img src="assets/images/Cloud Chamber/cloud-chamber-built.jpg" alt="Assembled physical Cloud Chamber prototype with glass bell jar, upper heater assembly, fan-cooled Peltier base, and 12V 5A power supply" loading="lazy" />
          </div>
          <figcaption style="font-family: var(--font-mono); font-size: 0.78rem; color: var(--text-muted); margin-top: 0.75rem;">
            Built Prototype — Completed benchtop Cloud Chamber apparatus with glass bell jar, cooling fan stack, and rear 12V 5A SMPS
          </figcaption>
        </figure>`,

        testing: `Benchtop electrical and thermal testing confirmed the shifted-gradient operation on the 12V 5A supply and revealed the formation of condensed isopropyl alcohol fumes directly onto the cooled base plate of the cloud chamber. (Experimental test video to be added in a future update.)`,

        whatFailed: ``,
        whatChanged: ``,

        currentStatus: `Physical prototype built and bench-tested (confirming condensed isopropyl alcohol fume formation on the base plate). Indian Patent Application Filed (App No: 202421059911).`,

        whatsNext: `Connecting external laser/UV lateral illumination to the rear 12V/5V accessory ports and capturing video documentation of vapor condensation and particle tracks.`
      },

      specs: [
        { label: "Patent Status", value: "Application Filed (App No: 202421059911)" },
        { label: "Thermal Gradient", value: "35 – 55 °C Shifted Gradient" },
        { label: "Hot / Cold Zones", value: "40 – 67 °C (Nichrome Heater) / 5 – 12 °C (Peltier)" },
        { label: "Power Supply", value: "220V 50Hz AC → 12V 5A DC (+ 12V & 5V Ext. Jacks)" },
        { label: "Bell Jar", value: "Friction-Fit Glass Bell Jar (120 – 200 mm Height)" },
        { label: "Heat Rejection", value: "Peltier + Heatsinks + 4× 12V Parallel Cooling Fans" },
        { label: "Controller", value: "ATmega328P (Arduino C++) + 16×2 I2C LCD" }
      ],

      gallery: [
        { url: "assets/images/Cloud Chamber/cloud-chamber-built.jpg", caption: "Assembled benchtop Cloud Chamber prototype with glass bell jar, fan-cooled Peltier base, and 12V 5A supply." },
        { url: "assets/images/Cloud Chamber/cloud-chamber-cad-front.png", caption: "Front trimetric CAD view showing bell jar, upper nichrome/sponge heater ring, and cooling ducts." },
        { url: "assets/images/Cloud Chamber/cloud-chamber-cad-back.png", caption: "Rear trimetric CAD view showing external 12V/5V laser/UV accessory ports and AC mains inlet." }
      ],

      tags: ["Physics", "Experimental Hardware", "Thermal Systems", "Patent Filed", "Instrumentation"]
    },

    {
      id: "08",
      slug: "modular-cnc-machine",
      title: "Modular CNC Machine",
      projectNumber: "PROJECT 08",
      category: "Manufacturing",
      subcategory: "Reconfigurable Machine Architecture",
      year: "2024",
      status: "Hardware Built",
      statusType: "completed",
      featured: false,
      heroImage: "assets/images/modular_cnc.jpg",
      shortDescription: "A custom-built 3-axis leadscrew-driven CNC platform featuring a replaceable modular tool head and a reconfigurable aluminum extrusion workbed—adaptable across PCB milling, wood engraving, laser engraving, and 3D printing.",
      leadQuote: "One rigid 3-axis leadscrew motion platform with a swappable tool head and reconfigurable extrusion bed—built to transform between milling, engraving, laser cutting, and 3D printing.",
      overview: "Designed as a versatile 3-axis desktop fabrication platform using leadscrew motion transmission for high power transmission. By combining a replaceable Z-axis tool-head mount with a reconfigurable aluminum extrusion rail workbed, a single chassis adapts cleanly between PCB milling, wood engraving, laser engraving, and 3D printing.",
      
      story: {
        problem: `Single-purpose desktop fabrication tools—separate PCB mills, wood routers, laser engravers, and 3D printers—duplicate the same 3-axis Cartesian motion architecture while adding unnecessary cost and workshop footprint.`,

        idea: `<p>Build a rigid <strong>3-axis leadscrew-driven CNC machine</strong> where both the tool side and the workpiece side are modular:</p>
        <ul>
          <li><strong>Replaceable Modular Head Mount:</strong> Swap the Z-axis carriage tool head between an end-milling spindle motor (PCB milling, wood engraving, soft-material cutting), a 3D-printing nozzle/extruder unit, a laser engraving head, or any other 3-DOF attachment.</li>
          <li><strong>Reconfigurable Aluminum Extrusion Base:</strong> An open-frame aluminum extrusion rail workbed that lets you adjust clamping geometry and mount PCBs, wood, metal stock, or dedicated print surfaces directly onto the rails.</li>
        </ul>`,

        engineering: `Uses leadscrews across all three axes driven by stepper motors with flexible shaft couplings, providing high mechanical power transmission and rigidity compared to belt-driven desktop setups—capable of handling cutting loads for milling and engraving while retaining smooth 3-DOF positioning for laser or additive heads.`,

        design: `Designed around a rigid slotted aluminum extrusion gantry frame braced with custom 3D-printed corner brackets, structural gussets, linear rod supports, and an interchangeable Z-axis tool-head mount. The moving Y-axis workbed uses an open grid of aluminum extrusion rails so different materials and fixtures can be clamped flexibly.`,

        building: `<p>Constructed the complete 3-axis mechanical chassis from aluminum extrusion rails, smooth linear guide rods, leadscrew drives, NEMA 17 stepper motors, and custom blue 3D-printed structural brackets, bearing supports, and replaceable head mount.</p>
        <figure class="chapter-media-frame" style="margin-top: 1.75rem;">
          <div class="project-img-frame" style="cursor: zoom-in;" data-img-zoom="assets/images/CNC Machine/modular-cnc-build.jpg">
            <img src="assets/images/CNC Machine/modular-cnc-build.jpg" alt="Custom-built 3-axis modular leadscrew CNC machine with replaceable head mount and aluminum extrusion rail base" loading="lazy" />
          </div>
          <figcaption style="font-family: var(--font-mono); font-size: 0.78rem; color: var(--text-muted); margin-top: 0.75rem;">
            Modular 3-Axis CNC Build — Leadscrew-driven gantry with replaceable Z-axis tool-head mount and reconfigurable aluminum extrusion base
          </figcaption>
        </figure>`,

        testing: `Built and assembled the 3-axis leadscrew motion chassis, replaceable tool-head carriage, and reconfigurable aluminum extrusion workbed to support multi-process operation across PCB milling, wood engraving, laser engraving, and 3D printing.`,

        whatFailed: ``,
        whatChanged: ``,

        currentStatus: `Physical 3-axis modular CNC frame, leadscrew drives, replaceable head mount, and reconfigurable aluminum extrusion rail workbed built and assembled.`,

        whatsNext: `Expanding swappable tool-head modules (end-milling spindle, laser engraver, and 3D-printing extruder) and logging multi-material fabrication tests.`
      },

      specs: [
        { label: "Kinematics", value: "3-Axis Cartesian Gantry (3-DOF)" },
        { label: "Drive System", value: "Leadscrew Motion Transmission (High Power)" },
        { label: "Tool Head", value: "Replaceable Modular Mount (Mill / Laser / 3D Print)" },
        { label: "Workbed", value: "Reconfigurable Aluminum Extrusion Rail Base" },
        { label: "Frame", value: "Aluminum Extrusions + Smooth Rods + 3D-Printed Brackets" },
        { label: "Target Processes", value: "PCB Milling · Wood & Laser Engraving · 3D Printing" }
      ],

      gallery: [
        { url: "assets/images/CNC Machine/modular-cnc-build.jpg", caption: "Assembled 3-axis leadscrew CNC platform with replaceable tool-head mount and reconfigurable aluminum extrusion bed." }
      ],

      tags: ["Manufacturing", "CNC", "Modular Hardware", "Machine Design", "3-Axis"]
    },

    {
      id: "09",
      slug: "nerve-link-emg-sensor",
      title: "Nerve Link — Custom sEMG Sensor",
      projectNumber: "PROJECT 09",
      category: "Electronics",
      subcategory: "Bio-Signal Hardware",
      year: "2025",
      status: "PCB Fabricated · Benchtop Validated",
      statusType: "completed",
      featured: false,
      heroImage: "assets/images/nerve_link.jpg",
      shortDescription: "A custom-designed and fabricated surface EMG (sEMG) bio-signal sensor PCB built as a compact, wearable alternative to commercial modules—cutting per-unit sensor cost by ~83% through custom multi-batch PCB fabrication and assembly.",
      leadQuote: "Turning a breadboarded prosthetic bio-signal circuit into a compact, wearable custom PCB at ~83% lower cost than off-the-shelf EMG modules.",
      overview: "Developed directly after the EMG-Controlled Bionic Arm to solve the high cost of commercial surface EMG modules. Nerve Link (Iteration 1) shrinks the analog bio-signal conditioning front-end onto a compact, finger-sized custom SMD PCB with both onboard electrode rings and an external 3-pin electrode breakout—delivering an ~83% per-unit cost reduction across multi-batch fabrication.",
      
      story: {
        problem: `Commercial off-the-shelf surface EMG sensor modules are disproportionately expensive for student builders, assistive-tech prototypes, and multi-channel prosthetic limbs—creating a major cost barrier to scaling accessible bionic hardware.`,

        idea: `<p>Following the breadboarded EMG circuit built for the <a href="#/work/emg-controlled-bionic-arm" style="color: var(--accent); text-decoration: underline;">EMG-Controlled Bionic Arm</a>, design and fabricate a dedicated, compact custom SMD PCB—<strong>Nerve Link (Iteration 1)</strong>—that integrates bio-signal amplification, filtering, rectification, gain tuning, and wearable electrode mounting at a fraction of commercial retail cost.</p>`,

        engineering: `<p>Human muscle contractions generate tiny differential surface bio-potentials (microvolts to millivolts). <strong>Nerve Link (<code>it1</code>)</strong> conditions these faint signals through a dual-IC (<code>U1</code>, <code>U2</code>) analog front-end powered from dual-rail supplies (<code>+</code>, <code>G</code>, <code>-</code>), incorporating an onboard gain-adjustment trimmer (<code>R16</code>), rectification diodes (<code>D1</code>, <code>D2</code>), SMD passive conditioning (<code>R1</code>–<code>R22</code>), and a clean analog output header (<code>O</code>, <code>G</code>) ready for direct microcontroller ADC acquisition.</p>`,

        design: `<p>Laid out as a compact, finger-sized blue solder-mask SMD PCB (silkscreened <code>Nerve link - it1</code>) featuring two large plated circular electrode-mount rings at opposite ends for direct wearable placement, alongside a 3-pin breakout header (<code>E1</code>, <code>E2</code>, <code>E3</code>) for tethered adhesive gel electrodes and four corner mounting holes.</p>
        <figure class="chapter-media-frame" style="margin-top: 1.75rem;">
          <div class="project-img-frame" style="cursor: zoom-in;" data-img-zoom="assets/images/EMG Sensor/nerve-link-pcb.jpeg">
            <img src="assets/images/EMG Sensor/nerve-link-pcb.jpeg" alt="Fabricated Nerve Link it1 custom blue SMD surface EMG sensor PCB" loading="lazy" />
          </div>
          <figcaption style="font-family: var(--font-mono); font-size: 0.78rem; color: var(--text-muted); margin-top: 0.75rem;">
            Fabricated PCB (Nerve link - it1) — Compact blue SMD sEMG sensor board with dual plated electrode rings, dual 14-pin SOIC stages, and external E1/E2/E3 header
          </figcaption>
        </figure>`,

        building: `Fabricated custom <strong>Nerve Link</strong> PCBs across multi-batch production runs along with discrete SMD and through-hole components—achieving an <strong>~83% reduction in per-unit cost</strong> compared to standard off-the-shelf EMG sensor modules.`,

        testing: `<p>Validated live forearm surface EMG signal capture using three disposable adhesive gel electrodes connected to the custom analog front-end and an Arduino Nano streaming live into the Arduino Serial Plotter. Clenching the fist produced crisp, immediate high-amplitude waveform pulses while relaxing returned cleanly to baseline—confirming reliable real-time muscle-activation detection.</p>
        <div class="chapter-videos-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.5rem; margin-top: 1.75rem;">
          <figure style="margin: 0;">
            <div class="project-video-frame" style="border-radius: var(--radius-md); overflow: hidden; background: #000; box-shadow: var(--shadow-md); border: var(--glass-border);">
              <video controls preload="metadata" style="width: 100%; display: block; max-height: 420px; object-fit: contain; background: #000;">
                <source src="assets/videos/EMG Sensor/nerve-link-testing.mp4" type="video/mp4">
                Your browser does not support HTML5 video.
              </video>
            </div>
            <figcaption style="font-family: var(--font-mono); font-size: 0.78rem; color: var(--text-muted); margin-top: 0.75rem;">
              Live Forearm sEMG Test — Real-time muscle contraction pulses captured via adhesive forearm electrodes on the Arduino Serial Plotter
            </figcaption>
          </figure>
        </div>`,

        whatFailed: ``,
        whatChanged: ``,

        currentStatus: `Custom PCB (Nerve link - it1) fabricated across multi-batch runs and live forearm sEMG signal capture validated on the bench, achieving an ~83% cost reduction over commercial off-the-shelf EMG sensors.`,

        whatsNext: `Complete populated SMD testing across the fabricated batch and integrate multi-channel Nerve Link modules directly into Iteration 2 of the motorized bionic hand.`
      },

      specs: [
        { label: "Board Revision", value: "Nerve Link (it1)" },
        { label: "Cost Advantage", value: "~83% per-unit cost drop vs. commercial EMG modules" },
        { label: "Electrode Interface", value: "Dual Plated Onboard Rings + 3-Pin Header (E1, E2, E3)" },
        { label: "Power & Output", value: "Dual-Rail Input (+, G, -) · Analog Output (O, G)" },
        { label: "Analog Stage", value: "Dual 14-Pin SOIC Front-End · Trimmer (R16) · D1/D2" },
        { label: "Validation", value: "Live Forearm sEMG Verified on Arduino Serial Plotter" }
      ],

      gallery: [
        { url: "assets/images/EMG Sensor/nerve-link-pcb.jpeg", caption: "Fabricated Nerve Link (it1) custom SMD surface EMG sensor PCB." }
      ],

      tags: ["Electronics", "PCB Design", "Bio-Signals", "EMG", "Assistive Tech"]
    }
  ],

  research: {
    publications: [
      {
        id: "pub-01",
        title: "Structural Optimization of a Rigid Boom Structure for a Patch Antenna for Satellite Applications",
        venue: "Simcenter Technology Conference 2026 · Final-Year Undergraduate Thesis (6-Month Internship at Dhruva Space)",
        year: "2026",
        authors: "Hardik Raut, et al.",
        status: "Conference Paper & B.Tech Thesis",
        abstract: "Completed as my final-year undergraduate thesis during a six-month mechanical engineering internship at Dhruva Space. Covers finite element modeling, modal analysis, and mass optimization of a compact rigid boom structure supporting a patch antenna for satellite applications under launch vibration PSD profiles and space-environment loading.",
        tags: ["Space Structures", "FEA", "Satellite Antennas", "Structural Optimization", "Dhruva Space"]
      },
      {
        id: "pub-02",
        title: "Empirical Kinematic Calibration & Data-Driven Inverse Kinematics for Closed-Chain Parallelogram Manipulators",
        venue: "Independent In-House Technical Manuscript",
        year: "2026",
        authors: "Hardik Raut",
        status: "In-House Technical Paper",
        abstract: "An independent, purely in-house technical manuscript deriving from first principles a five-stage empirical calibration and data-driven inverse kinematics framework for closed-chain parallelogram robotic manipulators without CAD geometry. Uses temporary dual HC-SR04 ultrasonic sensors, 7-sample median filtering, cubic bivariate polynomial surface fitting (0.44 cm RMSE), and a damped Levenberg–Marquardt analytic Jacobian solver to enable sensor-free 50 Hz Cartesian control.",
        tags: ["Robotics", "Kinematic Calibration", "Inverse Kinematics", "Least Squares", "In-House Research"]
      },
      {
        id: "pub-03",
        title: "Retractable Boom Deployment System",
        venue: "Independent In-House Technical Manuscript",
        year: "2025",
        authors: "Hardik Raut",
        status: "In-House Technical Paper",
        abstract: "An independent, purely in-house technical manuscript documenting the mechanical design, kinematic synchronization, and benchtop validation of a compact sub-1U (94 × 94 × 41.5 mm) pull-type retractable CubeSat boom deployer. Introduces a 2:1 geared dual-spindle freewheel clutch mechanism with tension-driven ribbon actuation for controlled, reversible 1-metre deployment and retraction with passive overspeed protection and blossoming suppression.",
        tags: ["Space Mechanisms", "Deployable Structures", "CubeSat", "Freewheel Clutch", "In-House Research"]
      }
    ],
    patents: [
      {
        id: "pat-01",
        title: "A Deployable and Retractable Membrane Deployment System",
        context: "Patent under COEP Satellite Initiative",
        appNumber: "202621073997",
        filedDate: "Jun 15, 2026",
        status: "Application Filed",
        statusBadge: "Pending Application",
        year: "2026",
        summary: "A mechanism facilitating controlled, jam-free bi-directional deployment and retraction of flexible membrane substrates and deployable solar arrays in volume-constrained aerospace vehicles."
      },
      {
        id: "pat-02",
        title: "Freewheel based Deployer for Satellite",
        context: "Personal Patent",
        appNumber: "202521120359",
        filedDate: "Dec 2, 2025",
        status: "Application Filed",
        statusBadge: "Pending Application",
        year: "2025",
        summary: "A compact pull-type retractable boom deployer for CubeSat applications featuring a dual-spindle freewheel mechanism and tension-driven ribbon actuation for controlled, reversible deployment with passive overspeed protection."
      },
      {
        id: "pat-03",
        title: "Electrolytic Thruster",
        context: "Personal Patent",
        appNumber: "473721-001",
        filedDate: "Sep 16, 2025",
        status: "Patent Granted",
        statusBadge: "Granted",
        year: "2025",
        summary: "A compact satellite propulsion system architecture integrating onboard pulsed water electrolysis with vacuum-compatible micropropulsion expansion for non-toxic in-orbit maneuvering."
      },
      {
        id: "pat-04",
        title: "The Cloud Chamber",
        context: "Personal Patent",
        appNumber: "202421059911",
        filedDate: "Aug 8, 2024",
        status: "Application Filed",
        statusBadge: "Pending Application",
        year: "2024",
        summary: "A low-power diffusion cloud chamber that shifts the 35–55 °C temperature gradient upward (40–67 °C nichrome-heated isopropyl alcohol sponge, 5–12 °C Peltier-cooled base with four cooling fans) on a 12V 5A supply, with ATmega328P I2C LCD temperature monitoring and external 12V/5V illumination ports."
      }
    ],
    conferences: [
      {
        id: "conf-01",
        title: "Simcenter Technology Conference 2026",
        location: "Pune, India",
        year: "May 7, 2026",
        topic: "Presented research paper: 'Structural Optimization of a Rigid Boom Structure for a Patch Antenna for Satellite Applications' — showcasing computational approaches to aerospace structural FEA, modal analysis, and optimization."
      },
      {
        id: "conf-02",
        title: "GeoSmart India Conference 2025 (incl. India–Japan Space & Geospatial Roundtable)",
        location: "Delhi, India",
        year: "Dec 2–5, 2025",
        topic: "Represented CSAT at the GeoSmart India Conference in Delhi and participated in the India–Japan Space & Geospatial Roundtable, engaging with industry, defense, and international aerospace stakeholders on satellite platform architectures."
      }
    ],
    awards: [
      {
        id: "award-01",
        title: "1st Place — Best Social Impact Category",
        forItem: "The Bionic Arm (UG Project Competition at COEP)",
        year: "Jun 21, 2025"
      },
      {
        id: "award-02",
        title: "Best Paper Presenter Team",
        forItem: "Effect of Constructive Divergence on Problem Solving Approaches (Industrial Psychology)",
        year: "Dec 5, 2024"
      }
    ]
  },

  notes: [
    {
      id: "note-01",
      slug: "empirical-kinematic-calibration-without-cad",
      title: "Replacing Analytical Kinematics with a 24-Point Ultrasonic Calibration Sweep",
      category: "Robotics",
      date: "December 2026",
      readTime: "4 min read",
      summary: "How measuring a closed-chain 4-DOF parallelogram arm with two temporary HC-SR04 sensors eliminated fragile CAD-based trigonometry and enabled sensor-free 50 Hz Cartesian control.",
      content: `Closed-chain parallelogram robotic arms keep heavy stepper motors near the base, but they couple motor axes non-linearly: driving Motor X to change reach also shifts height Z, and vice versa. On a 3D-printed prototype, exact link dimensions and assembly tolerances rarely match idealized CAD equations.

Instead of fighting analytical trigonometry, I built a five-stage empirical calibration loop on a Raspberry Pi 4 + Arduino Uno (GRBL) + Arduino Nano:
1. Temporarily bolt two orthogonal HC-SR04 ultrasonic sensors onto the end-effector (front-facing to a flat cupboard wall, downward-facing to the shelf) and sweep a 24-point boustrophedon (snake) motor grid to minimize backlash reversals.
2. Sample each point 7 times (30 ms apart) and take the median—giving a 50% breakdown point that completely rejects wild 40 kHz echoes off cables or linkage hinges.
3. Fit two independent 3rd-order bivariate polynomials (10 features each) via closed-form ordinary least squares, achieving RMSE = 0.44 cm across the workspace.
4. Differentiate the cubic surfaces analytically to form an exact 2×2 Jacobian and invert it in real time via Levenberg–Marquardt damping (< 0.2 ms, 3–5 iterations).
5. Save the 20 learned scalar weights to calibration_model.json, physically unbolt the temporary sonar sensors, and run 50 Hz sensor-free Cartesian joystick control.`,
      tags: ["Robotics", "Kinematic Calibration", "Inverse Kinematics", "GRBL"]
    },
    {
      id: "note-02",
      slug: "shifting-cloud-chamber-temperature-gradient",
      title: "Shifting a Cloud Chamber's Temperature Gradient Upward to Cut Cooling Power",
      category: "Physics",
      date: "October 2026",
      readTime: "3 min read",
      summary: "Why forcing a cloud chamber base plate below 0 °C wastes electrical power—and how heating the vapor source lets a 5–12 °C Peltier base still build a 35–55 °C gradient.",
      content: `Most DIY and commercial diffusion cloud chambers share a single assumption: cool the base plate far below 0 °C using dry ice or power-hungry multi-stage chillers. In practice, dry ice is hard to source reliably, and driving a thermoelectric Peltier stack deep into sub-zero territory creates massive waste-heat rejection problems.

In my filed patent design (App No: 202421059911), the key shift is realizing that alcohol vapor supersaturation depends on the temperature gradient rather than freezing temperatures alone:
1. Raise the upper isopropyl-alcohol-soaked sponge to 40–67 °C using a 25–50 turn nichrome heating coil on 12V DC, accelerating alcohol vapor formation.
2. Hold the Peltier-cooled base plate at just 5–12 °C backed by heatsinks and four parallel 12V cooling fans, maintaining a full 35–55 °C gradient across a 120–200 mm friction-fit glass bell jar.
3. Power the entire apparatus—heater, cooler, fans, ATmega328P + 16×2 I2C LCD monitor, and rear 12V/5V illumination sockets—from a single 12V 5A supply.

Benchtop testing confirmed condensed isopropyl alcohol fume formation directly onto the cooled base plate without dry ice.`,
      tags: ["Physics", "Thermal Systems", "Peltier", "Patent Filed"]
    },
    {
      id: "note-03",
      slug: "centrifugal-bubble-separation-water-electrolysis",
      title: "Centrifugal Bubble Separation for Membrane-Free Water Electrolysis",
      category: "Propulsion",
      date: "August 2026",
      readTime: "4 min read",
      summary: "Design notes on spinning an entire water storage chamber to simulate gravity for gas–liquid separation, paired with benchtop saltwater electrolysis experiments.",
      content: `Water is an ideal green spacecraft propellant—inert, dense, and safe during launch—until you try to electrolyze it in orbital microgravity. Without buoyancy, H2 and O2 bubbles cling directly to electrode plates instead of rising away, insulating the electrodes and stalling gas generation.

Rather than relying on complex, costly PEM membranes, my granted patent architecture (App No: 473721-001) spins the complete water storage chamber to generate artificial gravity via centrifugal force:
1. Denser liquid water stays pressed along the outer circumference where the conductive electrode plates sit inside the chamber.
2. Lighter electrolysis gas bubbles migrate inward toward the inner circumference, separating cleanly from the electrodes.
3. Controlled negative pressure from the vacuum of space draws the accumulated gases out through central extraction ports toward the thruster.

On the ground, I built a membrane-free 3D-printed multi-cell electrolyzer (switched wirelessly via an ESP32 + dual relays + PS5 controller) to benchmark water-to-salt concentration ratios and electrolysis efficiency before moving to full rotary thruster calculations and testing.`,
      tags: ["Propulsion", "Electrolysis", "Space Systems", "Patent Granted"]
    },
    {
      id: "note-04",
      slug: "from-nitinol-sma-to-custom-emg-pcb",
      title: "From Nitinol SMA Artificial Muscles to an ~83% Lower-Cost Custom EMG PCB",
      category: "Electronics",
      date: "June 2026",
      readTime: "4 min read",
      summary: "Lessons learned from heating Nitinol wire actuators in a bionic hand—and how fabricating the Nerve Link SMD sensor PCB slashed per-unit bio-signal sensor cost.",
      content: `Building Iteration 1 of our EMG-Controlled Bionic Arm at COEP Tech taught two sharp hardware lessons almost immediately:

1. Actuation Trade-Offs (SMA vs. Gear Motors): Thermally trained Nitinol (NiTi) Shape Memory Alloy wires actuate silently and compactly via Joule heating—especially after we replaced a wasteful linear series resistor with an LM2596 DC–DC buck converter. However, passive air cooling takes several seconds per cycle, making rapid continuous grasping sluggish. That bottleneck directly drove our Iteration 2 CAD redesign around compact palm-embedded gear motors.

2. Sensor Cost Bottleneck (Nerve Link): Commercial off-the-shelf surface EMG modules are far too expensive for multi-channel student and assistive robotics builds. After validating our breadboarded LM324 analog front-end, I laid out and fabricated a dedicated compact SMD PCB (Nerve link - it1) featuring dual plated onboard electrode rings, an external E1/E2/E3 header, onboard gain tuning, and dual-rail conditioning. Across multi-batch PCB fabrication and components, per-unit sensor cost dropped by ~83% while delivering crisp, real-time muscle contraction pulses on the Arduino Serial Plotter.`,
      tags: ["Electronics", "PCB Design", "EMG", "Shape Memory Alloy"]
    }
  ],

  about: {
    education: [
      {
        institution: "COEP Technological University",
        degree: "B.Tech — Manufacturing Science and Engineering",
        location: "Pune, India",
        note: "Nov 2022 – Aug 2026 · Focus on precision manufacturing, structural mechanics, digital fabrication, and space hardware systems."
      }
    ],
    experience: [
      {
        company: "Dhruva Space",
        role: "Mechanical Engineering Intern",
        type: "Internship",
        responsibilities: [
          "Structural engineering and mechanical CAD for aerospace structures",
          "Finite Element Analysis (FEA) and static load verification",
          "Vibration analysis and modal parameter extraction",
          "Design validation and manufacturing drawings"
        ]
      },
      {
        company: "COEP Satellite Initiative",
        role: "Structures Subsystem Lead",
        type: "Team Leadership & Engineering",
        responsibilities: [
          "Satellite structural architecture and CubeSat bus design",
          "Deployable mechanisms and boom systems engineering",
          "Environmental test design and verification planning",
          "Inter-subsystem coordination, team mentoring, and technical representation"
        ]
      }
    ],
    skills: [
      {
        category: "Mechanical Engineering",
        items: ["Mechanical Design", "CAD Modeling", "Mechanism Design", "Structural Engineering", "Finite Element Analysis (FEA)", "Vibration Analysis", "Design Optimization", "Design for Manufacturing (DFM)", "Precision Machining"]
      },
      {
        category: "Space Systems",
        items: ["Satellite Structures", "Deployable Structures", "Space Mechanisms", "Structural & Thermal Analysis", "CubeSat Architecture", "Environmental Testing"]
      },
      {
        category: "Robotics & Kinematics",
        items: ["Robotic Manipulators", "Kinematics & Dynamics", "Embedded Motion Control", "Sensor Integration", "Actuator Sizing"]
      },
      {
        category: "Electronics & Embedded",
        items: ["Embedded Systems", "Microcontrollers (ARM, AVR, ESP32)", "FPGA Prototyping", "PCB Design & Soldering", "Telemetry & Communication"]
      },
      {
        category: "Software & Simulation",
        items: ["SolidWorks", "Siemens NX", "Onshape", "Autodesk Inventor", "Fusion", "Altair Inspire", "Altair SimSolid", "Ansys Workbench", "MATLAB / Simulink", "KiCad", "Linux", "Arduino IDE"]
      }
    ],
    hardware: [
      "ESP32", "Raspberry Pi", "ATmega328P", "Tang Nano 9K FPGA", "NRF24L01 RF", "SX1278 LoRa", "OV7670 / OV3660 Cameras", "TMC2209 Drivers", "Strain Gauges & Load Cells"
    ],
    beyond: [
      "Experimental Physics & Particle Detection",
      "Low-Level Systems Programming",
      "Micro-Machining & Horology Mechanisms",
      "Astronomy & Spacecraft Trajectories",
      "AI-Assisted Mechanical Synthesis"
    ]
  }
};
