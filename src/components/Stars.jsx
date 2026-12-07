export function Stars({ count }) {
  return (
    <span className="stars" aria-label={`${count} étoiles sur 5`}>
      {'★'.repeat(count)}
      {'☆'.repeat(5 - count)}
    </span>
  );
}
