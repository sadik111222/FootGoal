import { CircleCheckBig } from 'lucide-react';
import React from 'react';

const CardFeatures = ({features}) => {
    return (
        <p className='flex items-center gap-2 pt-2'> <CircleCheckBig className='text-green-700 rounded-full'></CircleCheckBig> {features}</p>
    );
};

export default CardFeatures;