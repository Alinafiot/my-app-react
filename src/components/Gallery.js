import React from "react";
import GoodsCard from "./GoodsCard";

// Імпорт фото
import k1 from "./k1.jpg";
import k2 from "./k2.jpg";
import k3 from "./k3.jpg";
import k4 from "./k4.jpg";
import k5 from "./k5.jpg";
import k6 from "./k6.jpg";
import k7 from "./k7.jpg";

const products = [
  { id: 1, name: "Котик-хліб", price: 100, photo: k1 },
  { id: 2, name: "Котик-манго", price: 200, photo: k2 },
  { id: 3, name: "Котик-печиво", price: 150, photo: k3 },
  { id: 4, name: "Котик-полуниця", price: 250, photo: k4 },
  { id: 5, name: "Котик-лохина", price: 300, photo: k5 },
  { id: 6, name: "Котик-гарбуз", price: 180, photo: k6 },
  { id: 7, name: "Котик з печивом", price: 280, photo: k7 },
];

function Gallery() {
  return (
    <div>
      <h2>Галерея товарів</h2>
      <div className="gallery">
        {products.map((product) => (
          <GoodsCard
            key={product.id}
            photo={product.photo}
            name={product.name}
            price={product.price}
          />
        ))}
      </div>
    </div>
  );
}

export default Gallery;
