export type LocationDef = {
  id: string;
  name: string;
  roles: string[];
};

// Fixed classic pack. Order is column-major so a 2-column grid matches the mock:
// left column first, then the right column.
export const LOCATIONS: LocationDef[] = [
  {
    id: "airplane",
    name: "Airplane",
    roles: ["Pilot", "Co-pilot", "Flight Attendant", "Passenger", "Air Marshal", "Mechanic", "First-class Guest", "Baggage Handler"],
  },
  {
    id: "beach",
    name: "Beach",
    roles: ["Lifeguard", "Surfer", "Tourist", "Ice Cream Vendor", "Beach Photographer", "Volleyball Player", "Snorkeler", "Beach Waiter"],
  },
  {
    id: "cathedral",
    name: "Cathedral",
    roles: ["Priest", "Choir Singer", "Tourist", "Organist", "Parishioner", "Beggar", "Candle Seller", "Bell Ringer"],
  },
  {
    id: "embassy",
    name: "Embassy",
    roles: ["Ambassador", "Diplomat", "Security Officer", "Journalist", "Secretary", "Translator", "Visa Clerk", "Attaché"],
  },
  {
    id: "hotel",
    name: "Hotel",
    roles: ["Manager", "Receptionist", "Guest", "Housekeeper", "Concierge", "Bellhop", "Bartender", "Doorman"],
  },
  {
    id: "movie-studio",
    name: "Movie Studio",
    roles: ["Director", "Actor", "Cameraman", "Producer", "Stunt Double", "Makeup Artist", "Extra", "Sound Engineer"],
  },
  {
    id: "polar-station",
    name: "Polar Station",
    roles: ["Expedition Leader", "Scientist", "Medic", "Radio Operator", "Geologist", "Cook", "Mechanic", "Researcher"],
  },
  {
    id: "school",
    name: "School",
    roles: ["Teacher", "Principal", "Student", "Janitor", "Coach", "Librarian", "Nurse", "Hall Monitor"],
  },
  {
    id: "submarine",
    name: "Submarine",
    roles: ["Captain", "Navigator", "Sonar Operator", "Cook", "Engineer", "Sailor", "Medic", "Radio Operator"],
  },
  {
    id: "theater",
    name: "Theater",
    roles: ["Actor", "Director", "Stagehand", "Usher", "Playwright", "Audience Member", "Costume Designer", "Prompter"],
  },
  {
    id: "bank",
    name: "Bank",
    roles: ["Manager", "Teller", "Customer", "Security Guard", "Consultant", "Armored-car Driver", "Loan Officer", "Robber"],
  },
  {
    id: "casino",
    name: "Casino",
    roles: ["Dealer", "Gambler", "Bartender", "Bouncer", "Manager", "Hustler", "Pit Boss", "Cashier"],
  },
  {
    id: "circus",
    name: "Circus",
    roles: ["Acrobat", "Clown", "Ringmaster", "Magician", "Juggler", "Spectator", "Animal Trainer", "Ticket Seller"],
  },
  {
    id: "hospital",
    name: "Hospital",
    roles: ["Doctor", "Nurse", "Surgeon", "Patient", "Intern", "Paramedic", "Anesthesiologist", "Orderly"],
  },
  {
    id: "military-base",
    name: "Military Base",
    roles: ["General", "Soldier", "Medic", "Engineer", "Radio Operator", "Cook", "Guard", "Mechanic"],
  },
  {
    id: "pirate-ship",
    name: "Pirate Ship",
    roles: ["Captain", "First Mate", "Quartermaster", "Gunner", "Cook", "Lookout", "Navigator", "Cabin Hand"],
  },
  {
    id: "restaurant",
    name: "Restaurant",
    roles: ["Chef", "Waiter", "Host", "Food Critic", "Line Cook", "Diner", "Sommelier", "Dishwasher"],
  },
  {
    id: "space-station",
    name: "Space Station",
    roles: ["Commander", "Pilot", "Scientist", "Engineer", "Doctor", "Astronaut", "Communications Officer", "Botanist"],
  },
  {
    id: "supermarket",
    name: "Supermarket",
    roles: ["Manager", "Cashier", "Stocker", "Butcher", "Customer", "Security Guard", "Baker", "Bag Clerk"],
  },
  {
    id: "university",
    name: "University",
    roles: ["Professor", "Student", "Dean", "Teaching Assistant", "Janitor", "Librarian", "Researcher", "Admissions Officer"],
  },
];

export function locationById(id: string): LocationDef | undefined {
  return LOCATIONS.find((location) => location.id === id);
}
