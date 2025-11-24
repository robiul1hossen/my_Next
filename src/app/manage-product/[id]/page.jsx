"use client";
import { useUser } from "@/context/authContext";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

const Page = () => {
  const { user } = useUser();
  const { id } = useParams();
  const [flower, setFlower] = useState({});
  useEffect(() => {
    const loadData = async () => {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/flowers/${id}`
      );
      const data = await res.json();
      setFlower(data);
    };
    loadData();
  }, [id]);
  // console.log(flower);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const handleManageProduct = (data) => {
    // console.log(data);
    fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/my-flower/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
      .then((res) => res.json())
      .then(() => {
        toast("Flower Updated Successful");
      });
  };
  return (
    <div>
      <form onSubmit={handleSubmit(handleManageProduct)}>
        <fieldset className="fieldset grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 px-3">
          <div className="flex flex-col">
            <label className="label">Name</label>
            <input
              type="text"
              className="input outline-none w-full"
              defaultValue={flower?.name}
              placeholder="Your Name"
              {...register("name", { required: true })}
            />
            {errors.name && (
              <span className="text-red-500 text-xs">Name is required</span>
            )}
          </div>

          <div className="flex flex-col">
            <label className="label">Image URL</label>
            <input
              type="text"
              defaultValue={flower?.photo}
              className="input outline-none w-full"
              placeholder="Image URL"
              {...register("photo", { required: true })}
            />
            {errors.photo && (
              <span className="text-red-500 text-xs">Image is required</span>
            )}
          </div>
          <div className="flex flex-col">
            <label className="label">Category</label>
            <input
              type="text"
              defaultValue={flower?.category}
              className="input outline-none w-full"
              placeholder="Flower Category"
              {...register("category", { required: true })}
            />
            {errors.photo && (
              <span className="text-red-500 text-xs">Category is required</span>
            )}
          </div>
          <div className="flex flex-col">
            <label className="label">Price</label>
            <input
              type="number"
              defaultValue={flower?.price}
              className="input outline-none w-full"
              placeholder="$500"
              {...register("price", { required: true })}
            />
            {errors.price && (
              <span className="text-red-500 text-xs">Price is required</span>
            )}
          </div>
          <div className="flex flex-col">
            <label className="label">Seller Name</label>
            <input
              type="text"
              defaultValue={user?.name}
              readOnly
              className="input outline-none w-full"
              placeholder="Seller Name"
              {...register("sellerName", { required: true })}
            />
            {errors.sellerName && (
              <span className="text-red-500 text-xs">
                Seller Name is required
              </span>
            )}
          </div>
          <div className="flex flex-col">
            <label className="label">Seller Email</label>
            <input
              type="email"
              defaultValue={user?.email}
              readOnly
              className="input outline-none w-full"
              placeholder="Seller Email"
              {...register("sellerEmail", { required: true })}
            />
            {errors.sellerEmail && (
              <span className="text-red-500 text-xs">
                Seller Email is required
              </span>
            )}
          </div>
          <div className="flex flex-col">
            <label className="label">Rating</label>
            <input
              type="number"
              defaultValue={flower?.rating}
              className="input outline-none w-full"
              placeholder="Rating"
              {...register("rating", { required: true })}
            />
            {errors.rating && (
              <span className="text-red-500 text-xs">Rating is required</span>
            )}
          </div>
          <div className="flex flex-col">
            <label className="label">Stock</label>
            <input
              type="number"
              defaultValue={flower?.stock}
              className="input outline-none w-full"
              placeholder="Stock"
              {...register("stock", { required: true })}
            />
            {errors.stock && (
              <span className="text-red-500 text-xs">Stock is required</span>
            )}
          </div>
          <div className="flex flex-col">
            <label className="label">Description</label>
            <input
              type="text"
              defaultValue={flower?.description}
              className="input outline-none w-full"
              placeholder="Description text..."
              {...register("description", { required: true })}
            />
            {errors.description && (
              <span className="text-red-500 text-xs">
                Description is required
              </span>
            )}
          </div>
        </fieldset>
        <div className="w-full mx-auto text-center mb-12">
          <button type="submit" className="btn btn-neutral w-1/2 mt-4">
            Update
          </button>
        </div>
      </form>
    </div>
  );
};

export default Page;
