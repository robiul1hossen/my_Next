import Image from "next/image";
import Link from "next/link";
import React from "react";

const FlowerCard = ({ flower }) => {
  const { name, price, rating, image, _id } = flower;
  return (
    <div>
      <div className="card w-full bg-base-100 shadow-sm">
        <figure>
          {image ? (
            <Image
              src={image}
              alt={name}
              width={300}
              height={300}
              className="w-full px-2 rounded-xl hover:scale-105 duration-300 ease-in transition-all cursor-pointer"
            />
          ) : (
            <p>no image found</p>
          )}
        </figure>
        <div className="card-body">
          <h2 className="card-title">{name}</h2>

          <div className="flex items-center justify-between mt-4">
            <p> Price: ${price}</p>
            <p> Rating: {rating}</p>
          </div>
          <div className="card-actions justify-start w-full mt-4">
            <Link href={`all-product/${_id}`}>
              <button className="btn btn-primary btn-outline w-full">
                View Details
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlowerCard;
