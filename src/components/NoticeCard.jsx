import { supabase } from '../supabaseClient';

export default function NoticeCard({ notice, session, onDeleted }) {
  const isOwner = session?.user?.id === notice.user_id;

  async function deleteNotice() {
    const confirmDelete = confirm('Delete this notice?');

    if (!confirmDelete) return;

    const { error } = await supabase
      .from('notices')
      .delete()
      .eq('id', notice.id)
      .eq('user_id', session.user.id);

    if (error) {
      alert(error.message);
      return;
    }

    onDeleted();
  }

  return (
    <div className="notice-card">
      <div className="notice-top">
        <span className={`badge ${notice.category.toLowerCase()}`}>
          {notice.category}
        </span>

        <small>
          {new Date(notice.created_at).toLocaleString()}
        </small>
      </div>

      <h3>{notice.title}</h3>
      <p>{notice.body}</p>

      {isOwner && (
        <button className="delete-btn" onClick={deleteNotice}>
          Delete
        </button>
      )}
    </div>
  );
}