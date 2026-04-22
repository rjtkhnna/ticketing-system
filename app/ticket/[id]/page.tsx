'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Ticket } from '@/lib/types';

export default function TicketDetail() {
  const params = useParams();
  const id = params.id as string;
  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [status, setStatus] = useState<Ticket['status']>('Open');
  const router = useRouter();

  useEffect(() => {
    fetch(`/api/tickets/${id}`)
      .then(res => res.json())
      .then(data => {
        setTicket(data);
        setStatus(data.status as Ticket['status']);
      });
  }, [id]);

  const handleUpdateStatus = async () => {
    const res = await fetch(`/api/tickets/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setTicket({ ...ticket!, status });
    } else {
      alert('Error updating status');
    }
  };

  if (!ticket) return <div>Loading...</div>;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Ticket Details</h1>
      <div className="space-y-2">
        <p><strong>ID:</strong> {ticket.id}</p>
        <p><strong>Title:</strong> {ticket.title}</p>
        <p><strong>Description:</strong> {ticket.description}</p>
        <p><strong>Category:</strong> {ticket.category}</p>
        <p><strong>Priority:</strong> {ticket.priority}</p>
        <p><strong>Status:</strong> {ticket.status}</p>
        <p><strong>User:</strong> {ticket.user}</p>
        <p><strong>Created:</strong> {new Date(ticket.createdAt).toLocaleString()}</p>
        <p><strong>Updated:</strong> {new Date(ticket.updatedAt).toLocaleString()}</p>
      </div>
      <div className="mt-4">
        <label className="block">Update Status</label>
        <select value={status} onChange={e => setStatus(e.target.value as Ticket['status'])} className="p-2 border">
          <option value="Open">Open</option>
          <option value="In Progress">In Progress</option>
          <option value="Resolved">Resolved</option>
          <option value="Closed">Closed</option>
        </select>
        <button onClick={handleUpdateStatus} className="ml-2 bg-blue-500 text-white px-4 py-2 rounded">Update</button>
      </div>
      <Link href="/" className="mt-4 inline-block text-blue-500">Back to List</Link>
    </div>
  );
}