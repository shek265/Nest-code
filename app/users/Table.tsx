'use client';
import userType from './UserTpe'
import Link from 'next/link';

interface props{
    sortedList: userType[];
}
const TablePage = ({sortedList}: props) => {
  return (
    <div><table className='table '>
        <thead>
            <tr>
                <th className='text-red-600'><Link href={`/users?sortBy=name`}>name</Link></th>
                <th className='text-red-600'><Link href={`/users?sortBy=email`}>email</Link></th>
            </tr>
        </thead>
        <tbody>
            {sortedList.map((data) => {
                return(
                    <tr key={data.id}>
                        <td>{data.name}</td>
                        <td>{data.email}</td>
                    </tr>
                )
            })}
        </tbody>
    </table></div>
  )
}

export default TablePage