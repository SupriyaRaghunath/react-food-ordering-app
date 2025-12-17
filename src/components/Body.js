import React, { useState, useEffect } from "react";
import RestaurantCard from "./RestaurantCard";
import resList from "./../utils/mockData";
import Shimmer from "./Shimmer";
import { Link } from "react-router-dom";
const Body = () => {
  const [totalList, setTotalList] = useState([]);
  const [listOfRestaurants, setListOfRestaurants] = useState([]);
  const [searchText, setSearchText] = useState("");

  const fetchData = async () => {
    let data = await fetch("https://namastedev.com/api/v1/listRestaurants");

    const json = await data.json();

    setTotalList(
      json?.data?.data?.cards?.[1]?.card?.card?.gridElements?.infoWithStyle
        ?.restaurants
    );
    setListOfRestaurants(
      json?.data?.data?.cards?.[1]?.card?.card?.gridElements?.infoWithStyle
        ?.restaurants
    );
  };

  useEffect(() => {
    fetchData();
  }, []);

  return listOfRestaurants.length === 0 ? (
    <Shimmer />
  ) : (
    <div className="body">
      <div className="filter">
        <div className="search">
          <input
            type="text"
            className="search-box"
            value={searchText}
            onChange={(e) => {
              setSearchText(e.target.value);
            }}
          />
          <button
            className="search-btn"
            onClick={() => {
              let filteredRes = totalList
                .map((res) =>
                  res?.info?.name
                    ?.toLowerCase?.()
                    .includes(searchText.toLowerCase())
                    ? res
                    : null
                )
                .filter((i) => i);

              setListOfRestaurants(filteredRes);
            }}
          >
            Search
          </button>
        </div>

        <button
          className="filter-btn"
          onClick={() => {
            setListOfRestaurants(
              resList.filter((res) => res.info.avgRating > 4.5)
            );
          }}
        >
          Top Rated Restaurant
        </button>
      </div>
      <div className="res-container">
        {listOfRestaurants.map((restaurant) => {
          console.log(restaurant.info.id);
          return (
            <Link
              to={"restaurant/" + restaurant.info.id}
              key={restaurant.info.id}
            >
              <RestaurantCard resData={restaurant} />
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default Body;
