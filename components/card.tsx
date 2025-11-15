// components/Card.tsx
import React from "react";
import Pill from "./pill";
import { CardProps } from "@/interfaces";

const Card: React.FC<CardProps> = ({ title, location, price, pills }) => {
  return (
    <div className="h-[250px] w-[300px] p-4 border rounded-lg shadow-sm hover:shadow-md cursor-pointer">
      <div className="p-2 flex gap-2 mt-2">
        {pills.map((pillTitle, idx) => (
          <Pill key={idx} title={pillTitle} />
        ))}
      </div>
      <div className="mt-4">
        <h3 className="font-semibold text-lg">{title}</h3>
        <p className="font-medium text-sm text-gray-500">{location}</p>
      </div>
      <div className="mt-4 text-lg font-semibold">
        {price}
        <span className="text-sm text-gray-400">/n</span>
      </div>
    </div>
  );
};

export default Card;
