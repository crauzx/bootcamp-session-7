import JellyList from "./jelly-list";

export default async function JellyPage() {
  const jellyRes = await fetch(
    "https://jellybellywikiapi.onrender.com/api/Beans"
  );
  const jellyData = await jellyRes.json();

  return (
    <div>
      <h1>Jelly page</h1>
      <JellyList items={jellyData.items} />
    </div>
  );
}
