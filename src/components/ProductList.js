import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function ProductList() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    const result = await axios.get('http://localhost:3001/products');
    setProducts(result.data);
  };

  const handleDelete = async (id) => {
    // Popup xác nhận xóa (Màn hình 5) [cite: 25, 28]
    const confirm = window.confirm("Bạn chắc chắn muốn xoá sản phẩm này?");
    if (confirm) {
      await axios.delete(`http://localhost:3001/products/${id}`);
      loadProducts(); // Tải lại danh sách sau khi xóa
    }
  };

  return (
    <div>
      <h3>Danh sách sản phẩm</h3>
      <Link to="/products/add" className="btn btn-success mb-3">Thêm mới</Link>
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>#</th>
            <th>Tên sản phẩm</th>
            <th>Mô tả</th>
            <th>Giá</th>
            <th>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product, index) => (
            <tr key={product.id}>
              <td>{index + 1}</td>
              <td>
                {/* Link xem chi tiết [cite: 11] */}
                <Link to={`/products/${product.id}`}>{product.name}</Link>
              </td>
              <td>{product.description}</td>
              <td>{Number(product.price).toLocaleString()} VND</td>
              <td>
                <button onClick={() => handleDelete(product.id)} className="btn btn-danger me-2">Xoá</button>
                <Link to={`/products/edit/${product.id}`} className="btn btn-primary">Sửa</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default ProductList;