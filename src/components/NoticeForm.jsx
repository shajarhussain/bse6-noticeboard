import { useState } from 'react';
import { supabase } from '../supabaseClient';

export default function NoticeForm({ session, onNoticeAdded }) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [category, setCategory] = useState('General');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    if (!title || !body) {
      alert('Please enter title and body.');
      return;
    }

    setLoading(true);

    const { error } = await supabase.from('notices').insert([
      {
        title,
        body,
        category,
        user_id: session.user.id,
      },
    ]);

    setLoading(false);

    if (error) {
      alert(error.message);
      return;
    }

    setTitle('');
    setBody('');
    setCategory('General');
    onNoticeAdded();
  }

  return (
    <form className="notice-form" onSubmit={handleSubmit}>
      <h2>Post a New Notice</h2>

      <input
        type="text"
        placeholder="Notice title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Write notice details here..."
        value={body}
        onChange={(e) => setBody(e.target.value)}
      />

      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option>General</option>
        <option>Academic</option>
        <option>Event</option>
        <option>Urgent</option>
      </select>

      <button type="submit" disabled={loading}>
        {loading ? 'Posting...' : 'Post Notice'}
      </button>
    </form>
  );
}