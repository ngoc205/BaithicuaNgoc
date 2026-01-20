import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

function ProductEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState({ name: "", price: "", description: "" });

  useEffect(() => {
    loadProduct();
  }, []);

  const loadProduct = async () => {
    const result = await axios.get(`http://localhost:3001/products/${id}`);
    setProduct(result.data);
  };

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    await axios.put(`http://localhost:3001/products/${id}`, product);
    alert("Cập nhật thành công!");
    navigate('/');
  };

  return (
    <div>
      <h3>Sửa sản phẩm</h3>
      <div className="mb-3">
        <label>Tên sản phẩm</label>
        <input name="name" value={product.name} className="form-control" onChange={handleChange} />
      </div>
      <div className="mb-3">
        <label>Giá</label>
        <input name="price" type="number" value={product.price} className="form-control" onChange={handleChange} />
      </div>
      <div className="mb-3">
        <label>Mô tả</label>
        <textarea name="description" value={product.description} className="form-control" onChange={handleChange}></textarea>
      </div>
      <button onClick={handleSubmit} className="btn btn-primary me-2">Sửa</button>
      <button onClick={() => navigate('/')} className="btn btn-secondary">Trở lại</button>
    </div>
  );
}
export default ProductEdit;