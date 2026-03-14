import React, { useState, useEffect } from "react";
import { FaAngleDoubleDown } from "react-icons/fa";
import "./Tab.css";
export default function SeatSelection() {
  const [passengerInfo, setPassengerInfo] = useState({});
  const [arrowDown, setArrowDown] = useState(false);
  const [reservedSeat, setReservedSeat] = useState([
    "1A",
    "2A",
    "2B",
    "3B",
    "4A",
    "5C",
    "6A",
    "7B",
    "7C",
    "8B",
    "9B",
    "9C",
  ]);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [confirmed, setConfirmed] = useState(false);
  const [confirmMessage, setConfirmMessage] = useState("");

  useEffect(() => {
    const storedSeats = localStorage.getItem("reservedSeats");
    if (storedSeats) {
      try {
        setSelectedSeats(JSON.parse(storedSeats));
      } catch {
        // ignore invalid JSON
      }
    }

    const storedBooking = localStorage.getItem("bookingData");
    if (storedBooking) {
      try {
        const booking = JSON.parse(storedBooking);
        if (booking && Array.isArray(booking.passengers)) {
          const info = booking.passengers.reduce((acc, p) => {
            if (p.seat) acc[p.seat] = { name: p.name, gender: p.gender };
            return acc;
          }, {});
          setPassengerInfo(info);
        }
      } catch {
        // ignore invalid JSON
      }
    }
  }, []);

  const toggleSeat = (seat, checked) => {
    setSelectedSeats((prev) => {
      if (checked) return [...prev, seat];
      return prev.filter((s) => s !== seat);
    });

    setPassengerInfo((prev) => {
      if (!checked) {
        const next = { ...prev };
        delete next[seat];
        return next;
      }
      return prev;
    });

    setConfirmed(false);
    setConfirmMessage("");
  };

  const updatePassengerName = (seat, value) => {
    setPassengerInfo((prev) => ({
      ...prev,
      [seat]: {
        ...(prev[seat] || {}),
        name: value,
      },
    }));
  };

  const updatePassengerGender = (seat, genderValue) => {
    setPassengerInfo((prev) => ({
      ...prev,
      [seat]: {
        ...(prev[seat] || {}),
        gender: genderValue,
      },
    }));
  };

  const handleSubmitDetails = (e) => {
    e.preventDefault();

    if (selectedSeats.length === 0) {
      setConfirmMessage("Please select at least one seat.");
      return;
    }

    const missing = selectedSeats.filter(
      (seat) =>
        !passengerInfo[seat] ||
        !passengerInfo[seat].name ||
        !passengerInfo[seat].gender,
    );

    if (missing.length > 0) {
      setConfirmMessage(
        `Please fill name and gender for seat(s): ${missing.join(", ")}`,
      );
      return;
    }

    const booking = {
      seats: selectedSeats,
      passengers: selectedSeats.map((seat) => ({
        seat,
        ...passengerInfo[seat],
      })),
    };

    localStorage.setItem("bookingData", JSON.stringify(booking));
    localStorage.setItem("reservedSeats", JSON.stringify(selectedSeats));
    localStorage.setItem(
      "nameData",
      JSON.stringify(booking.passengers.map((p) => p.name)),
    );

    setConfirmed(true);
    setConfirmMessage("✅ Details confirmed! You can proceed to Payment.");

    const paymentTab = document.querySelector('a[href="#menu2"]');
    if (paymentTab) paymentTab.click();
  };

  const renderPassengerData = (seatArray) => {
    return seatArray.map((seat) => {
      const info = passengerInfo[seat] || {};

      return (
        <form key={seat} className="form seatfrm">
          <p className="text-capitalize text-center">Seat No: {seat}</p>
          <input
            className="form-control seatInp"
            value={info.name || ""}
            onChange={(e) => updatePassengerName(seat, e.target.value)}
            type="text"
            name={`passenger-name-${seat}`}
            placeholder="Enter Name"
          />
          <div className="form-check form-check-inline">
            <input
              className="form-check-input"
              type="radio"
              name={`gender-${seat}`}
              id={`male-${seat}`}
              value="Male"
              checked={info.gender === "Male"}
              onChange={(e) => updatePassengerGender(seat, e.target.value)}
            />
            <label className="form-check-label" htmlFor={`male-${seat}`}>
              Male
            </label>
          </div>
          <div className="form-check form-check-inline">
            <input
              className="form-check-input"
              type="radio"
              name={`gender-${seat}`}
              id={`female-${seat}`}
              value="Female"
              checked={info.gender === "Female"}
              onChange={(e) => updatePassengerGender(seat, e.target.value)}
            />
            <label className="form-check-label" htmlFor={`female-${seat}`}>
              Female
            </label>
          </div>
        </form>
      );
    });
  };

  const seatRows = [
    ["1A", "1B", "1C"],
    ["2A", "2B", "2C"],
    ["3A", "3B", "3C"],
    ["4A", "4B", "4C"],
    ["5A", "5B", "5C"],
    ["6A", "6B", "6C"],
    ["7A", "7B", "7C"],
    ["8A", "8B", "8C"],
    ["9A", "9B", "9C"],
    ["10A", "10B", "10C"],
  ];

  const isSeatSelected = (seat) => selectedSeats.includes(seat);
  const isSeatDisabled = (seat) => reservedSeat.includes(seat) || confirmed;

  const renderSeat = (seat) => (
    <li key={seat} className="seat">
      <input
        type="checkbox"
        value={seat}
        id={seat}
        checked={isSeatSelected(seat)}
        disabled={isSeatDisabled(seat)}
        onChange={(e) => toggleSeat(seat, e.target.checked)}
      />
      <label htmlFor={seat}>{seat}</label>
    </li>
  );

  const renderSeatGrid = () => (
    <ol className="cabin fuselage">
      {seatRows.map((row, rowIdx) => (
        <li key={rowIdx} className={`row row--${rowIdx + 1}`}>
          <ol className="seats" type="A">
            {row.map((seat) => renderSeat(seat))}
          </ol>
        </li>
      ))}
    </ol>
  );

  return (
    <div className="ss">
      <div className="row">
        <div className="column1">
          <div className="plane">
            <form>{renderSeatGrid()}</form>
          </div>
        </div>
        <div className="column2">
          <div className="seatInfo">
            <form className="form-group">
              {renderPassengerData(selectedSeats)}
            </form>
            <div>
              <button
                onClick={(e) => handleSubmitDetails(e)}
                className="btn btn-info seatBT">
                Confirm Details
              </button>
            </div>
            {confirmMessage && (
              <div
                className={
                  confirmed
                    ? "alert alert-success mt-3"
                    : "alert alert-warning mt-3"
                }>
                {confirmMessage}
              </div>
            )}
            <div className={arrowDown ? "activeArrow2" : "nonActive"}>
              <FaAngleDoubleDown />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
