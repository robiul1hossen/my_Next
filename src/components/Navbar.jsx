"use client";
import { signOut } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const Navbar = ({ session }) => {
  const links = (
    <>
      <Link className="mx-4 font-medium" href="/">
        Home
      </Link>
      <Link className="mx-4 font-medium" href="/about">
        About
      </Link>
      <Link className="mx-4 font-medium" href="/all-product">
        All Product
      </Link>
    </>
  );
  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor">
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
            {links}
          </ul>
        </div>
        <a className="btn btn-ghost text-xl">My Next</a>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">{links}</ul>
      </div>
      <div className="navbar-end">
        {session?.user ? (
          <div className="flex items-center ">
            <div className="relative inline-block text-left group">
              {/* Profile Image */}
              <Image
                src={session?.user?.image || "/default-user.png"}
                width={40}
                height={40}
                alt={session?.user?.name || "User"}
                className="rounded-full cursor-pointer"
              />

              {/* Dropdown Menu */}
              <ul className="absolute z-50 text-black right-0 mt-2 w-48 bg-white border rounded-md shadow-lg opacity-0 invisible group-hover:visible group-hover:opacity-100 transition-all duration-200">
                <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                  <Link className="" href="/add-product">
                    Add Product
                  </Link>
                </li>
                <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                  <Link className="" href="/manage-product">
                    Manage Product
                  </Link>
                </li>

                <li
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                  onClick={() => signOut({ callbackUrl: "/" })}>
                  Logout
                </li>
              </ul>
            </div>
            <Link href="/login">
              <button onClick={() => signOut()} className="btn">
                Logout
              </button>
            </Link>
          </div>
        ) : (
          <Link href="/login">
            <button className="btn">Login</button>
          </Link>
        )}
      </div>
    </div>
  );
};

export default Navbar;
