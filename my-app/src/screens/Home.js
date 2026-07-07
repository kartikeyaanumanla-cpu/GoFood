import React, { useEffect, useState } from "react";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import Card from "../components/Card";

export default function Home() {
  const [search, setSearch] = useState("");
  const [foodCat, setFoodCat] = useState([]);
  const [foodItem, setFoodItem] = useState([]);

  const loadData = async () => {
    let response = await fetch("http://localhost:5000/api/foodData", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
    });

    // ⬇️ Debug HTML response (your issue)
    if (!response.ok) {
      let text = await response.text();
      console.log("Server returned HTML instead of JSON:", text);
      throw new Error("Server did not return JSON");
    }

    // ⬇️ Only run JSON parsing if it's valid JSON
    let data = await response.json();

    setFoodItem(data[0]);
    setFoodCat(data[1]);
  }; // ✅ Correctly closed loadData()

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div>
      <NavBar />

      <div>
        <div
          id="carouselExampleFade"
          className="carousel slide carousel-fade"
          data-bs-ride="carousel"
          style={{ objectFit: "contain !important" }}
        >
          <div className="carousel-inner" id="carousel">
            {/* Search Bar */}
            <div
              className="carousel-caption d-flex justify-content-center align-items-center"
              style={{ zIndex: "10" }}
            >
              <div className="d-flex justify-content-center bg-dark bg-opacity-50 p-3 rounded">
                <input
                  className="form-control me-2"
                  type="search"
                  placeholder="Search for food..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                <button className="btn btn-outline-success text-white bg-success">
                  Search
                </button>
              </div>
            </div>

            {/* Carousel Images */}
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

          {/* Carousel Controls */}
          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#carouselExampleFade"
            data-bs-slide="prev"
          >
            <span className="carousel-control-prev-icon"></span>
          </button>

          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#carouselExampleFade"
            data-bs-slide="next"
          >
            <span className="carousel-control-next-icon"></span>
          </button>
        </div>
      </div>

      {/* Food Items Section */}
      <div className="container">
        {foodCat.length > 0 ? (
          foodCat.map((data) => {
            return (
              <div key={data._id} className="mb-5">
                <div className="fs-3 m-3 text-center">{data.CategoryName}</div>
                <hr />

                <div className="row gx-4 gy-4 px-3">
                  {foodItem.length > 0 ? (
                    foodItem
                      .filter(
                        (item) =>
                          item.CategoryName === data.CategoryName &&
                          item.name
                            .toLowerCase()
                            .includes(search.toLowerCase())
                      )
                      .map((filterItems) => (
                        <div
                          key={filterItems._id}
                          className="col-12 col-md-6 col-lg-3 d-flex justify-content-center"
                        >
                          <Card
                            foodItem={filterItems}
                            options={filterItems.options[0]}
                          />
                        </div>
                      ))
                  ) : (
                    <div>No such Data found</div>
                  )}
                </div>
              </div>
            );
          })
        ) : (
          <div></div>
        )}
      </div>

      <Footer />
    </div>
  );
}
