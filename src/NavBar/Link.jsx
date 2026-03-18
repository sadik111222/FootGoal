import React from 'react';

const Link = ({route}) => {
    return (

        <li><a href={route.path}></a>{route.name}</li>
        
    );
};

export default Link;