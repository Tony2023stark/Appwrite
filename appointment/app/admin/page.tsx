
import Link from 'next/link';
import Image from 'next/image'
import CartStat from '@/components/CartStat';
import { getRecentAppointmentList } from '@/lib/actions/appointment';
import {DataTable} from '@/components/table/DataTable';
import { columns,  } from '@/components/table/Columns';


const Admin = async () => {

  // Fetch the appointment count 
  const appointmentCount = await getRecentAppointmentList();

  return (
    <main className=' min-h-screen mx-auto text-gray-700  flex max-w-7xl flex-col space-y-4'>
     <header className='admin-header'>
      <Link href='/' className='cursor-pointer'>
          <Image src='/assets/icons/logo-icon.svg' height={32} width={162} alt='logo' className='h-10 w-fit'/>
      </Link>
        <p className='text-16-semibold uppercase'>Admin Dashboard Management</p>
     </header>
     <section className='admin-main'>
      <div className='w-full space-y-4'>
        <h1 className='text-ellipsis text-xl lg:text-2xl xl:text-3xl mt-10'>WELCOME TO 🏥</h1>
        <p className='text-gray-700 text-base lg:text-xl'>Start your day with managing new Appointments</p>
      </div>
      <section className="admin-stat">
         <CartStat type='appointments' count={appointmentCount.scheduledCount} label='Scheduled Appointments' icon="/assets/icons/appointments.svg" />
         <CartStat type='pending' count={appointmentCount.pendingCount} label='Pending Appointments' icon="/assets/icons/pending.svg" />
         <CartStat type='cancelled' count={appointmentCount.cancelledCount} label='Cancelled Appointments' icon="/assets/icons/cancelled.svg" />
         <CartStat type='total' count={appointmentCount.totalCount} label='Total' icon="/assets/icons/total.svg" />
      </section>
     </section>
    <DataTable columns={columns} data={appointmentCount.documents}/>
  

    </main>
  )
}

export default Admin
