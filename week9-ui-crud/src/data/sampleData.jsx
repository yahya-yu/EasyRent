
// Starting data for Week 9 (no backend yet).

export const currentUser = "Yahya";

export const categories = ["Cameras", "Bicycles", "Tools", "Furniture", "Camping", "Electronics"];

export const conditions = ["New", "Like New", "Good", "Fair"];

export const sampleItems = [
    {
        id: 1,
        name: "Canon EOS 250D Camera",
        description: "DSLR camera with an 18-55mm lens, charger and bag.",
        category: "Cameras",
        pricePerDay: 8,
        condition: "Like New",
        isAvailable: true,
        locationName: "Al Khuwair, Muscat",
        imageUrl: "/images/camera.jpg",
        owner: "Khalid",
    },
    {
        id: 2,
        name: "Mountain Bike",
        description: "21-speed mountain bike with helmet included.",
        category: "Bicycles",
        pricePerDay: 4,
        condition: "Good",
        isAvailable: true,
        locationName: "Qurum, Muscat",
        imageUrl: "/images/bike.jpg",
        owner: "Yahya",
    },
    {
        id: 3,
        name: "Electric Drill Set",
        description: "Cordless drill with two batteries and 30 drill bits.",
        category: "Tools",
        pricePerDay: 3,
        condition: "Good",
        isAvailable: true,
        locationName: "Al Seeb, Muscat",
        imageUrl: "/images/drill.jpg",
        owner: "Khalid",
    },
    {
        id: 4,
        name: "Folding Tables (set of 4)",
        description: "Plastic folding tables, good for parties and events.",
        category: "Furniture",
        pricePerDay: 6,
        condition: "Fair",
        isAvailable: true,
        locationName: "Ruwi, Muscat",
        imageUrl: "/images/tables.jpg",
        owner: "Yahya",
    },
    {
        id: 5,
        name: "4-Person Camping Tent",
        description: "Waterproof tent, easy to set up in 10 minutes.",
        category: "Camping",
        pricePerDay: 5,
        condition: "Like New",
        isAvailable: true,
        locationName: "Al Amerat, Muscat",
        imageUrl: "/images/tent.jpg",
        owner: "Khalid",
    },
    {
        id: 6,
        name: "HD Projector",
        description: "Full HD projector with HDMI cable and a 100 inch screen.",
        category: "Electronics",
        pricePerDay: 7,
        condition: "Good",
        isAvailable: true,
        locationName: "Al Khoudh, Muscat",
        imageUrl: "/images/projector.jpg",
        owner: "Yahya",
    },
    {
        id: 7,
        name: "Camera Tripod",
        description: "Aluminium tripod, 160 cm, works with phones and cameras.",
        category: "Cameras",
        pricePerDay: 1.5,
        condition: "New",
        isAvailable: true,
        locationName: "Bausher, Muscat",
        imageUrl: "/images/tripod.jpg",
        owner: "Yahya",
    },
    {
        id: 8,
        name: "Aluminium Step Ladder",
        description: "Aluminium step ladder with 5 steps.",
        category: "Tools",
        pricePerDay: 2,
        condition: "Fair",
        isAvailable: false,
        locationName: "Nizwa",
        imageUrl: "/images/ladder.jpg",
        owner: "Khalid",
    },
];

export const sampleRequests = [
    { id: 1, itemName: "Mountain Bike", renter: "Khalid", startDate: "2026-11-18", endDate: "2026-11-20", status: "pending" },
    { id: 2, itemName: "HD Projector", renter: "Khalid", startDate: "2026-11-25", endDate: "2026-11-26", status: "accepted" },
    { id: 3, itemName: "Camera Tripod", renter: "Khalid", startDate: "2026-11-28", endDate: "2026-11-30", status: "rejected" },
];
