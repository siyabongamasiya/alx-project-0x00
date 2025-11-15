// pages/landing.tsx
import React from "react";
import Card from "@/components/card";
import Button from "@/components/button";

const Landing: React.FC = () => {
  const cards = [
    {
      title: "Villa Arrecife Beach House",
      location: "Sideman, Bali, Indonesia",
      price: "$2,450",
      pills: ["Top Villa", "Self CheckIn", "Free Reschedule"],
    },
    {
      title: "Oceanfront Luxury Condo",
      location: "Miami Beach, USA",
      price: "$3,200",
      pills: ["Luxury", "Ocean View", "Free Breakfast"],
    },
  ];

  return (
    <div className="p-8">
      <h1 className="text-2xl font-semibold mb-6">Landing Page</h1>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {cards.map((card, idx) => (
          <Card
            key={idx}
            title={card.title}
            location={card.location}
            price={card.price}
            pills={card.pills}
          />
        ))}
      </div>

      {/* Buttons */}
      <div className="flex gap-4">
        <Button title="Small Button" size="small" shape="rounded-sm" />
        <Button title="Medium Button" size="medium" shape="rounded-md" />
        <Button title="Large Button" size="large" shape="rounded-full" />
      </div>
    </div>
  );
};

export default Landing;
