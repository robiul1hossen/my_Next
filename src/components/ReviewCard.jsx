import Image from "next/image";
import React from "react";

const ReviewCard = ({ review }) => {
  const { image, name, email, review: reviewText } = review;
  return (
    <>
      <div className="max-w-sm mx-auto bg-white shadow-lg rounded-xl p-6 flex flex-col items-center">
        {/* Review Text */}
        <p className="text-gray-700 text-center">{reviewText}</p>
        {/* Reviewer Image */}
        <Image
          width={400}
          height={400}
          src={image}
          alt={name}
          className="w-16 h-16 rounded-full object-cover mt-4"
        />

        {/* Reviewer Name */}
        <h3 className="text-xl font-semibold text-gray-800 mb-2">{name}</h3>

        {/* Reviewer Email */}
        <p className="text-sm text-gray-500 mb-4">{email}</p>
      </div>
    </>
  );
};

export default ReviewCard;
