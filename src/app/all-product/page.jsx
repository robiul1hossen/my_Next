"use client";
import FlowerCard from "@/components/FlowerCard";
import React, { useEffect, useState } from "react";

const Page = () => {
  const [flowers, setFlowers] = useState([]);
  const [text, setText] = useState("");
  const [filteredFlowers, setFilteredFlowers] = useState([]);
  useEffect(() => {
    const loadData = async () => {
      const res = await fetch("http://localhost:5000/all-flowers");
      const allFlowers = await res.json();
      setFlowers(allFlowers);
      setFilteredFlowers(allFlowers);
    };
    loadData();
  }, []);

  useEffect(() => {
    // console.log(text);
    const searchedFlowers = flowers.filter((flower) =>
      flower.name.toLowerCase().includes(text.toLowerCase())
    );
    setFilteredFlowers(searchedFlowers);
  }, [flowers, text, setFilteredFlowers]);
  // console.log(flowers);
  return (
    <div>
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold">All Flowers</h2>
        <p className="text-[#606060] md:w-1/2 mx-auto ">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quae ipsa
          architecto excepturi saepe quia dolore voluptates quis neque
          consequuntur perferendis.
        </p>
      </div>
      <div>
        <div>
          <form className="flex items-center">
            <label className="input mb-4">
              <svg
                className="h-[1em] opacity-50"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24">
                <g
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  strokeWidth="2.5"
                  fill="none"
                  stroke="currentColor">
                  <circle cx="11" cy="11" r="8"></circle>
                  <path d="m21 21-4.3-4.3"></path>
                </g>
              </svg>
              <input
                onChange={(e) => setText(e.target.value)}
                type="search"
                className="grow outline-none"
                placeholder="Search"
              />
              <kbd className="kbd kbd-sm">⌘</kbd>
              <kbd className="kbd kbd-sm">K</kbd>
            </label>
          </form>
        </div>
        <div> </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredFlowers.map((flower) => (
          <FlowerCard key={flower._id} flower={flower} />
        ))}
      </div>
    </div>
  );
};

export default Page;
