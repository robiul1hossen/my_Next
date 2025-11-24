// export default CustomerReview;
"use client"; // ✅ Important: Swiper uses window, must be client component

import { useEffect, useState } from "react";
import Image from "next/image";

// ✅ Swiper imports
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectCoverflow, Pagination } from "swiper/modules";

// ✅ Swiper styles
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";

import ReviewCard from "./ReviewCard";

const CustomerReview = () => {
  const [reviews, setReviews] = useState([]);

  // ✅ Fetch reviews from public folder
  useEffect(() => {
    fetch("/reviews.json")
      .then((res) => res.json())
      .then((data) => setReviews(data))
      .catch((err) => console.error("Failed to load reviews:", err));
  }, []);

  console.log(reviews);

  return (
    <div className="py-10 bg-white my-20">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold">Customer Reviews</h2>
        <p className="text-[#606060] md:w-1/2 mx-auto ">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quae ipsa
          architecto excepturi saepe quia dolore voluptates quis neque
          consequuntur perferendis.
        </p>
      </div>

      {/* ✅ Swiper component with Coverflow effect */}
      <Swiper
        effect={"coverflow"}
        grabCursor={true}
        centeredSlides={true}
        slidesPerView={4}
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
        }}
        coverflowEffect={{
          rotate: 0,
          stretch: "50%",
          depth: 100,
          modifier: 1,
          slideShadows: true,
          scale: 0.9,
        }}
        pagination={{ clickable: true }} // ✅ Pagination bullets clickable
        modules={[EffectCoverflow, Pagination, Autoplay]}
        className="mySwiper">
        {/* ✅ Map each review to a separate SwiperSlide */}
        {reviews.map((review, index) => (
          <SwiperSlide
            key={index}
            className="flex justify-center" // Center each slide content
          >
            <ReviewCard review={review} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default CustomerReview;
