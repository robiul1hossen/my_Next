import Banner from "@/components/Banner";
import LatestProduct from "@/components/LatestProduct";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <Banner />
      <LatestProduct />
    </div>
  );
}
