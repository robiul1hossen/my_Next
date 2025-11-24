"use client";
import Image from "next/image";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";

const Page = () => {
  const { productId } = useParams();
  const [flower, setFlower] = useState({});
  useEffect(() => {
    const loadData = async () => {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/flowers/${productId}`
      );
      const data = await res.json();
      setFlower(data);
    };
    loadData();
  }, [productId]);
  return (
    <div>
      <div className="max-w-4xl mx-auto p-6">
        {/* Product Image */}
        <div className="w-full flex justify-center mb-6">
          <Image
            width={300}
            height={600}
            src={flower.image}
            referrerPolicy="no-referrer"
            alt={flower.name}
            className="rounded-lg shadow-lg max-h-80 w-full h-full object-cover"
          />
        </div>

        {/* Product Info */}
        <h1 className="text-3xl font-bold mb-2">{flower.name}</h1>
        <p className="text-gray-500 mb-2">{flower.category}</p>
        <p className="text-xl font-semibold mb-4">Price: ৳{flower.price}</p>
        <p className="mb-4">{flower.description}</p>

        {/* Rating and Stock */}
        <p className="mb-2">Rating: ⭐ {flower.rating}</p>
        <p className="mb-6">Stock: {flower.stock} available</p>

        {/* Seller Info */}
        <div className="flex items-center space-x-4 border-t pt-4">
          <Image
            width={200}
            height={200}
            src={flower.sellerImage}
            alt={flower.sellerName}
            className="w-12 h-12 rounded-full"
          />
          <div>
            <p className="font-semibold">{flower.sellerName}</p>
            <p className="text-gray-500">{flower.sellerEmail}</p>
          </div>
        </div>

        {/* Buy Button */}
        <button
          className="mt-6 cursor-pointer bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition"
          disabled={flower.stock === 0}>
          {flower.stock > 0 ? "Buy Now" : "Out of Stock"}
        </button>
      </div>
    </div>
  );
};

export default Page;
