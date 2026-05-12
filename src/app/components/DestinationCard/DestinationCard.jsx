import Image from "next/image";
import { CiLocationOn } from "react-icons/ci";
import { SlCalender } from "react-icons/sl";
import { FaExternalLinkAlt } from "react-icons/fa";
import Link from "next/link";


const DestinationCard = ({ destination }) => {
  const {
    destinationName,
    country,
    price,
    duration,
    departureDate,
    _id,
    imageUrl,
  } = destination;

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 group">

      {/* Image */}
      <div className="relative w-full h-52 overflow-hidden">
        <Image
          alt={destinationName}
          src={imageUrl}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">

        {/* Location */}
        <h3 className="flex items-center gap-2 text-gray-500 text-sm">
          <CiLocationOn className="text-lg" />
          {country}
        </h3>

        {/* Title + Price */}
        <div className="flex justify-between items-center">
          <h1 className="text-lg font-bold text-gray-800">
            {destinationName}
          </h1>
          <h3 className="text-cyan-600 font-semibold">
            ${price}
            <span className="text-gray-400 text-sm">/person</span>
          </h3>
        </div>

        {/* Duration */}
        <div className="flex items-center gap-2 text-gray-600 text-sm">
          <SlCalender />
          {duration}
        </div>
        <div>
          <Link href={`/destination/${_id}`}>
            <button className="flex text-blue-600 gap-4 justify-center items-center"><FaExternalLinkAlt />Book Now</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default DestinationCard;