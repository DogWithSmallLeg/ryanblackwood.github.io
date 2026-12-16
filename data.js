export const profile = {
  name: 'Ryan Blackwood',
  location: 'Bloomington, MN',
  email: 'ryan.j.blackwood@gmail.com',
  headline: 'Industrial controls & technical systems',
  summary: 'Hands-on technical professional working across industrial safety systems, infrastructure, and manufacturing. I document the systems I build, test, and restore.'
};

export const project = {
  slug: 'taurus-restoration',
  title: '2006 Ford Taurus Restoration',
  category: 'Automotive restoration',
  status: 'Engine running · Bodywork planned',
  image: 'restored-engine-bay',
  description: 'A hands-on engine rebuild and engine bay refurbishment after major mount failure, a cracked intake, coolant loss, corrosion, and an emissions failure.',
  gallery: [
    { image: 'initial-teardown', title: 'Initial teardown', detail: 'Intake area exposed during disassembly.' },
    { image: 'engine-open', title: 'Engine opened', detail: 'Cylinder heads removed to access the pistons and block.' },
    { image: 'valvetrain-detail', title: 'Valvetrain detail', detail: 'Close view of the exposed valvetrain during service.' },
    { image: 'engine-assembly', title: 'Engine assembly', detail: 'Engine bay during reassembly with intake removed.' },
    { image: 'intake-detail', title: 'Intake detail', detail: 'A closer look at the valve covers and intake area.' },
    { image: 'coated-manifold', title: 'Manifold refurbishment', detail: 'Exhaust manifold after surface preparation and coating.' },
    { image: 'manifold-heat-shield', title: 'Heat shield and tubing', detail: 'Manifold assembly with polished heat shield and tubing.' },
    { image: 'water-pump-detail', title: 'Water pump area', detail: 'Cooling system components during engine service.' },
    { image: 'restored-engine-bay', title: 'Refurbished engine bay', detail: 'The assembled engine bay after the rebuild.' }
  ]
};

export const roles = [
  { company: 'Detector Electronics', title: 'Material Handler', dates: 'Oct 2024 – Present', detail: 'Support engineering and manufacturing teams producing industrial safety systems. Assisted a Test Engineer for approximately five months with factory acceptance testing, test bench setup, instrumentation validation, and electrical troubleshooting.', tags: ['FAT', '4–20 mA', 'HART', 'EQP'] },
  { company: 'Best Buy', title: 'Warehouse Team Lead', dates: 'Aug 2021 – Apr 2023', detail: 'Led inventory, logistics, and daily workflow execution while supporting operational improvements, productivity, and accuracy.', tags: ['Team leadership', 'Logistics'] },
  { company: 'Geek Squad', title: 'Repair Agent', dates: 'Feb 2020 – Aug 2021', detail: 'Diagnosed and repaired computer hardware and software, then validated functionality.', tags: ['Hardware diagnostics', 'Repair'] },
  { company: 'Geek Squad', title: 'Consultation Agent', dates: 'Jun 2018 – Feb 2020', detail: 'Provided technical troubleshooting, diagnostics, and customer support.', tags: ['Technical support'] }
];

export const skillGroups = [
  { title: 'Controls & instrumentation', items: ['Factory acceptance testing', 'Eagle Quantum Premier', '4–20 mA loops', 'HART / Emerson TREX', 'LonWorks', 'Device wiring & fault simulation'] },
  { title: 'Infrastructure & networking', items: ['Proxmox', 'OPNsense', 'VLAN segmentation', 'Routing & VPNs', 'DNS services', 'Virtualized applications'] },
  { title: 'Manufacturing & fabrication', items: ['FreeCAD', 'Resin 3D printing', 'Barcode inventory concepts', 'Manufacturing workflows', 'Electrical troubleshooting', 'Multimeters & power supplies'] }
];

export const powerTiles = {
  title: 'PowerTiles',
  status: 'Printed prototypes · Powered mat in design',
  description: 'A modular tabletop terrain concept with three-part tile bases, planned lighting, and magnetic connections for expandable fantasy environments.',
  gallery: [
    { image: 'powertiles-assembled', title: 'Prototype frame', detail: 'A gloved hand holds the tile base with its frame visible.' },
    { image: 'powertiles-layers', title: 'Three-part base', detail: 'The separated base pieces show the outer plates and central frame.' },
    { image: 'powertiles-profile', title: 'Side profile', detail: 'The assembled base viewed from the edge.' },
    { image: 'powertiles-print-batch', title: 'Printed components', detail: 'Several printed tile components laid out after fabrication.' },
    { image: 'powertiles-workstation', title: 'Resin printing workstation', detail: 'ELEGOO Saturn 16K Ultra resin printer alongside the cleaning and curing station.' }
  ]
};

export const cavalierAudio = {
  title: '2002 Chevrolet Cavalier Car Audio',
  status: 'Mounts finished · Installation planned',
  description: 'A custom car audio project combining speaker measurements, 3D-printed mounts, and surface finishing for a 2002 Chevrolet Cavalier.',
  image: 'cavalier-4047',
  gallery: [
    { image: 'cavalier-measurement', title: 'Measurement sketch', detail: 'Hand-drawn speaker dimensions used to inform the mount design.' },
    { image: 'cavalier-4026', title: 'Speaker dimensions', detail: 'The round speaker and its mounting rim before the printed mount stage.' },
    { image: 'cavalier-4032', title: 'Prototype fit', detail: 'A speaker paired with the printed prototype mount and fasteners.' },
    { image: 'cavalier-4047', title: 'Finished mounts', detail: 'The prepared and painted black mounts with the speakers assembled.' },
    { image: 'cavalier-4046', title: 'Tweeter detail', detail: 'A close view of a tweeter and its mounting bracket.' },
    { image: 'cavalier-4045', title: 'Tweeter pair', detail: 'Both tweeters shown with their brackets.' }
  ]
};
