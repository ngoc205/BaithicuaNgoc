import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function ProductAdd() {
  const navigate = useNavigate();
  const [product, setProduct] = useState({ name: "", price: "", description: "" });

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    await axios.post('http://localhost:3001/products', product);
    alert("Thêm sản phẩm thành công!");
    navigate('/');
  };

  return (
    <div>
      <h3>Thêm sản phẩm</h3>
      <div className="mb-3">
        <label>Tên sản phẩm</label>
        <input name="name" className="form-control" onChange={handleChange} />
      </div>
      <div className="mb-3">
        <label>Giá</label>
        <input name="price" type="number" className="form-control" onChange={handleChange} />
      </div>
      <div className="mb-3">
        <label>Mô tả</label>
        <textarea name="description" className="form-control" onChange={handleChange}></textarea>
      </div>
      <button onClick={handleSubmit} className="btn btn-primary me-2">Thêm</button>
      <button onClick={() => navigate('/')} className="btn btn-secondary">Trở lại</button>
    </div>
  );
}
export default ProductAdd;