import React, { useState, useEffect } from "react";
import "./allsubject.css";

const AllSubjects = ({ subjects = [] }) => {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true); 
  const subjectsPerPage = 3;

  useEffect(() => {

    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const filteredSubjects = subjects.filter((subject) =>
    subject.toLowerCase().includes(search.toLowerCase())
  );

  const indexOfLast = currentPage * subjectsPerPage;
  const indexOfFirst = indexOfLast - subjectsPerPage;
  const currentSubjects = filteredSubjects.slice(indexOfFirst, indexOfLast);

  const totalPages = Math.ceil(filteredSubjects.length / subjectsPerPage);

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  if (loading) {
    return (
      <div className="loading-spinner">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="subjects-container">
      <h2 className="subjects-title">All Subjects</h2>
      <p>&</p>
      <h3>All languages are available:</h3>

      <input
        type="text"
        placeholder="Search a subject..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setCurrentPage(1);
        }}
        className="search-bar"
      />

      {filteredSubjects.length === 0 ? (
        <p className="no-subject">
          This subject is not available yet. It will be added soon.
        </p>
      ) : (
        <>
          <ul className="subjects-list">
            {currentSubjects.map((sub, index) => (
              <li
                key={index}
                className="subject-item"
                onClick={() => alert(`Navigate to ${sub} page`)}
              >
                {sub}
              </li>
            ))}
          </ul>

          <div className="pagination">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="page-btn"
            >
              Prev
            </button>

            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => handlePageChange(i + 1)}
                className={`page-btn ${
                  currentPage === i + 1 ? "active" : ""
                }`}
              >
                {i + 1}
              </button>
            ))}

            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="page-btn"
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default AllSubjects;
