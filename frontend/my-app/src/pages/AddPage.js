import React, { useState, useEffect } from "react";
import TypeSwitcher from "./components/TypeSwitcher";
import { Link, useNavigate } from "react-router-dom";

import Header from "./components/Header";
import { specialProductsData } from "../data/data";
import { emptynessChecker, validityChecker, postData } from "../functions/function";
const AddPage = () => {
  // after product is inserted redirect should happen handler
  const navigate = useNavigate();

  const handleRedirect = () => {
    navigate('/');
  };
  //
  const [errorMessage, setErrorMessage] = useState("");
  const [selectedType, setSelecteType] = useState("");
  const changeType = (element) => {
    setSelecteType(element);
  };

  const specialProduct = specialProductsData.find((type) => type.id === selectedType);

  const [formData, setFormData] = useState({
    sku: "",
    name: "",
    price: "",
    specialAttribute: [],
  });

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };
 
  const handleSpecialAttributeValuesChange = (attribute, value) => {
    setFormData((prevData) => {
      const updatedSpecialAttribute = prevData.specialAttribute.map((element) => {
        if (element.hasOwnProperty(attribute)) {
          return { ...element, [attribute]: value };
        }
        return element;
      });

      return {
        ...prevData,
        specialAttribute: updatedSpecialAttribute,
      };
    });
  };


  useEffect(() => {
    const specialProductAttributesArray = specialProduct ? specialProduct.attributes.map((attribute) => ({ [attribute]: "" })) : [];
    setFormData((prevData) => ({
      ...prevData,
      specialAttribute: specialProductAttributesArray,
    }));
  }, [selectedType]);

  const handleSubmit = (formData) => {
    const isEmpty = emptynessChecker(formData);
    
    if(isEmpty){
      setErrorMessage("Please, submit required data")
    }else{
      const isCorrectInput =validityChecker(formData);
      if(isCorrectInput){
        const formDataToPost = {
          ...formData,
          productType: selectedType
        }
        postData(formDataToPost, setErrorMessage, handleRedirect);
      }else{
        setErrorMessage("Please, provide the data of indicated type")
      }
    }
  };
 

  return (
    <>
      <Header>
        <div>Product Add</div>
        <div>
          <button onClick={()=>handleSubmit(formData)} >Save</button>
          <Link to={`/`} className="removeDefaultLinkStyle">
            <button>Cancel</button>
          </Link>
        </div>
      </Header>
      <form id="product_form" className="form" onSubmit={handleSubmit}>
        <div className="form__common-properties">
          <div>
            <label>SKU</label>
            <input
              id="sku"
              type="text"
              name="sku"
              value={formData.sku}
              onChange={handleInputChange}
              placeholder="#sku"
            />
          </div>
          <div>
            <label>Name</label>
            <input
              id="name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="#name"
            />
          </div>
          <div>
            <label>Price ($)</label>
            <input
              id="price"
              type="text"
              name="price"
              value={formData.price}
              onChange={handleInputChange}
              placeholder="#price"
            />
          </div>
        </div>
        <TypeSwitcher selectedType={selectedType} changeType={changeType} />

        {selectedType && (
          <div id={specialProduct.id} className="form__special-attribute">
            {specialProduct.attributes.map((attribute) => {
              const attributeObj = formData.specialAttribute.find((obj) => obj.hasOwnProperty(attribute));
              return (
                <div key={attribute}>
                  <label>{attribute.toUpperCase()} ({specialProduct.unit})</label>
                  <input
                    type="text"
                    id={attribute}
                    name={attribute}
                    value={attributeObj ? attributeObj[attribute] : ''}
                    onChange={(e) => handleSpecialAttributeValuesChange(attribute, e.target.value)}
                    placeholder={`#${attribute}`}
                  />
                </div>
              );
            })}
            <div>{specialProduct.description}</div>
          </div>
        )}
        {errorMessage && <div className="giveRedColor" >{errorMessage}</div>}

      </form>
    </>
  );
};

export default AddPage;





