'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function CreateTicket() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [priority, setPriority] = useState<'Critical' | 'High' | 'Medium' | 'Low'>('Medium');
  const [categories, setCategories] = useState<string[]>([]);
  const router = useRouter();

  useEffect(() => {
    fetch('/api/categories')
      .then(res => res.json())
      .then(data => setCategories(data));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/tickets', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, description, category, priority }),
    });
    if (res.ok) {
      router.push('/');
    } else {
      alert('Error creating ticket');
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Create New Ticket</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block">Title</label>
          <input type="text" value={title} onChange={e => setTitle(e.target.value)} className="w-full p-2 border" required />
        </div>
        <div>
          <label className="block">Description</label>
          <textarea value={description} onChange={e => setDescription(e.target.value)} className="w-full p-2 border" required />
        </div>
        <div>
          <label className="block">Category</label>
          <select value={category} onChange={e => setCategory(e.target.value)} className="w-full p-2 border" required>
            <option value="">Select Category</option>
            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>
        </div>
        <div>
          <label className="block">Priority</label>
          <select value={priority} onChange={e => setPriority(e.target.value as any)} className="w-full p-2 border">
            <option value="Critical">Critical</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </div>
        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">Create Ticket</button>
      </form>
    </div>
  );
}