var express = require("express");
var router = express.Router();
var bus = require("../models/Buses");

// router.get('/', (req, res) => {
//     bus.find({ companyName, startCity, totalseats, availableseats }, (err, result) => {
//         if (err) res.send(err)
//         else res.json({ result })
//     })
// })

router.post("/", (req, res) => {
  // If caller provides a bus ID, return that bus. Otherwise, treat it as a route search.
  if (req.body && req.body.bId) {
    return bus.findOne({ _id: req.body.bId }, (err, busItem) => {
      if (err) {
        return res.json({
          status: false,
          message: "error while searching with ID",
        });
      }
      return res.json({ bus: busItem });
    });
  }

  if (!req.body || !req.body.startCity || !req.body.destination) {
    return res
      .status(400)
      .json({
        status: false,
        message: "startCity and destination are required",
      });
  }

  bus
    .find({ startCity: req.body.startCity, destination: req.body.destination })
    .exec((err, busItems) => {
      if (err) {
        return res.json({ status: false, message: "error while searching" });
      }
      return res.json({ bus: busItems });
    });
});

// router.post('/', (req, res) => {
//     let newBus = new bus(req.body)
//     newBus.save((err, bus) => {
//         if (err) console.log(err)
//         else res.status(201).json(bus)
//     })
// })

module.exports = router;
