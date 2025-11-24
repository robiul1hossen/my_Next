"use client";
import { useUser } from "@/context/authContext";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { FaRegEdit } from "react-icons/fa";
import { FaTrash } from "react-icons/fa";
import Swal from "sweetalert2";

const Page = () => {
  const { user } = useUser();
  const [myFlowers, setMyFlowers] = useState([]);
  useEffect(() => {
    fetch(`http://localhost:5000/my-flowers?email=${user?.email}`)
      .then((res) => res.json())
      .then((data) => setMyFlowers(data));
  }, [user]);
  //   console.log(myFlowers);
  // const handleDelete = async (id) => {
  //   Swal.fire({
  //     title: "Are you sure?",
  //     text: "You won't be able to revert this!",
  //     icon: "warning",
  //     showCancelButton: true,
  //     confirmButtonColor: "#3085d6",
  //     cancelButtonColor: "#d33",
  //     confirmButtonText: "Yes, delete it!",
  //   }).then((result) => {
  //     if (result.isConfirmed) {
  //       Swal.fire({
  //         title: "Deleted!",
  //         text: "Your file has been deleted.",
  //         icon: "success",
  //       });
  //     }
  //   });

  //   const res = await fetch(`http://localhost:5000/my-flower/${id}`, {
  //     method: "DELETE",
  //   });
  //   const data = await res.json();
  //   if (res.ok) {
  //     setMyFlowers((prev) => prev.filter((item) => item._id !== id));
  //   } else {
  //     alert("Delete failed: " + data.message);
  //   }
  // };
  const handleDelete = async (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "This action cannot be undone!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        // 1️⃣ Call backend DELETE API
        const res = await fetch(`http://localhost:5000/my-flower/${id}`, {
          method: "DELETE",
        });
        const data = await res.json();

        if (res.ok) {
          setMyFlowers((prev) => prev.filter((item) => item._id !== id));
          Swal.fire({
            title: "Deleted!",
            text: "Your flower has been deleted.",
            icon: "success",
            timer: 1800,
            showConfirmButton: false,
          });
        } else {
          Swal.fire({
            title: "Error!",
            text: data.message || "Failed to delete product.",
            icon: "error",
          });
        }
      }
    });
  };

  return (
    <div>
      <div>
        <h2 className="text-2xl font-bold text-center">My Flowers</h2>
      </div>
      <div>
        <div className="overflow-x-auto">
          <table className="table">
            {/* head */}
            <thead>
              <tr>
                <th>Sl No.</th>
                <th>Name</th>
                <th>Seller Info</th>
                <th>Stock</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {/* row 1 */}
              {myFlowers.map((flower, i) => (
                <tr key={flower._id}>
                  <th>
                    <label>{i + 1}</label>
                  </th>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="avatar">
                        <div className="mask mask-squircle h-12 w-12">
                          <Image
                            width={40}
                            height={40}
                            src={flower.image}
                            alt="Avatar Tailwind CSS Component"
                          />
                        </div>
                      </div>
                      <div>
                        <div className="font-bold">{flower.name}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    {flower.sellerName}
                    <br />
                    <span className="badge badge-ghost badge-sm">
                      {flower.sellerEmail}
                    </span>
                  </td>
                  <td>{flower.stock}</td>
                  <th>
                    <Link href={`/manage-product/${flower._id}`}>
                      <button className="btn btn-ghost btn-xs">
                        <FaRegEdit size={18} />
                      </button>
                    </Link>
                    <button
                      onClick={() => handleDelete(flower._id)}
                      className="btn btn-ghost btn-xs">
                      <FaTrash size={18} />
                    </button>
                  </th>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Page;
