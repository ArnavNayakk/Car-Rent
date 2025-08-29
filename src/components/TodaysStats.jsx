import React, { useEffect, useState } from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

function TodaysStats() {
  const [dateTime, setDateTime] = useState("");

useEffect(() => {
  const interval = setInterval(() => {
    const now = new Date();

    const weekday = now.toLocaleString("en-US", { weekday: "short" }); 
    const day = now.toLocaleString("en-US", { day: "2-digit" });        
    const month = now.toLocaleString("en-US",  { month: "short" });     
    const year = now.getFullYear();                                      
    const time = now.toLocaleString("en-US",  { hour: "2-digit",minute: "2-digit", hour12: true }); 

    const formatted = `${weekday}, ${day} ${month},${year} ${time}`;
    setDateTime(formatted);
  }, 1000);

  return () => clearInterval(interval);
}, []);

  const donutData = {
     labels:  ['Hired', 'Cancelled', 'Pending'],
    datasets: [
      {
        data:  [54, 20, 26],
          backgroundColor: ['#0000ff', '#00ff00', '#ff0000'],
        hoverOffset: 6,
      },
    ],
  };

  const donutOptions = {
    cutout: '70%',
    plugins: { legend: { display: false } },
      maintainAspectRatio: false,
  };

  return (
    <div className="h-screen w-75  bg-[#f7f8f3] p-4 flex flex-col items-center justify-between">
      
      <div className="mb-2 mr-25">
        <p className="text-gray-600 font-semibold text-lg">Today Statistics</p>
        <p className="text-gray-400 text-sm">{dateTime}</p>
      </div>

      <div className="flex flex-col w-full justify-between flex-1 space-y-2">
          <div className="w-full bg-white px-3 py-4 rounded-xl shadow-md">
          <div className='flex justify-between items-center text-gray-500'>
            <p className="font-medium">Income</p>
            <span className="bg-blue-50 text-gray-500 text-xs px-2 py-1">Today</span>
          </div>
          <div className="border-t border-gray-200 my-2"></div>
          <div className='flex items-center justify-between'>
               <p className="text-xl font-bold text-black">$9460.00</p>
            <p className="text-red-500 font-semibold text-sm flex items-center">↓ 1.5%</p>
           </div>
          <p className="text-gray-400 text-xs mt-1">Compared to $9940 yesterday</p>
             <div className=  'flex justify-between h-6 text-gray-500 mt-1'>
            <p>Last week Income</p>
            <p className=" font-medium">$25658.00</p>
          </div>
        </div>

        <div className="w-full bg-white rounded-xl px-3 py-4 shadow-md">
          <div className='flex justify-between items-center text-gray-500'>
            <p className="font-medium">Expenses</p>
              <span className="bg-blue-50 text-gray-500 text-xs px-2 py-1 ">Today</span>
          </div>
          <div className="border-t border-gray-200 my-2"></div>
          <div className='flex items-center justify-between'>
            <p className="text-xl   font-bold text-black">$5660.00</p>
            <p className=  "text-green-500 font-semibold text-sm flex items-center">↑ 2.5%</p>
          </div>
          <p className="text-gray-400 text-xs mt-1">Compared to $5240 yesterday</p>
      <div className='flex justify-between h-6 text-gray-500 mt-1'>
            <p>Last week expenses</p>
            <p className="font-medium">$22658.00</p>
          </div>
        </div>

        <div className="w-full bg-white rounded-xl px-3 py-8 shadow-md flex flex-col items-center">
          <div className='w-full flex justify-between items-center text-gray-500 mb-2'>
              <p className='font-medium'>Hire vs Cancel</p>
            <span className='bg-blue-50 text-gray-500 text-xs px-2 py-1 '>Today</span>
          </div>

          <div className="border-t border-gray-200 my-2"></div>

                 < div className='w-32 h-32 '>
                 <Doughnut data={donutData} options={donutOptions} />
          </div>

          <div className='w-full space-y-1'>
            <div className='flex items-center justify-between'>
                <div className='flex items-center space-x-2'>
                  <span className='w-3 h-3 bg-blue-500 rounded-full'></span>
                  <p className='text-black text-xs'>Total Hired</p>
                </div>
              <p className='text-black font-semibold text-xs'>54%  <span className='text-green-500 text-lg'>↑</span></p>
            </div>

            <div className='flex items-center justify-between'>
              <div className='flex items-center space-x-2'>
                <span className='w-3 h-3 bg-green-500 rounded-full'></span>
                <p className='text-black text-xs '>Total Cancelled</p>
              </div>
              <p className='text-black  font-semibold text-xs'>20% <span className='text-green-500 text-lg'>↑</span></p>
            </div>

            <div className='flex items-center justify-between'>
              <div className='flex items-center space-x-2'>
                <span className='w-3 h-3 bg-red-500 rounded-full'></span>
                <p className='text-black text-xs'>Total Pending</p>
              </div>
              <p className='text-black  font-semibold text-xs '>26% <span className='text-red-500 text-lg'>↓</span></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TodaysStats;
