'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Ticket } from '@/lib/types';

export default function Home() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [filteredTickets, setFilteredTickets] = useState<Ticket[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [statusFilter, setStatusFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');

  useEffect(() => {
    fetch('/api/tickets')
      .then(res => res.json())
      .then(data => {
        const sorted = data.sort((a: Ticket, b: Ticket) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        setTickets(sorted);
        setFilteredTickets(sorted);
      });
    fetch('/api/categories')
      .then(res => res.json())
      .then(data => setCategories(data));
  }, []);

  useEffect(() => {
    let filtered = tickets;
    if (statusFilter) filtered = filtered.filter(t => t.status === statusFilter);
    if (categoryFilter) filtered = filtered.filter(t => t.category === categoryFilter);
    if (priorityFilter) filtered = filtered.filter(t => t.priority === priorityFilter);
    setFilteredTickets(filtered);
  }, [tickets, statusFilter, categoryFilter, priorityFilter]);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Ticketing System</h1>
      <Link href="/create" className="bg-blue-500 text-white px-4 py-2 rounded mb-4 inline-block">Create New Ticket</Link>
      <div className="mb-4">
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="mr-2 p-2 border">
          <option value="">All Status</option>
          <option value="Open">Open</option>
          <option value="In Progress">In Progress</option>
          <option value="Resolved">Resolved</option>
          <option value="Closed">Closed</option>
        </select>
        <select value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)} className="mr-2 p-2 border">
          <option value="">All Categories</option>
          {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
        </select>
        <select value={priorityFilter} onChange={e => setPriorityFilter(e.target.value)} className="p-2 border">
          <option value="">All Priorities</option>
          <option value="Critical">Critical</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
      </div>
      <table className="w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-100">
            <th className="border border-gray-300 p-2">ID</th>
            <th className="border border-gray-300 p-2">Title</th>
            <th className="border border-gray-300 p-2">Category</th>
            <th className="border border-gray-300 p-2">Priority</th>
            <th className="border border-gray-300 p-2">Status</th>
            <th className="border border-gray-300 p-2">Created</th>
            <th className="border border-gray-300 p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredTickets.map(ticket => (
            <tr key={ticket.id} className="hover:bg-gray-50">
              <td className="border border-gray-300 p-2">{ticket.id}</td>
              <td className="border border-gray-300 p-2">{ticket.title}</td>
              <td className="border border-gray-300 p-2">{ticket.category}</td>
              <td className="border border-gray-300 p-2">{ticket.priority}</td>
              <td className="border border-gray-300 p-2">{ticket.status}</td>
              <td className="border border-gray-300 p-2">{new Date(ticket.createdAt).toLocaleDateString()}</td>
              <td className="border border-gray-300 p-2">
                <Link href={`/ticket/${ticket.id}`} className="text-blue-500">View</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
