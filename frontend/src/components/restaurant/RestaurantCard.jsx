
import { Clock, Star, MapPin } from "lucide-react";
import { useNavigate } from "react-router-dom";

const RestaurantCard = ({ restaurant }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/restaurants/${restaurant._id}`);
  };

  return (
    <article
      onClick={handleClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleClick();
        }
      }}
      role="link"
      tabIndex={0}
      aria-label={`View details for ${restaurant.name}`}
      className="cursor-pointer overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md focus:outline-none focus:ring-2 focus:ring-orange-500"
    >
      <div className="relative h-48">
        <img
          src={restaurant.imageUrl}
          alt={restaurant.name}
          className="h-full w-full object-cover"
        />

        <span
          className={`absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-semibold ${
            restaurant.isOpen
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {restaurant.isOpen ? "Open now" : "Closed"}
        </span>
      </div>

      <div className="space-y-3 p-4">
        <div>
          <h3 className="text-lg font-bold text-gray-900">
            {restaurant.name}
          </h3>

          <p className="mt-1 line-clamp-2 text-sm text-gray-500">
            {restaurant.description}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {restaurant.cuisines.map((cuisine) => (
            <span
              key={cuisine}
              className="rounded-full bg-orange-50 px-3 py-1 text-xs text-orange-700"
            >
              {cuisine}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-gray-100 pt-3 text-sm">
          <span className="flex items-center gap-1 font-semibold text-gray-700">
            <Star size={16} className="fill-yellow-400 text-yellow-400" />
            {restaurant.rating.toFixed(1)}
          </span>

          <span className="flex items-center gap-1 text-gray-500">
            <Clock size={16} />
            {restaurant.deliveryTime} min
          </span>

          <span className="flex items-center gap-1 font-medium text-gray-700">
            <MapPin size={16} />
            {"₦".repeat(restaurant.priceTier)}
          </span>
        </div>
      </div>
    </article>
  );
};

export default RestaurantCard;
