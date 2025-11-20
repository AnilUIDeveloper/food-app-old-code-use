import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setName, setPrice, setCategory, setCompany, setError, setSuccessMessage, addProduct } from '../reduxToolkit/features/product/productSlice';
// import { increment, decrement } from '../reduxToolkit/features/counter/counterSlice'; // Import the actions

const AddProduct = () => {

    const dispatch = useDispatch();
    const { name, price, category, company, error, successMessage } = useSelector(state => state.product);

    const handleAddProduct = () => {
        if (!name || !price || !category || !company) {
            dispatch(setError(true));
            return;
        }

        const userId = JSON.parse(localStorage.getItem('user'))._id;
        dispatch(addProduct({ name, price, category, company, userId }));
    };
    
    // const [name, setName] = React.useState('');
    // const [price, setPrice] = React.useState('');
    // const [category, setCategory] = React.useState('');
    // const [company, setCompanay] = React.useState('');
    // const [error,setError] = React.useState(false);
    // const [successMessage, setSuccessMessage] = React.useState('');

 

    // const addProduct = async () => {
    //     dispatch(increment());
    //     if(!name || !price || !company || !category)
    //     {
    //         setError(true);
    //         return false
    //     }

    //     const userId = JSON.parse(localStorage.getItem('user'))._id;
    //     let result = await fetch("http://localhost:5000/add-product", {
    //         method: "post",
    //         body: JSON.stringify({ name, price, category, company, userId }),
    //         headers: {
    //             "Content-type": "application/json",
    //            authorization: `bearer ${JSON.parse(localStorage.getItem('token'))}`
                
    //         }
    //     });
    //     result = await result.json();
    //     console.warn(result)
    //     if (result) {
    //         setSuccessMessage("Product added successfully!");
    //         // Optionally reset the form fields
    //         setName('');
    //         setPrice('');
    //         setCategory('');
    //         setCompanay('');
    //     }

    // }

    return (
        <div className='product'>
        <h1>Add Product</h1>
        <input type="text" placeholder='Enter product name' className='inputBox'
            value={name} onChange={(e) => dispatch(setName(e.target.value))}
        />
        {error && !name && <span className='invalid-input'>Enter valid name</span>}

        <input type="text" placeholder='Enter product price' className='inputBox'
            value={price} onChange={(e) => dispatch(setPrice(e.target.value))}
        />
        {error && !price && <span className='invalid-input'>Enter valid price</span>}

        <input type="text" placeholder='Enter product category' className='inputBox'
            value={category} onChange={(e) => dispatch(setCategory(e.target.value))}
        />
        {error && !category && <span className='invalid-input'>Enter valid category</span>} 

        <input type="text" placeholder='Enter product company' className='inputBox'
            value={company} onChange={(e) => dispatch(setCompany(e.target.value))}
        />
        {error && !company && <span className='invalid-input'>Enter valid company</span>}

        <button onClick={handleAddProduct} className='appButton'>Add Product</button>

        {successMessage && <p className='success-message'>{successMessage}</p>}
        {error && <p className='error-message'>An error occurred. Please try again.</p>}
    </div>
    )
}

export default AddProduct;