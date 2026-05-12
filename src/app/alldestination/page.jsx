import React from 'react';
import DestinationCard from '../components/DestinationCard/DestinationCard';

const AlldestinationPage = async () => {
    const res = await fetch("http://localhost:5000/destination");
    const destination = await res.json();
    return (
        <div className='container mx-auto my-10'>
            <h1 className='text-3xl font-bold mb-4'>All Destination</h1>
            <div className='grid grid-cols-3 gap-4'>
                {
                    destination.map(destination => <DestinationCard key={destination._id} destination={destination}></DestinationCard>)
                }
            </div>

        </div>
    );
};

export default AlldestinationPage;