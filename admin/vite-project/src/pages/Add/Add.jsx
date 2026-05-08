import React, { useState, useEffect } from 'react'
import './Add.css'
import { assets } from '../../assets/assets'
import axios from "axios"
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Add = () => {

    const onSubmitHandler = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('name', data.name);
        formData.append('description', data.description);
        formData.append('price', data.price);
        formData.append('category', data.category);
        if (image) {
            formData.append('image', image);
        }
        try {
            const response = await axios.post('http://localhost:8000/api/food/add', formData);
            if (response.data.success) {
                toast.success("Food item added successfully");
                setData({
                    name: "",
                    description: "",
                    price: "",
                    category: "Salads"
                });
                setImage(null);
            } else {
                toast.error(response.data.message || "Error adding food item");
            }
        } catch (error) {
            toast.error("Failed to connect to server. Make sure backend is running on port 8000");
            console.error(error);
        }
    };

    const [image, setImage] = useState(null);
    const [data, setData] = useState({
        name: "",
        description: "",
        price: "",
        category: "Salads"
    });

    const onchangeHandler = (e) => {
        const name = e.target.name;
        const value = e.target.value;
        setData({...data, [name]: value});
    }

    const handleImageChange = (e) => {
      if (e.target.files && e.target.files[0]) {
        setImage(e.target.files[0]);
      }
    };

    useEffect(() => {
        console.log(data);
    }, [data]);

  return (
    <div className='add'>
        <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} newestOnTop closeButton theme="light" />
        <form className='add-form flex-column' onSubmit={onSubmitHandler}>
            <div className="add-img-upload flex-column">
                <p>Upload Image</p>
                <label htmlFor="image">
                  <img src={image ? URL.createObjectURL(image) : assets.upload_area} alt="upload" />
                </label>
                <input onChange={handleImageChange} type="file" id="image" hidden required />
            </div>
            <div className="add-product-name flex-column">
                <p>Product Name</p>
                <input type="text" name="name" value={data.name} onChange={onchangeHandler} placeholder='Enter product name' required />
            </div>
            <div className="add-product-description flex-column">
                <p>Product Description</p>
                <textarea name="description" value={data.description} onChange={onchangeHandler} rows="6" placeholder='Write a brief description of the product...' required></textarea>
            </div>
            <div className="add-category-price">
                <div className="add-product-category flex-column">
                    <p>Product Category</p>
                    <select name="category" value={data.category} onChange={onchangeHandler} required>
                        <option value="Salads">Salads</option>
                        <option value="Rolles">Rolles</option>
                        <option value="Deserts">Deserts</option>
                        <option value="Sandwish">Sandwish</option>
                        <option value="Cake">Cake</option>
                        <option value="Pure Veg">Pure Veg</option>
                        <option value="Pasta">Pasta</option>
                        <option value="Noodles">Noodles</option>
                    </select>
                </div>
                <div className="add-product-price flex-column">
                <p>Product Price</p>
                <input name="price" value={data.price} onChange={onchangeHandler} type="number" placeholder='Enter product price' required />
                </div>
            </div>
                        <button type="submit" className="add-product-btn">ADD PRODUCT</button>
        </form>
    </div>
  )
}

export default Add