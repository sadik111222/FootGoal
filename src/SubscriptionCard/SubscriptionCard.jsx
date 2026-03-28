import React from 'react';
import CardFeatures from './CardFeatures';

const SubscriptionCard = ({subscription}) => {

    const {name, duration, price, description, features} = subscription;

    return (
        <div className=' space-y-4 bg-gradient-to-br from-[#ff5f6d] via-[#ffc371] to-[#8e44ad] p-6 rounded-2xl text-white shadow-lg w-72 '>
            <div className='flex flex-col justify-between items-center'>
                <h1 className='font-bold text-3xl'>{name}</h1>
                <h1 className='font-semibold '>{duration}</h1>
                <h1 className='font-bold text-2xl'>{price}</h1>
            </div>

            <div className=''>
                <p>{description}</p>
                
                {
                    features.map((features, index) => <CardFeatures key={index} features={features}></CardFeatures>)
                }
            </div>

        </div>
    );
};

export default SubscriptionCard;