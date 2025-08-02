import clsx from 'clsx'
import React from 'react'



interface StartCartProps{
    type: 'appointments' | 'pending' | 'cancelled' | 'total',
    count: number,
    label: string,
    icon: string
}



const CartStat = ({count = 0, label, icon, type, }: StartCartProps) => {

  return (
    <section className={clsx('stat-card',{
        ' bg-gradient-to-b from-amber-50 to-white': type === "appointments",
        ' bg-gradient-to-b from-indigo-50 to-white': type === "pending",
        ' bg-gradient-to-b from-rose-50 to-white': type === "cancelled",
        'bg-gradient-to-b from-green-50 to-white': type === "total",
        
    })} >
        <div className='flex items-center gap-4'>
            <img src={icon} alt={label} height={50} width={50} className='size-10 w-fit' />
            <p className='text-lg font-extrabold'>{count}</p>
        </div>
            <p className='text-base-regular font-semibold'>{label}</p>
    </section>
  )
}

export default CartStat
