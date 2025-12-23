export default function CardView({ data, renderItem }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
      {data.map(item => renderItem(item))}
    </div>
  );
}