import { getProduct } from "./api/productsApi";
import "./index.css";
import { useEffect, useState } from "react";

function App() {
  const [product, setProduct] = useState();

  useEffect(() => {
    const getprod = async () => {
      try {
        const response = await getProduct("voyager-hoodie");

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        console.log(data);
        setProduct(data);
      } catch (error) {
        console.log("Fetch error:", error);
      }
    };
    getprod();
  }, []);

  if (!product) return <>Loading...</>;

  return (
    <div className="bg-gray-200 p-4 min-h-screen">
      <div className="bg-gray-50 flex flex-col h-full rounded-lg p-4  ">
        <div className="flex flex-col gap-4">
          <img
            className="rounded-md max-w-full"
            src={product.images[0].image_url}
          />
          <div className="flex gap-2 overflow-hidden">
            {[...product.images.slice(1, product.images.length)].map(
              (img, index) => {
                return (
                  <img
                    key={index}
                    src={img.image_url}
                    className="h-32 w-20 max-w-full object-cover rounded-md"
                  />
                );
              }
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
