import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { MENU } from "../utils/constants";
import Shimmer from "./Shimmer";

const RestaurantMenu = () => {
  const [resInfo, setResInfo] = useState();
  const { resId } = useParams();

  const fetchMenu = async () => {
    // console.log(params);
    const x = await fetch(MENU + resId);

    let json = await x.json();
    setResInfo(json);
  };

  useEffect(() => {
    fetchMenu();
  }, []);

  if (resInfo) {
    var { name, cuisines, costForTwo } =
      resInfo?.data?.cards?.[2]?.card?.card?.info;
    var { itemCards } =
      resInfo.data.cards[4].groupedCard.cardGroupMap.REGULAR.cards[1].card.card;
  }

  return !resInfo ? (
    <Shimmer />
  ) : (
    <div className="menu">
      <h1>{name}</h1>
      <p>
        {cuisines.join(", ")} - {costForTwo}
      </p>

      <h2>Menu</h2>
      <ul>
        {itemCards.map((item, index) => {
          return (
            <li key={item.card.info.id}>
              {item.card.info.name} - Rs {item.card.info.price / 100}
            </li>
          );
        })}
      </ul>
    </div>
  );
};
export default RestaurantMenu;
