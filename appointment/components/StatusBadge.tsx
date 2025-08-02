
import { StatusIcon } from '@/constantes'
import clsx from 'clsx'
import Image from 'next/image'
import React from 'react'

const StatusBadge = ({status}: {status: Status}) => {
  return (
    <div className={clsx('status-badge',{
        ' bg-amber-50': status === 'scheduled',
        ' bg-indigo-50': status === 'pending',
        ' bg-amber-50': status === 'cancelled',
        // 'bg-red-100 text-red-800': status === 'failed',
    })}>
        <Image
        src={StatusIcon[status]} alt={status} width={24} height={24} className="h-fit w-3"  />
      <p  className={clsx('text-12-semibold capitalize', {
        'text-amber-700' : status === 'scheduled',
        'text-indigo-700' : status === 'pending',
        'text-rose-700' : status === 'cancelled',
      })}>
        {status}
      </p>
    </div>
  )
}

export default StatusBadge
