"use client";

import { useEffect, useState } from "react";

export default function JellyDetail({ slug }) {
  const [data, setData] = useState();
  useEffect(() => {
    const getDetail = async () => {
      const detailRes = await fetch(
        `https://jellybellywikiapi.onrender.com/api/Beans/${slug}`
      );
      const detailData = await detailRes.json();
      setData(detailData);
    };
    getDetail();
  }, [slug]);

  return (
    <div>
      <div>
        <label>Flavor</label>
        <div>{data && data.flavorName}</div>
      </div>
      <div>
        <label>Description</label>
        <div>{data && data.description}</div>
      </div>
      <div>
        <label>Ingredients</label>
        <ul>
          {data && data.ingredients.map((ingredient) => (
            <li key={ingredient}>{ingredient}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
