import React from 'react';
import { Icon } from "../icons/Icon"

function Search() {
  return (
    <div>
      <div className='flex w-full justify-end gap-4 mb-2 items-center'>
        <Icon name="Notifications"  size={20}  className="text-current" />

        <div className='relative w-64'>
          <input 
              type='search' 
            placeholder='Search here' 
            className='w-full border border-gray-200 rounded-lg px-4 py-2 outline-none text-sm'
        />
            <Icon 
            name="Search" 
            size={16} 
            className='absolute right-3  top-1/2 -translate-y-1/2   text-gray-400 pointer-events-none' 
          />
        </div>
        </div>
    </div>
  );
}

export default  Search;
