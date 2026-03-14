const mongoose = require("mongoose");
const keys = require("./config/keys");
const Bus = require("./models/Buses");

const sampleBuses = [
  {
    companyName: "Unique Travels",
    busType: "AC Sleeper",
    busNumber: "UT-101",
    startCity: "Chennai",
    destination: "Hyderabad",
    totalSeats: "40",
    availableSeats: "40",
    pricePerSeat: "1200",
  },
  {
    companyName: "Unique Travels",
    busType: "Non-AC Seater",
    busNumber: "UT-102",
    startCity: "Chennai",
    destination: "Bangalore",
    totalSeats: "40",
    availableSeats: "40",
    pricePerSeat: "900",
  },
  {
    companyName: "Unique Travels",
    busType: "AC Seater",
    busNumber: "UT-103",
    startCity: "Bangalore",
    destination: "Chennai",
    totalSeats: "40",
    availableSeats: "40",
    pricePerSeat: "950",
  },
];

async function seed() {
  try {
    await mongoose.connect(keys.MongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    const count = await Bus.countDocuments();
    if (count > 0) {
      console.log(`Found ${count} buses already present. No seeding needed.`);
      process.exit(0);
    }

    const inserted = await Bus.insertMany(sampleBuses);
    console.log(`Inserted ${inserted.length} bus records.`);
    process.exit(0);
  } catch (err) {
    console.error("Seeding failed", err);
    process.exit(1);
  }
}

seed();
