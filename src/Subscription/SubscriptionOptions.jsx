import React, { use } from 'react';
import SubscriptionCard from '../SubscriptionCard/SubscriptionCard';

const SubscriptionOptions = ({subscriptionPromise}) => {

    const subscriptionData = use(subscriptionPromise)
    return (
        <div className='flex flex-col justify-between items-center gap-15 mt-30 '>

            <h1 className='font-bold text-5xl'>Get our Membership</h1>
            <div className='grid sm:grid-cols-2  lg:grid-cols-3 gap-15 '>
                {
                    subscriptionData.map(subscription => <SubscriptionCard key={subscription.id} subscription ={subscription}></SubscriptionCard>)        
                }
            </div>
            
        </div>
    );
};

export default SubscriptionOptions;