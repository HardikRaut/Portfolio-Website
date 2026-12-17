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
    location: "Pune, India",
    currentlyBuilding: "Experimental propulsion systems and compact spacecraft mechanisms.",
    currentlyBuildingDate: "September 2026",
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
      year: "2026",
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
      year: "2026",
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
      year: "2025",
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
      title: "Custom Satellite Flight Computer",
      projectNumber: "PROJECT 06",
      category: "Electronics",
      subcategory: "Space Systems",
      year: "2024",
      status: "Hardware Validated",
      statusType: "completed",
      featured: false,
      heroImage: "assets/images/flight_computer.jpg",
      shortDescription: "A custom embedded flight-computer prototype built around an ATmega328P, exploring spacecraft electronics and embedded systems.",
      leadQuote: "Custom avionics hardware architecture engineered for low-power spacecraft telemetry and subsystem telemetry control.",
      overview: "Designed as an avionics architecture testbed to study power-efficient satellite command & data handling (C&DH), fault tolerance, and multi-sensor bus integration.",
      
      story: {
        problem: "Commercial off-the-shelf development boards lack redundant power regulation, watchdog circuitry, and space-format bus pinouts needed for satellite subsystem integration.",
        idea: "Design a dedicated CubeSat-compatible avionics board with isolated SPI/I2C sensor buses, redundant LDO regulators, onboard flash logging, and external hardware watchdog supervisor.",
        engineering: "Features an ATmega328P microcontroller core, external SPI flash memory for telemetry buffering, Texas Instruments TPS-series low-dropout regulators, and radio transceiver header pins.",
        design: "2-layer PCB designed in KiCad with continuous ground plane, thermal relief vias, gold ENIG surface finish, and standard PC/104 form factor mounting hole pattern.",
        building: "SMD reflow soldered in workshop lab, cleaned in ultrasonic PCB bath, and bench-tested with logic analyzers and oscilloscopes.",
        testing: "Subjected to 72-hour continuous telemetry ping test, simulated sensor dropouts, and brown-out voltage recovery cycles.",
        whatFailed: "I2C bus lockup occurred when a slave sensor experienced voltage dips during high-draw transmit bursts.",
        whatChanged: "Added automatic I2C bus recovery routine with software clock-toggling and dedicated power isolation switches for sensor peripherals.",
        currentStatus: "Hardware validated and utilized across satellite subsystem test benches.",
        whatsNext: "Designing 32-bit Cortex-M7 radiation-tolerant architecture with FRAM memory."
      },

      specs: [
        { label: "Core MCU", value: "ATmega328P @ 16 MHz (5V / 3.3V Logic)" },
        { label: "Form Factor", value: "CubeSat PC/104 Standard Mounting" },
        { label: "Storage", value: "32 Mbit SPI Flash Memory" },
        { label: "Interfaces", value: "SPI, I2C, UART, JTAG/ISP" },
        { label: "Power Draw", value: "120 mW nominal operating" }
      ],

      gallery: [
        { url: "assets/images/flight_computer.jpg", caption: "Flight computer PCB during oscilloscope signal integrity verification." }
      ],

      documents: [
        { name: "PCB Schematic & Board Layout", type: "PDF Schematic", size: "2.1 MB", filename: "Flight_CPU_Schematics.pdf" },
        { name: "Gerber Manufacturing Package", type: "ZIP", size: "3.4 MB", filename: "Flight_CPU_Gerbers.zip" }
      ],

      tags: ["Electronics", "Avionics", "Embedded Systems", "PCB Design", "CubeSat"]
    },

    {
      id: "07",
      slug: "modular-cnc-machine",
      title: "Modular CNC Machine",
      projectNumber: "PROJECT 07",
      category: "Manufacturing",
      subcategory: "Machine Architecture",
      year: "2024",
      status: "Operational in Workshop",
      statusType: "completed",
      featured: false,
      heroImage: "assets/images/modular_cnc.jpg",
      shortDescription: "An experimental modular CNC platform exploring accessible digital manufacturing and machine architecture.",
      leadQuote: "Building precision machine tools to build better physical prototypes.",
      overview: "To accelerate physical rapid prototyping, Hardik designed and assembled a high-rigidity modular 3-axis CNC milling machine for precision machining of aluminum, brass, acetal, and engineering composites.",
      
      story: {
        problem: "Commercial desktop CNC routers frequently use rubber V-wheels on extruded aluminum tracks, lacking the dynamic stiffness required for tight-tolerance aluminum machining.",
        idea: "A modular, gantry-style CNC machine built around MGN15 linear profile guide rails, C7 ballscrews, and heavy structural aluminum T-slot extrusions.",
        engineering: "Direct-drive NEMA 23 stepper motors on X/Y/Z axes coupled to ballscrews via zero-backlash spider couplings. 1.5 kW air-cooled variable frequency spindle capable of up to 24,000 RPM.",
        design: "Finite Element Analysis (FEA) performed on gantry risers to minimize resonance and deflection during heavy end-mill engagement.",
        building: "Machined own custom aluminum motor mounts, gantry plates, and tramming fixtures. Trammed machine bed to within 0.03 mm across full 300 × 300 mm work envelope.",
        testing: "Machined test calibration blocks measuring dimensional accuracy, perpendicularity, surface finish (Ra), and circularity.",
        whatFailed: "Initial single-motor Y-axis drive caused subtle gantry racking under asymmetric tool loads.",
        whatChanged: "Converted to dual-stepper synchronized Y-axis leadscrew configuration with independent homing limit switches for automatic squaring.",
        currentStatus: "Primary rapid machining platform in workshop, having produced parts for all subsequent aerospace and robotic prototypes.",
        whatsNext: "Adding 4th rotary axis indexing head and minimum quantity lubrication (MQL) mist system."
      },

      specs: [
        { label: "Work Envelope", value: "300 × 300 × 90 mm (X, Y, Z)" },
        { label: "Linear Guides", value: "MGN15 Precision Profile Linear Rails" },
        { label: "Drive Mechanism", value: "SFU1204 Anti-Backlash Ballscrews" },
        { label: "Spindle", value: "1.5 kW Air-Cooled ER11 (24k RPM)" },
        { label: "Positional Accuracy", value: "± 0.03 mm across envelope" }
      ],

      gallery: [
        { url: "assets/images/modular_cnc.jpg", caption: "Custom modular CNC milling machine during aluminum prototype machining." }
      ],

      documents: [
        { name: "Machine Architecture & Structural FEA", type: "PDF Report", size: "3.7 MB", filename: "Modular_CNC_Design_Report.pdf" }
      ],

      tags: ["Manufacturing", "CNC", "Machine Design", "Mechanical Engineering", "Tooling"]
    },

    {
      id: "08",
      slug: "cloud-chamber",
      title: "Cloud Chamber",
      projectNumber: "PROJECT 08",
      category: "Physics",
      subcategory: "Experimental Hardware",
      year: "2023",
      status: "Operational Apparatus",
      statusType: "completed",
      featured: false,
      heroImage: "assets/images/cloud_chamber.jpg",
      shortDescription: "An experimental apparatus built to visualize particle tracks and explore radiation physics through hands-on experimentation.",
      leadQuote: "Making the invisible visible: observing background cosmic rays and alpha particle ionization trails in real time.",
      overview: "Built to observe subatomic physics directly. A continuously sensitive diffusion cloud chamber creates a supersaturated alcohol vapor zone where ionizing radiation triggers instantaneous condensation trails.",
      
      story: {
        problem: "Traditional cloud chambers using dry ice have short run times (under 30 minutes) and suffer from temperature instability.",
        idea: "A solid-state, continuously operating Peltier-cooled diffusion chamber with closed-loop water cooling and precision LED sheet illumination.",
        engineering: "Multi-stage thermoelectric Peltier cooling stack capable of reaching -32°C at the condenser plate, paired with a top-mounted heated alcohol felt reservoir.",
        design: "Clear borosilicate glass cylinder sealed with silicone gaskets to maintain an airtight alcohol atmosphere with high optical clarity.",
        building: "Assembled thermal management block with high-flow liquid CPU radiator, integrated digital temperature sensors, and high-voltage static clearing grid (+1 kV).",
        testing: "Successfully visualized background cosmic muon tracks and dense, high-LET alpha particle trajectories from weak test sources.",
        whatFailed: "Thermal bottleneck at the hot side of the Peltier elements initially prevented reaching temperatures below -20°C.",
        whatChanged: "Upgraded water-cooling loop with copper cold plate and high-velocity pump, easily achieving continuous -30°C stability.",
        currentStatus: "Fully functional physics demonstration and experimental radiation apparatus.",
        whatsNext: "Automating particle track trajectory detection using high-frame-rate computer vision."
      },

      specs: [
        { label: "Cooling Method", value: "Thermoelectric Peltier + Liquid Heat Exchanger" },
        { label: "Condenser Temperature", value: "-30°C to -32°C continuous" },
        { label: "Vapor Medium", value: "Isopropanol (99.9% Purity)" },
        { label: "Illumination", value: "High-CRI Lateral Collimated LED Sheet" },
        { label: "High Voltage Field", value: "+1.2 kV Electrostatic Clearing Grid" }
      ],

      gallery: [
        { url: "assets/images/cloud_chamber.jpg", caption: "Alpha particle ionization tracks visualized in supersaturated vapor layer." }
      ],

      documents: [
        { name: "Diffusion Chamber Physics & Thermal Calculations", type: "PDF Notes", size: "2.8 MB", filename: "Cloud_Chamber_Physics_Notes.pdf" }
      ],

      tags: ["Physics", "Experimental Hardware", "Thermal Systems", "Particle Physics"]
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
        abstract: "Completed as my final-year undergraduate thesis during a six-month structural engineering internship at Dhruva Space. Covers finite element modeling, modal analysis, and mass optimization of a compact rigid boom structure supporting a patch antenna for satellite applications under launch vibration PSD profiles and space-environment loading.",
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
        summary: "A continuously operating solid-state diffusion cloud chamber apparatus with thermoelectric multi-stage Peltier cooling, high-voltage electrostatic clearing grid, and precision illumination for real-time particle track visualization."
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
      slug: "tape-spring-hysteresis-observations",
      title: "Measuring Hysteresis and Micro-Stiction in CuBe2 Tape Springs",
      category: "Space Mechanisms",
      date: "September 02, 2026",
      readTime: "4 min read",
      summary: "Experimental notes on non-linear strain behavior during continuous unspooling cycles at varied thermal setpoints.",
      content: `When calculating deployment force margins for compact boom deployers, classic linear beam theory overestimates the available unwinding torque near the center hub by approximately 18-22%.

In our test bench trials with 0.12 mm Beryllium-Copper (CuBe2) heat-treated strips, we observed significant inter-layer friction when unlubricated in ambient conditions. Under high vacuum, this manifests as micro-stiction steps unless an ultra-thin sputtered dry-film MoS2 or Diamond-Like Carbon (DLC) coating is applied.

Key findings:
1. Ribbon thickness tolerance (± 0.005 mm) directly impacts deployment force exponentially (proportional to t³).
2. Spool hub radius must exceed 12x ribbon thickness to eliminate plastic strain during 6-month stowage.
3. Fluidic damping must scale non-linearly with deployment velocity to avoid terminal snap-back shocks.`,
      tags: ["Mechanisms", "Testing", "Materials", "Space Systems"]
    },
    {
      id: "note-02",
      slug: "electrolysis-bubble-dynamics-micro-gravity",
      title: "Gas-Liquid Boundary Separation in Miniature Electrolysis Cells",
      category: "Propulsion",
      date: "August 18, 2026",
      readTime: "5 min read",
      summary: "Observations on two-phase fluid behavior and membrane water-flooding prevention in compact hydrogen/oxygen generators.",
      content: `In ground testing of water electrolysis for micro-propulsion, buoyancy naturally pulls H2 and O2 bubbles away from the titanium mesh electrodes. However, in orbital microgravity, surface tension dominates, and gas bubbles coalesce into an insulating sheath over the catalyst layer.

We constructed a high-speed optical monitoring cell to evaluate acoustic vibration agitation at 28 kHz.

Preliminary findings indicate that ultrasonic pulse agitation effectively dislodges micro-bubbles under 50 microns before they coalesce, reducing cell overpotential by 310 mV at 1.5 A/cm² current density.`,
      tags: ["Propulsion", "Fluidics", "Electrochemistry", "Experiments"]
    },
    {
      id: "note-03",
      slug: "machining-thin-walled-aluminum-envelopes",
      title: "Fixturing Strategy for 0.8 mm Thin-Wall 6061-T6 CubeSat Chassis",
      category: "Manufacturing",
      date: "July 24, 2026",
      readTime: "3 min read",
      summary: "Eliminating harmonic chatter and workpiece deflection when CNC milling lightweight aerospace structural envelopes.",
      content: `Machining 0.8 mm structural ribs on 6061-T6 aluminum without distortion requires strict control over tool engagement angle and clamping stress.

Our standardized workflow:
1. Low melting point alloy (Cerrobend) or machinable wax backing poured inside the hollowed pocket for internal support during final finish passes.
2. 3-flute carbide DLC-coated micro endmills running at 18,000 RPM with 0.08 mm chip load.
3. Climb milling exclusively with constant engagement trochoidal toolpaths to minimize radial cutting forces.

Result: Wall thickness uniformity held within ± 0.015 mm with zero measurable rib warping.`,
      tags: ["Manufacturing", "CNC", "Machining", "CAD/CAM"]
    },
    {
      id: "note-04",
      slug: "emg-filter-hardware-topology",
      title: "Active Analog Front-End Filtering for Bio-Potential Extraction",
      category: "Electronics",
      date: "May 10, 2026",
      readTime: "4 min read",
      summary: "Hardware schematics and Bode plot analysis for 50 Hz power-line notch and muscle signal conditioning.",
      content: `Capturing surface electromyography signals in typical urban laboratories is notorious for 50 Hz electromagnetic interference. Digital notch filters introduce phase distortion and computation latency on simple microcontrollers.

A hardware Twin-T active notch filter with adjustable Q-factor combined with an instrumentation amplifier (AD620) yields superior signal-to-noise ratio (> 82 dB) before ADC digitization.

The total group delay across the 20 Hz - 450 Hz bio-signal band was measured under 2.2 ms, ensuring near-zero perceptual lag for prosthetic actuation.`,
      tags: ["Electronics", "Analog", "Bio-Signals", "PCB"]
    }
  ],

  about: {
    education: [
      {
        institution: "COEP Technological University",
        degree: "B.Tech — Manufacturing Engineering",
        location: "Pune, India",
        note: "Focus on precision manufacturing, structural mechanics, digital fabrication, and space hardware systems."
      }
    ],
    experience: [
      {
        company: "Dhruva Space",
        role: "Structural Engineering Intern",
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
        items: ["MATLAB / Simulink", "SolidWorks", "Siemens NX", "Autodesk Inventor", "Onshape", "NX Nastran", "ROS 2", "Linux", "KiCad", "Arduino IDE"]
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
