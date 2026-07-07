export default function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex" aria-label={`Rating: ${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <i
          key={i}
          aria-hidden="true"
          className={`fas fa-star text-sm mr-1 ${i <= rating ? "text-gold-400" : "text-gray-200"}`}
        />
      ))}
    </div>
  );
}