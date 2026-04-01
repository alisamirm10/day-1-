import phone from "./assets/iphone.jpg";

const products = [
  {
    title: "iPhone 13",
    price: 900,
    image: phone,
  },
  {
    title: "Samsung Galaxy S22",
    price: 850,
    image: phone,
  },
  {
    title: "MacBook Air",
    price: 1200,
    image: phone,
  },
  {
    title: "Dell Laptop",
    price: 700,
    image: phone,
  },
  {
    title: "AirPods Pro",
    price: 250,
    image: phone,
  },
  {
    title: "Smart Watch",
    price: 200,
    image: phone,
  },
];

export default function App() {
  return (
    <div className="container">
      {products.map((p, index) => (
        <Card key={index} title={p.title} price={p.price} image={p.image} />
      ))}
    </div>
  );
}

function Card({ title, price, image }) {
  function handleBuy() {
    alert(`You added ${title} ,it costs ${price}`);
  }
  return (
    <div className="card">
      <img src={image} alt={title} />
      <p>{title}</p>
      <p>{price}</p>
      <button className="btn" onClick={handleBuy}>
        Buy Now
      </button>
    </div>
  );
}
