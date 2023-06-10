import React from 'react';
import { productTypes } from '../../data/data';
const TypeSwitcher = ({ changeType, selectedType }) => {
  

  return (
    <div className='typeSwitcher'>
      <p>Type Switcher</p>
      <div>
        <select id="productType" value={selectedType} onChange={(e) => changeType(e.target.value)}>
          <option value="">Type Switcher</option>
          {productTypes.map((option) => (
            <option key={option} className={selectedType === option ? 'selectedType' : undefined} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default TypeSwitcher;