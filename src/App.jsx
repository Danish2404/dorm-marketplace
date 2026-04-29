import { useEffect, useState } from "react";

const starterItems = [
  {
    id: crypto.randomUUID(),
    name: "Engineering Mathematics Book",
    seller: "Alex",
    price: 250,
    status: "available",
    locked: false,
    buyer: null,
    claimedAt: null
  },
  {
    id: crypto.randomUUID(),
    name: "Study Chair",
    seller: "Jordan",
    price: 600,
    status: "available",
    locked: false,
    buyer: null,
    claimedAt: null
  },
  {
    id: crypto.randomUUID(),
    name: "Calculator",
    seller: "Casey",
    price: 150,
    status: "available",
    locked: false,
    buyer: null,
    claimedAt: null
  }
];

export default function App() {
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem("market-items");
    return saved ? JSON.parse(saved) : starterItems;
  });

  const [name, setName] = useState("");
  const [seller, setSeller] = useState("");
  const [price, setPrice] = useState("");

  useEffect(() => {
    localStorage.setItem("market-items", JSON.stringify(items));
  }, [items]);

  useEffect(() => {
    const timer = setInterval(() => {
      setItems((prev) =>
        prev.map((item) => {
          if (
            item.status === "claimed" &&
            Date.now() - item.claimedAt > 15000
          ) {
            return {
              ...item,
              status: "available",
              locked: false,
              buyer: null,
              claimedAt: null
            };
          }
          return item;
        })
      );
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const addItem = () => {
    if (!name || !seller || !price) return;

    const newItem = {
      id: crypto.randomUUID(),
      name,
      seller,
      price: Number(price),
      status: "available",
      locked: false,
      buyer: null,
      claimedAt: null
    };

    setItems([...items, newItem]);
    setName("");
    setSeller("");
    setPrice("");
  };

  const claimItem = (id, buyerName) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;

        if (item.locked || item.status !== "available") {
          alert("Item already claimed.");
          return item;
        }

        return {
          ...item,
          status: "claimed",
          locked: true,
          buyer: buyerName,
          claimedAt: Date.now()
        };
      })
    );
  };

  const confirmPickup = (id) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status: "sold",
              locked: false
            }
          : item
      )
    );
  };

  const removeListing = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const resetDemo = () => {
    localStorage.clear();
    window.location.reload();
  };

  return (
    <div className="container">
      <h1>🏪 Dorm Marketplace</h1>
      <p>Campus buy & sell prototype</p>

      <div className="card">
        <h2>Add Listing</h2>

        <input
          placeholder="Item name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="Seller"
          value={seller}
          onChange={(e) => setSeller(e.target.value)}
        />

        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <button onClick={addItem}>Add Listing</button>
      </div>

      <div className="card">
        <h2>Marketplace</h2>

        {items.map((item) => (
          <div className="item" key={item.id}>
            <b>{item.name}</b>
            <p>Seller: {item.seller}</p>
            <p>Price: ₹{item.price}</p>
            <p>Status: {item.status}</p>

            {item.buyer && <p>Buyer: {item.buyer}</p>}

            <small>ID: {item.id.slice(0, 8)}</small>

            <div className="actions">
              {item.status === "available" && (
                <button
                  onClick={() => claimItem(item.id, "Sam")}
                >
                  Claim Item
                </button>
              )}

              {item.status === "claimed" && (
                <button
                  onClick={() => confirmPickup(item.id)}
                >
                  Confirm Pickup
                </button>
              )}

              <button
                className="danger"
                onClick={() => removeListing(item.id)}
              >
                Mark Sold / Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <button className="reset" onClick={resetDemo}>
        Reset Demo
      </button>
    </div>
  );
}