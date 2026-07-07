import React from "react";

export default function Carousel() {
  return (
    <div>
      <div
        id="carouselExampleFade"
        className="carousel slide carousel-fade"
        data-bs-ride="carousel"
        style={{objectFit:"contain !important"}}
      >
        <div className="carousel-inner" id="carousel">
          {/* ✅ Search Bar Overlay */}
          <div
            className="carousel-caption d-flex justify-content-center align-items-center"
            style={{ zIndex: "10" }}
          >
            <form className="d-flex bg-dark bg-opacity-50 p-3 rounded">
              <input
                className="form-control me-2"
                type="search"
                placeholder="Search for food..."
                aria-label="Search"
              />
              <button
                className="btn btn-outline-success text-white bg-success"
                type="submit"
              >
                Search
              </button>
            </form>
          </div>

          {/* ✅ Carousel Images */}
          <div className="carousel-item active">
            <img
              src="https://images.pexels.com/photos/1639567/pexels-photo-1639567.jpeg?auto=compress&cs=tinysrgb&w=900"
              className="d-block w-100"
              style={{ height: "500px", objectFit: "cover" }}
              alt="Burger"
            />
          </div>

          <div className="carousel-item">
            <img
              src="https://images.pexels.com/photos/3026805/pexels-photo-3026805.jpeg?auto=compress&cs=tinysrgb&w=900"
              className="d-block w-100"
              style={{ height: "500px", objectFit: "cover" }}
              alt="Pastry"
            />
          </div>

          <div className="carousel-item">
            <img
              src="https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg?auto=compress&cs=tinysrgb&w=900"
              className="d-block w-100"
              style={{ height: "500px", objectFit: "cover" }}
              alt="Pizza"
            />
          </div>
        </div>

        {/* ✅ Carousel Controls */}
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExampleFade"
          data-bs-slide="prev"
        >
          <span
            className="carousel-control-prev-icon"
            aria-hidden="true"
          ></span>
          <span className="visually-hidden">Previous</span>
        </button>

        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carouselExampleFade"
          data-bs-slide="next"
        >
          <span
            className="carousel-control-next-icon"
            aria-hidden="true"
          ></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>
    </div>
  );
}
