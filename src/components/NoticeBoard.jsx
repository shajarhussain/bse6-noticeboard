import { useCallback, useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import NoticeForm from "./NoticeForm";
import NoticeCard from "./NoticeCard";

const categories = ["All", "General", "Academic", "Event", "Urgent"];

export default function NoticeBoard({ session }) {
  const [notices, setNotices] = useState([]);
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);

  const fetchNotices = useCallback(async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from("notices")
      .select("*")
      .order("created_at", { ascending: false });

    setLoading(false);

    if (error) {
      alert(error.message);
      return;
    }

    setNotices(data || []);
  }, []);

  useEffect(() => {
    fetchNotices();

    const channel = supabase
      .channel("notice-board-realtime")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "notices",
        },
        () => {
          fetchNotices();
        },
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [fetchNotices]);

  const visibleNotices =
    filter === "All"
      ? notices
      : notices.filter((notice) => notice.category === filter);

  return (
    <main className="board">
      {session && <NoticeForm session={session} onNoticeAdded={fetchNotices} />}

      <section className="feed-section">
        <div className="feed-header">
          <h2>Campus Notices</h2>

          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            {categories.map((cat) => (
              <option key={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {loading && <p>Loading notices...</p>}

        {!loading && visibleNotices.length === 0 && (
          <p className="empty-text">No notices found.</p>
        )}

        <div className="notice-list">
          {visibleNotices.map((notice) => (
            <NoticeCard
              key={notice.id}
              notice={notice}
              session={session}
              onDeleted={fetchNotices}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
