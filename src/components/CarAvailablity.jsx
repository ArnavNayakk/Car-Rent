import React, { useState, useRef } from "react";
import { Icon } from "../icons/Icon";

function CarAvailability() {
  const [carNumber, setCarNumber] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const dateRef = useRef(null);
  const timeRef = useRef(null);

  const handleCheck = () => {
    console.log({ carNumber, date, time });
  };

  return (
    <div className="w-full rounded-xl border border-gray-200 bg-white p-4 mt-4 shadow-sm">
      <div className="mb-3 text-sm font-semibold text-gray-900">Car Availability</div>

      <div className="flex flex-col gap-3 md:flex-row items-stretch">
        <div className="relative md:w-1/3">
          <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
              <Icon name="Car" size={16} />
          </span>
          <input
            type="text"
             value={carNumber}
            onChange={(e) => setCarNumber(e.target.value)}
            placeholder="Car number"
            className=  "w-full rounded-lg border border-gray-300 pl-10 pr-8 py-2  text-sm focus:border-blue-700 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
          <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2 text-gray-400">
            <Icon name="Dropdown" size={16} />
          </span>
        </div>

        <div className="flex md:w-2/3 border border-gray-300 rounded-lg overflow-hidden">
          <div className="relative flex-1">
              <span
              className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400 cursor-pointer"
              onClick={() => dateRef.current.focus()}
            >
              <Icon name="Bookings" size={16} />
            </span>
              <input
              ref={dateRef}
              type="text"
              value={date}
                onChange={(e) =>  setDate(e.target.value)}
              placeholder="Select date"
              className="w-full border-none rounded-l-lg pl-10 pr-3 py-2 text-sm focus:outline-none"
            />
          </div>

          <div className="w-px bg-gray-300" />

          <div className="relative flex-1">
            <span
              className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400 cursor-pointer"
               onClick={() =>   timeRef.current.focus()}
            >
              <Icon name="Time" size={16} />
            </span>
            <input
              ref= {timeRef}
              type="text"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              placeholder="Select time"
              className=" w-full border-none rounded-r-lg pl-10 pr-3 py-2 text-sm focus:outline-none"
            />
          </div>
        </div>

        <button
          type="button"
          className="rounded-sm bg-blue-600 px-5 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 py-2 hover:cup"
          onClick= {handleCheck}
        >
             Check
        </button>
      </div>
    </div>
  );
}

export default CarAvailability;
