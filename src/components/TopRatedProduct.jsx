"use client";
import React, { useEffect, useState } from "react";
import FlowerCard from "./FlowerCard";

const TopRatedProduct = () => {
  const [flowers, setFlowers] = useState([]);
  useEffect(() => {
    const loadData = async () => {
      const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/flowers`);
      const user = await res.json();
      setFlowers(user);
    };
    loadData();
  }, []);
  // console.log(flowers);
  return (
    <div className="my-20">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold">Top Rated Flowers</h2>
        <p className="text-[#606060] md:w-1/2 mx-auto ">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quae ipsa
          architecto excepturi saepe quia dolore voluptates quis neque
          consequuntur perferendis.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {flowers.map((flower) => (
          <FlowerCard key={flower._id} flower={flower} />
        ))}
      </div>
    </div>
  );
};

export default TopRatedProduct;
