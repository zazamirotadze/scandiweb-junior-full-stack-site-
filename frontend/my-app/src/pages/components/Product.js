import React, {useState} from 'react'

const Product = ({data, handleAddingInSkuData, handleRemovingInSkuData}) => {
  const [isChecked, setIsChecked] = useState(false);

  const handleCheckboxChange = (event, sku) => {
    setIsChecked(event.target.checked);
    if (event.target.checked) {
      handleAddingInSkuData(sku)
    } else {
      handleRemovingInSkuData(sku)
    }
  };
  return (
    <div className='product' >
        <input className='delete-checkbox' type='checkbox' checked={isChecked} 
          onChange={event=>handleCheckboxChange(event, data.sku)} />
        <div>{data.sku}</div>
        <div>{data.name}</div>
        <div>{data.price}</div>
        {data.size && <div>Size: {data.size}</div>}
        {data.weight && <div>Weight: {data.weight}</div>}
        {data.heightxwidthxlength && <div>Dimension: {JSON.parse(data.heightxwidthxlength)}</div>}
    </div>
  )
}

export default Product