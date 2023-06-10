import React, { useEffect, useState } from 'react'
import {Link} from "react-router-dom"
import Header from './components/Header'
import Product from './components/Product'
import { deleteData } from '../functions/function'
const ProductListPage = () => {
  const [productListData, setProductListData] = useState();
  const [change, setChange] = useState(true)
  const [skuData, setSkuData] = useState([])
  
  // mass delete handler section
  const handleAddingInSkuData = (sku) => {
    setSkuData((prevData) => [...prevData, sku]);
  }
  const handleRemovingInSkuData = (sku) => {
    setSkuData((prevData)=>{
      let filteredData = prevData.filter(element=>element !== sku)
      if(filteredData ===undefined){
        filteredData = []
      }
      return filteredData
    })
  }
  //
  // products fetching section
  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch("http://localhost/scandiweb-full-stack-junior-site/backend/products");
        const data = await response.json();
        setProductListData(data);
      } catch (error) {
        console.error("Error fetching data:", error);
        
      }
    }
  
    fetchData();
  }, [change]);
  const productList = productListData && productListData.map(element=> 
  <div key={element.sku}>
    <Product data={element}
      handleAddingInSkuData={handleAddingInSkuData}
      handleRemovingInSkuData={handleRemovingInSkuData}
    />
  </div>)   
  //
  //send sku data section
  const deleteProducts = () => {
    if(skuData.length>0){
      deleteData(skuData, setChange)
    }
  }
  //
  return (
    <div >
      <Header>
        <div>Product List</div>
        <div>
            <Link to={`/add-product`}  className='removeDefaultLinkStyle' >
                <button>
                    ADD
                </button>
            </Link>
            <button onClick={()=>deleteProducts()} >
                MASS DELETE
            </button> 
        </div>
      </Header>
      <div className='productList'>
        {productList}
      </div>
    </div>
  )
}

export default ProductListPage