import React from 'react';

const Link = ({route}) => {
    return (

        <li className='cursor-pointer'><a href={route.path}></a>{route.name}</li>
        
    );
};

export default Link;