import DeleteDiologue from "@/app/components/DeleteDiologue/DeleteDiologue";
import EditModal from "@/app/components/EditModal/EditModal";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { CiLocationOn } from "react-icons/ci";
import { FaArrowLeft } from "react-icons/fa";
import { SlCalender } from "react-icons/sl";


const DestinationDetailsPage = async ({ params }) => {
    const { id } = await params;

    const res = await fetch(`http://localhost:5000/destination/${id}`, {
        cache: "no-store",
    });

    const data = await res.json();
    const destination = data[0];

    const {
        category,
        country,
        departureDate,
        description,
        destinationName,
        duration,
        imageUrl,
        price,
        _id,
    } = destination;

    return (
        <div className="p-4 space-y-6 container mx-auto">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">

                {/* Back Button */}
                <Link
                    href="/alldestination"
                    className="flex items-center gap-2 text-gray-600 hover:text-cyan-600 transition font-medium"
                >
                    <FaArrowLeft />
                    Back To Destination
                </Link>

                {/* Action Buttons */}
                <div className="flex items-center gap-3">
                    <EditModal destination={destination}></EditModal>
                    <DeleteDiologue destination={destination}></DeleteDiologue>
                </div>

            </div>
            {/* HERO IMAGE */}
            <div className="relative w-full h-96 rounded-2xl overflow-hidden shadow-lg">
                <Image
                    src={imageUrl}
                    alt={destinationName}
                    fill
                    className="object-cover"
                    priority
                />
            </div>

            {/* CONTENT CARD */}
            <div className="bg-white rounded-2xl shadow-md p-6 space-y-5">

                {/* Title + Price */}
                <div className="flex justify-between items-start gap-4">
                    <h1 className="text-3xl font-bold text-gray-800">
                        {destinationName}
                    </h1>

                    <div className="text-right">
                        <p className="text-cyan-600 text-xl font-semibold">
                            ${price}
                            <span className="text-gray-400 text-sm"> /person</span>
                        </p>
                    </div>
                </div>

                {/* Location */}
                <h3 className="flex items-center gap-2 text-gray-500">
                    <CiLocationOn className="text-lg" />
                    {country}
                </h3>

                {/* Description */}
                <p className="text-gray-600 leading-relaxed">
                    {description}
                </p>

                {/* Info Grid */}
                <div className="grid grid-cols-2 gap-4 text-sm text-gray-700">

                    <p className="flex items-center gap-2">
                        <span className="font-semibold">Category:</span> {category}
                    </p>

                    <p className="flex items-center gap-2">
                        <SlCalender />
                        {duration} days
                    </p>

                    <p>
                        <span className="font-semibold">Departure:</span>{" "}
                        {departureDate}
                    </p>

                    <p>
                        <span className="font-semibold">Country:</span> {country}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default DestinationDetailsPage;