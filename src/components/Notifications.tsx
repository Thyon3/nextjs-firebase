'use client'
import { useState } from 'react';

export default function Notifications() {
  const [notifications] = useState([
    { id: '1', title: 'Welcome!', message: 'Get started', type: 'info', read: false },
    { id: '2', title: 'Profile Updated', message: 'Success', type: 'success', read: true }
  ]);

  return (
    <div className='bg-white p-4 rounded shadow'>
      <h3 className='font-semibold mb-4'>Notifications</h3>
      {notifications.map(n => (
        <div key={n.id} className={p-3 border rounded }>
          <h4>{n.title}</h4>
          <p className='text-sm'>{n.message}</p>
        </div>
      ))}
    </div>
  );
}