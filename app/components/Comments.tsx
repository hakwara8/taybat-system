"use client";

import { useState, useEffect } from "react";

interface Comment {
  id: number;
  name: string;
  text: string;
  date: string;
}

export default function Comments() {
  const [comments, setComments] = useState<Comment[]>([]);
  const [name, setName] = useState("");
  const [text, setText] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("comments");
    if (saved) setComments(JSON.parse(saved));
  }, []);

  const addComment = () => {
    if (!name || !text) return;
    const newComment = { id: Date.now(), name, text, date: new Date().toLocaleString("ar-EG") };
    const updated = [newComment, ...comments];
    setComments(updated);
    localStorage.setItem("comments", JSON.stringify(updated));
    setName("");
    setText("");
  };

  return (
    <div className="card">
      <h3 className="text-2xl font-bold mb-6">💬 التعليقات</h3>
      <div className="space-y-4 mb-6">
        <input type="text" placeholder="اسمك" value={name} onChange={(e) => setName(e.target.value)} className="w-full p-3 border rounded-lg dark:bg-gray-700" />
        <textarea placeholder="تعليقك..." rows={3} value={text} onChange={(e) => setText(e.target.value)} className="w-full p-3 border rounded-lg dark:bg-gray-700"></textarea>
        <button onClick={addComment} className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary-dark transition">أضف تعليق</button>
      </div>
      <div className="space-y-4">
        {comments.map((c) => (
          <div key={c.id} className="border-b pb-3">
            <p className="font-bold text-primary">{c.name}</p>
            <p className="text-gray-600 dark:text-gray-300">{c.text}</p>
            <p className="text-xs text-gray-400">{c.date}</p>
          </div>
        ))}
      </div>
    </div>
  );
}