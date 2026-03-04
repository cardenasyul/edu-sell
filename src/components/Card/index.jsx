export default function Card({ title, imageUrl }) {
  return (
    <div >
      <img src={imageUrl} alt={title} />
      <h2 >{title}</h2>
    </div>
  );
}