import { redirect } from 'next/navigation';
import { auth } from '../auth';
import TablePage from './Table';
import userType from './UserTpe';

interface props{
    searchParams:  {sortBy: string}
}
const UserPage = async({searchParams : {sortBy}}: props) => {
   const session = await auth();
   if(!session) redirect('/signin')
    
    const a = await fetch("https://jsonplaceholder.typicode.com/users");
    const users:userType[] = await a.json();
    const sorted= sortBy==='name' ? users.sort((a,b) => a.name.localeCompare(b.name)) : users.sort((a,b) => a.email.localeCompare(b.email))
  return (
    <div className='flex flex-col'>
    <h1 className='p-5'>UserPage {sortBy}</h1>
   
    <TablePage sortedList={sorted}/>
   
    </div>
  )
}

export default UserPage