"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

export default function JellyList({ items }) {
  const router = useRouter();

  const viewDetail = (beanId) => {
    router.push(`/jelly/${beanId}`);
  };
  return (
    <table>
      <thead>
        <tr>
          <th>Image</th>
          <th>Flavor</th>
          <th>Description</th>
        </tr>
      </thead>
      <tbody>
        {items.map((jelly) => (
          <tr key={jelly.beanId} onClick={() => viewDetail(jelly.beanId)}>
            <td>
              <Image
                src={jelly.imageUrl}
                alt="jellyImage"
                width={50}
                height={50}
              />
            </td>
            <td>{jelly.flavorName}</td>
            <td>{jelly.description}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
