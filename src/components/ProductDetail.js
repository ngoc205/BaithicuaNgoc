import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:3001/products/${id}`)
      .then(res => setProduct(res.data));
  }, [id]);

  if (!product) return <div>Loading...</div>;

  return (
    <div className="card p-4">
      <h3>Chi tiết sản phẩm</h3>
      <h4>Tên sản phẩm: {product.name}</h4>
      <p>Mô tả: {product.description}</p>
      <p>Giá: {Number(product.price).toLocaleString()} VND</p>
      <button onClick={() => navigate('/')} className="btn btn-primary">Trở lại</button>
    </div>
  );
}
export default ProductDetail;