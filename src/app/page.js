import Banner from "@/components/Banner";
import CustomerReview from "@/components/CustomerReview";
import LatestProduct from "@/components/LatestProduct";
import TopRatedProduct from "@/components/TopRatedProduct";

export default async function Home() {
  return (
    <div>
      <Banner />
      <TopRatedProduct />
      <LatestProduct />
      <CustomerReview />
    </div>
  );
}
