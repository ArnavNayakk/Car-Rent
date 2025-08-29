import React from 'react';
import { Icon } from "../icons/Icon";

import CarAvailablity from '../components/CarAvailablity';
import LiveCarStatus from '../components/LiveCarStatus';
import EarningSummary from '../components/EarningSummary';
import Search from '../components/Search';

function RightDasboard() {
  return (
    <div className='p-4 w-254'>

      <Search/>
      <CarAvailablity/>
      <LiveCarStatus/>
      <EarningSummary/>
    </div>
  );
}

export default RightDasboard;
