"use client";

import { useState, useEffect } from "react";
import { db } from "../lib/firebase";
import { collection, addDoc, query, orderBy, onSnapshot, deleteDoc, doc } from "firebase/firestore";

interface Comment {
  id: string;
  name: string;
  text: string;
  date: string;
  timestamp: number;
}

export default function Comments() {
  const [comments, setComments] = useState<Comment[]>([]);
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);

  // تحميل التعليقات من Firebase
  useEffect(() => {
    const q = query(collection(db, "comments"), orderBy("timestamp", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const commentsData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Comment[];
      setComments(commentsData);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // إضافة تعليق جديد
  const addComment = async () => {
    if (!name.trim() || !text.trim()) {
      alert("الرجاء إدخال الاسم والتعليق");
      return;
    }

    setSending(true);
    try {
      await addDoc(collection(db, "comments"), {
        name: name.trim(),
        text: text.trim(),
        date: new Date().toLocaleString("ar-EG", {
          year: "numeric",
          month: "long",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }),
        timestamp: Date.now(),
      });
      setName("");
      setText("");
      alert("✅ تم إضافة تعليقك بنجاح!");
    } catch (error) {
      console.error("خطأ في إضافة التعليق:", error);
      alert("❌ حدث خطأ، الرجاء المحاولة مرة أخرى");
    } finally {
      setSending(false);
    }
  };

  // حذف تعليق
  const deleteComment = async (id: string) => {
    if (confirm("هل أنت متأكد من حذف هذا التعليق؟")) {
      try {
        await deleteDoc(doc(db, "comments", id));
        alert("✅ تم حذف التعليق");
      } catch (error) {
        console.error("خطأ في الحذف:", error);
        alert("❌ حدث خطأ في الحذف");
      }
    }
  };

  if (loading) {
    return (
      <div className="card text-center py-8">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
        <p>جاري تحميل التعليقات...</p>
      </div>
    );
  }

  return (
    <div className="card">
      <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
        <span>💬</span>
        <span>التعليقات</span>
        <span className="text-sm text-gray-500">({comments.length})</span>
      </h3>
      
      {/* نموذج إضافة تعليق */}
      <div className="space-y-4 mb-8 p-4 bg-gray-50 dark:bg-gray-700/30 rounded-xl">
        <h4 className="font-bold text-primary">أضف تعليقك:</h4>
        <input
          type="text"
          placeholder="اسمك"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-primary transition"
        />
        <textarea
          placeholder="تعليقك..."
          rows={3}
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-primary transition"
        ></textarea>
        <button
          onClick={addComment}
          disabled={sending}
          className="bg-primary hover:bg-primary-dark text-white px-6 py-2 rounded-lg font-bold transition disabled:opacity-50"
        >
          {sending ? "جاري الإضافة..." : "📝 أضف تعليق"}
        </button>
      </div>
      
      {/* قائمة التعليقات */}
      {comments.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <p>✨ لا توجد تعليقات بعد</p>
          <p className="text-sm">كن أول من يعلق!</p>
        </div>
      ) : (
        <div className="space-y-4 max-h-96 overflow-y-auto">
          {comments.map((c) => (
            <div key={c.id} className="comment-card bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 relative group">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-bold text-primary">{c.name}</p>
                  <p className="text-xs text-gray-400 mt-1">{c.date}</p>
                </div>
                <button
                  onClick={() => deleteComment(c.id)}
                  className="text-red-500 opacity-0 group-hover:opacity-100 transition text-sm"
                  title="حذف التعليق"
                >
                  🗑️
                </button>
              </div>
              <p className="text-gray-700 dark:text-gray-300 mt-2 leading-relaxed">{c.text}</p>
            </div>
          ))}
        </div>
      )}
      
      <div className="mt-4 text-center text-xs text-gray-400">
        <p>💡 التعليقات مرئية للجميع</p>
      </div>
    </div>
  );
}