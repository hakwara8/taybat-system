"use client";

import { FaWhatsapp, FaFacebook, FaTwitter, FaLinkedin, FaLink } from "react-icons/fa";
import { useState } from "react";

export default function ShareButtons() {
  const [copied, setCopied] = useState(false);
  
  // الحصول على الرابط الحالي
  const getCurrentUrl = () => {
    if (typeof window !== "undefined") {
      return window.location.href;
    }
    return "https://taybat.vercel.app"; // الرابط الافتراضي
  };

  const shareData = {
    title: "نظام الطيبات - الدكتور ضياء العوضي",
    text: "تعرف على نظام الطيبات للدكتور ضياء العوضي - نظام صحي متكامل مع قواعد ذهبية وجدول تمارين",
    url: getCurrentUrl()
  };

  const shareWhatsApp = () => {
    const url = `https://wa.me/?text=${encodeURIComponent(shareData.title + "\n" + shareData.text + "\n" + shareData.url)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const shareFacebook = () => {
    const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareData.url)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const shareTwitter = () => {
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareData.title + " - " + shareData.text)}&url=${encodeURIComponent(shareData.url)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const shareLinkedIn = () => {
    const url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareData.url)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareData.url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("فشل نسخ الرابط:", err);
      // طريقة بديلة للنسخ
      const textArea = document.createElement("textarea");
      textArea.value = shareData.url;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="flex flex-wrap gap-3 justify-center items-center">
      <span className="text-gray-600 dark:text-gray-400 font-bold text-sm">مشاركة:</span>
      
      <button 
        onClick={shareWhatsApp} 
        className="bg-green-500 hover:bg-green-600 text-white p-2.5 rounded-full transition-all duration-300 hover:scale-110 shadow-md"
        title="مشاركة عبر واتساب"
        type="button"
      >
        <FaWhatsapp size={18} />
      </button>
      
      <button 
        onClick={shareFacebook} 
        className="bg-blue-600 hover:bg-blue-700 text-white p-2.5 rounded-full transition-all duration-300 hover:scale-110 shadow-md"
        title="مشاركة عبر فيسبوك"
        type="button"
      >
        <FaFacebook size={18} />
      </button>
      
      <button 
        onClick={shareTwitter} 
        className="bg-black hover:bg-gray-800 text-white p-2.5 rounded-full transition-all duration-300 hover:scale-110 shadow-md dark:bg-white dark:text-black dark:hover:bg-gray-200"
        title="مشاركة عبر تويتر"
        type="button"
      >
        <FaTwitter size={18} />
      </button>
      
      <button 
        onClick={shareLinkedIn} 
        className="bg-blue-800 hover:bg-blue-900 text-white p-2.5 rounded-full transition-all duration-300 hover:scale-110 shadow-md"
        title="مشاركة عبر لينكد إن"
        type="button"
      >
        <FaLinkedin size={18} />
      </button>
      
      <button 
        onClick={copyLink} 
        className="bg-gray-500 hover:bg-gray-600 text-white p-2.5 rounded-full transition-all duration-300 hover:scale-110 shadow-md relative"
        title="نسخ الرابط"
        type="button"
      >
        <FaLink size={18} />
        {copied && (
          <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-primary text-white text-xs px-2 py-1 rounded whitespace-nowrap shadow-md">
            ✅ تم النسخ!
          </span>
        )}
      </button>
    </div>
  );
}