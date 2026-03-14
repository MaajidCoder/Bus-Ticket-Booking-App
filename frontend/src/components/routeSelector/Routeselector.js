import React, { useState } from "react";
import "./Routeselector.css";
import * as apiCall from "./routeApifunc";
import BusList from "../BusList/BusList";
export default function Routeselector() {
  const [dataInp, setData] = useState([]);
  const [startCity, setStartCity] = useState("");
  const [destination, setDestination] = useState("");

  const handleToCity = (e) => {
    const value = e.target.value;
    setDestination(value);
    localStorage.setItem("destination", value);
  };

  const renderBusList = (dataInp) => {
    if (Array.isArray(dataInp) && dataInp.length > 0) {
      return <BusList value={dataInp} />;
    }

    if (Array.isArray(dataInp) && dataInp.length === 0) {
      return (
        <p className="text-center mt-4">No buses found for selected route.</p>
      );
    }

    return null;
  };

  const handleFromCity = (e) => {
    const value = e.target.value;
    setStartCity(value);
    localStorage.setItem("start", value);
  };

  const getRoutes = (e) => {
    e.preventDefault();

    if (!startCity || !destination) {
      return alert("Please choose both FROM and TO cities.");
    }

    apiCall
      .getRoutesFromApi(startCity, destination)
      .then((response) => response.data)
      .then((data) => {
        setData(data.bus);
      })
      .catch((err) => {
        console.error("Failed to fetch routes", err);
        alert("Failed to fetch routes. See console for details.");
      });
  };

  const handleDate = (e) => {
    localStorage.setItem("date", e.target.value);
  };

  return (
    <div className="rdc">
      <div className="form-group inline"></div>
      <div className="main-container">
        <form className="form-inline" onSubmit={(e) => getRoutes(e)}>
          <select
            name="ad_account_selected"
            data-style="btn-new"
            className="selectpicker"
            value={startCity}
            onChange={(e) => handleFromCity(e)}>
            <option value="">FROM</option>
            <option value="Chennai">Chennai</option>
            <option value="Bangalore">Bangalore</option>
          </select>
          <select
            name="ad_account_selected"
            data-style="btn-new"
            className="selectpicker"
            value={destination}
            onChange={(e) => handleToCity(e)}>
            <option value="">TO</option>
            <option value="Hyderabad">Hyderabad</option>
            <option value="Coimbatore">Coimbatore</option>
            <option value="Vishakapatnam">Vishakapatnam</option>
            <option value="Bangalore">Bangalore</option>
            <option value="Chenai">Chenai</option>
          </select>
          <input
            onChange={(e) => {
              handleDate(e);
            }}
            type="date"></input>
          <input type="submit" className=" btn btn-primary btn-md getRoute" />
        </form>

        <div>{renderBusList(dataInp)}</div>
      </div>
    </div>
  );
}
