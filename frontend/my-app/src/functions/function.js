export const emptynessChecker = (formData) => {
    for (const value of Object.values(formData)) {
      const trimmedValue = typeof value === 'string' ? value.trim() : value;
      if(trimmedValue.length === 0){
        return true
      }
      if (trimmedValue === "" || (Array.isArray(trimmedValue) && trimmedValue.some(obj => Object.values(obj).some(v => v.trim() === "")))) {
        return true;
      }
    }
    return false;
}

export const validityChecker = (formData) => {
    const numericPattern = /^(?!0\d)(\d+(\.\d+)?)$/;
  
    for (const [key, value] of Object.entries(formData)) {
      if (key === "price") {
        const isNumeric = numericPattern.test(value) && parseFloat(value) > 0;
        if (!isNumeric) {
          return false;
        }
      }
      
      if (key === "specialAttribute" && Array.isArray(value)) {

        for (const attribute of value) {
          const attributeValues = Object.values(attribute);
          for (const attrValue of attributeValues) {
            if (typeof attrValue === "string") {
              const isNumeric = numericPattern.test(attrValue) && parseFloat(attrValue) > 0;
              if (!isNumeric) {
                return false;
              }
            }
          }
        }
      }
    }
  
    return true;
  };
  

  export const deleteData = async (data, setChange) => {
    try {
      const response = await fetch("http://localhost/scandiweb-full-stack-junior-site/backend/products", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
      });
  
      if (response.ok) {
        // Handle successful deletion
        setChange((prevData)=>!prevData)
      } else {
        // Handle error response
        console.error(response);
      }
    } catch (error) {
      // Handle network error
      console.error("Network error", error);
    }
  };

  export  const postData = async (formDataToPost, setErrorMessage, handleRedirect) => {
  
    try {
      const response = await fetch("http://localhost/scandiweb-full-stack-junior-site/backend/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formDataToPost)
        
      });

      if (response.ok) {
        setErrorMessage("")
        handleRedirect()
      } else {
        // Handle error response
        const errorData = await response.json(); 
        setErrorMessage(errorData.message)
      }
    } catch (error) {
      // Handle network error
      console.error("Network error", error);
    }
  }