import React from "react";
import { Icon } from "../icons/Icon";

const rows = [
  { no: 1, carNo: "6465", driver:  "Alex Noman", status: "Completed", color: "bg-emerald-500", earning: 35.44 },
   { no: 2, carNo: "5665", driver: "Razib Rahman", status: "Pending", color: "bg-blue-500", earning: 0.0 },
  { no: 3, carNo: "1755", driver: "Luke Norton", status:  "In route", color: "bg-red-500", earning: 23.5 },
];

function  StatusDot({ className  = "" }) {
  return <span className={`inline-block h-2.5 w-2.5  rounded-full ${className}`} />;
}

function DriverCell({ name }) {
  return (
    <div className="flex items-center gap-2">
      <div className="relative">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-gray-500">
          <Icon name="User"  size={14} />
          </div>
        </div>
      <span className="text-sm font-medium text-gray-900">{name}</span>
  </div>
  );
}

function LiveCarStatus() {
  return (
    <div className="w-full  border border-gray-200 bg-white mt-4 p-3 shadow-sm ">
      <div className="mb-1 flex items-center justify-between">
        <div className="text-sm font-semibold text-gray-900">Live Car Status</div>

          <button
           type="button"
      className="inline-flex items-center gap-1 rounded-md border border-gray-200 px-2 py-0.5 text-xs font-medium text-gray-700 hover:bg-gray-50"
        >
          <Icon name="Filter" size={14} /> Filter
        </button>
      </div>

        <div className="overflow-x-auto">
        <table className="w-full table-auto">
       <thead>
            <tr className="text-left text-xs text-gray-500">
              <th className="px-2 py-1 font-medium">No.</th>
              <th className="px-2 py-1 font-medium">Car no.</th>
                <th className="px-2  py-1 font-medium">Driver</th>
              <th className="px-2 py-1 font-medium">Status</th>
              <th className="px-2 py-1 font-medium">Earning</th>
              <th className="px-2 py-1" />
            </tr>
          </thead>
          <tbody>
            {rows.map((r, idx) => (
              <tr
                key={r.no}
                className={`border-t border-gray-100`}
              >
                <td className="px-2 py-2 text-sm text-gray-700">{String(r.no).padStart(2, "0")}</td>
                <td className="px-2 py-2">
                    <div className="inline-flex items-center gap-1 rounded-md  bg-blue-50 px-2 py-0.5 text-sm text-gray-900">
                   {r.carNo}
                  </div>
                </td>
                <td  className="px-2 py-2">
                  <DriverCell name={r.driver} />
                  </td>
                <td className="px-2 py-2">
                  <div className="flex items-center gap-2">
                    <StatusDot className={r.color} />
                    <span className="text-sm text-gray-500">{r.status}</span>
                  </div>
                </td>
     <td className="px-2 py-2 text-sm font-medium text-gray-500">
                  <span className="inline-flex items-center gap-1">
                    
                    {`$ ${r.earning.toFixed(2)}`}
                  </span>
                </td>
                <td className="px-2 py-2">
                  <button
                      type="button"
                    className="inline-flex items-center gap-1 rounded-sm bg-blue-600 px-3 py-1 text-xs font-medium text-white hover:cursor-pointer hover:bg-blue-700"
                  >
                    Details
                    <Icon  name="ChevronRight" size={14} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
          </table>
      </div>
    </div>
  );
}

export default LiveCarStatus;
