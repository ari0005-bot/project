import { NavLink, useOutletContext } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import "./Kategori.css";
import Card from "../../Card/Card";

const Kategori = () => {
  const [categories, setCategories] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const { search } = useOutletContext();

  useEffect(() => {
    getProductCategories();
  }, [search]);

  const getProductCategories = async () => {
    try {
      const result = await axios.get(
        "https://apiniaga.psjpetik.my.id/api/v1/jenis-produk",
      );
      setCategories(result.data.data);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  const filterData = categories.filter((category) => {
    return category.nama?.toLowerCase().includes(search.toLowerCase());
  });

  const ITEMS_PER_PAGE = 10;
  const totalPages = Math.ceil(filterData.length / ITEMS_PER_PAGE);
  const paginatedData = filterData.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  const handleDelete = async (uuid) => {
    const msg = window.confirm("Yakin ingin menghapus kategori ini?");
    if(!msg) return;
    try {
      await axios.delete(`https://apiniaga.psjpetik.my.id/api/v1/jenis-produk/${uuid}`);
      setCategories(categories.filter(cat => cat.uuid !== uuid));
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div className="kategori-container">
      <div className="kategori-header">
        <h3>Daftar Kategori</h3>
        <NavLink to="/dashboard/kategori/add" className="btn-add">
          Tambah Kategori
        </NavLink>
      </div>

      <Card>
        <h3>Ini Judul Card</h3>
        <p>Ini konten card</p>
      </Card>

      <div className="table-wrapper">
        <table className="kategori-table">
          <thead>
            <tr>
              <th>No</th>
              <th>Nama</th>
              <th>Gambar</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((category, index) => (
              <tr key={index}>
                <td>{(currentPage - 1) * ITEMS_PER_PAGE + index + 1}</td>
                <td>{category.nama}</td>
                <td>
                  <img
                    src={category.url}
                    alt={category.nama}
                    className="category-image"
                  />
                </td>
                <td>
                  <button className="btn-edit">Edit</button>
                  <button onClick={() => handleDelete(category.uuid)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}
      {totalPages > 1 && (
        <div className="pagination">
          <button
            className="btn-page"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => p - 1)}
          >
            &laquo; prev
          </button>
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              className="btn-page"
              disabled={currentPage === i + 1}
              key={i}
              onClick={() => setCurrentPage(i + 1)}
            >
              {i + 1}
            </button>
          ))}
          <button
            className="btn-page"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((p) => p + 1)}
          >
            next &raquo;
          </button>
        </div>
      )}
    </div>
  );
};

export default Kategori;
