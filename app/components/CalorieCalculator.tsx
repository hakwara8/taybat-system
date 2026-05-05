"use client";

import { useState } from "react";

export default function CalorieCalculator() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("male");
  const [result, setResult] = useState<{ bmi: number; calories: number } | null>(null);

  const calculate = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height) / 100;
    const a = parseFloat(age);
    
    if (w && h && a) {
      const bmi = w / (h * h);
      let bmr = gender === "male" ? 88.362 + (13.397 * w) + (4.799 * (h*100)) - (5.677 * a) : 447.593 + (9.247 * w) + (3.098 * (h*100)) - (4.330 * a);
      setResult({ bmi: parseFloat(bmi.toFixed(1)), calories: Math.round(bmr * 1.375) });
    }
  };

  return (
    <div className="card max-w-md mx-auto">
      <div className="space-y-4">
        <input type="number" placeholder="الوزن (كجم)" value={weight} onChange={(e) => setWeight(e.target.value)} className="w-full p-3 border rounded-lg dark:bg-gray-700" />
        <input type="number" placeholder="الطول (سم)" value={height} onChange={(e) => setHeight(e.target.value)} className="w-full p-3 border rounded-lg dark:bg-gray-700" />
        <input type="number" placeholder="العمر" value={age} onChange={(e) => setAge(e.target.value)} className="w-full p-3 border rounded-lg dark:bg-gray-700" />
        <select value={gender} onChange={(e) => setGender(e.target.value)} className="w-full p-3 border rounded-lg dark:bg-gray-700">
          <option value="male">ذكر</option>
          <option value="female">أنثى</option>
        </select>
        <button onClick={calculate} className="w-full gradient-bg py-3 rounded-lg font-bold">احسب</button>
        {result && (
          <div className="mt-4 p-4 bg-primary/10 rounded-lg text-center">
            <p>مؤشر كتلة الجسم: <strong className="text-primary">{result.bmi}</strong></p>
            <p>احتياجك اليومي: <strong className="text-primary">{result.calories}</strong> سعرة</p>
          </div>
        )}
      </div>
    </div>
  );
}