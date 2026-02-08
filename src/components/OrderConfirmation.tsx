"use client";

import React, { useEffect, useState } from "react";
import { FiCheck } from "react-icons/fi";

interface Props {
  orderId: string;
  onDone: () => void;
}

const CONFETTI_COLORS = ["#D4A853", "#F5E6C4", "#E8B866", "#fff", "#C49A42", "#7EB8DA"];

export default function OrderConfirmation({ orderId, onDone }: Props) {
  const [confetti, setConfetti] = useState<
    { id: number; left: number; color: string; delay: number; size: number }[]
  >([]);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    // Generate confetti pieces
    const pieces = Array.from({ length: 40 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
      delay: Math.random() * 1.5,
      size: Math.random() * 8 + 5,
    }));
    setConfetti(pieces);
    setTimeout(() => setShowContent(true), 300);
  }, []);

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 backdrop-blur-sm">
      {/* Confetti */}
      {confetti.map((piece) => (
        <div
          key={piece.id}
          className="confetti-piece"
          style={{
            left: `${piece.left}%`,
            width: `${piece.size}px`,
            height: `${piece.size}px`,
            backgroundColor: piece.color,
            animationDelay: `${piece.delay}s`,
            borderRadius: Math.random() > 0.5 ? "50%" : "0",
            transform: `rotate(${Math.random() * 360}deg)`,
          }}
        />
      ))}

      {/* Content */}
      <div
        className={`relative z-10 text-center max-w-md mx-4 transition-all duration-700 ${
          showContent ? "opacity-100 scale-100" : "opacity-0 scale-90"
        }`}
      >
        {/* Checkmark circle */}
        <div
          className="w-24 h-24 mx-auto mb-8 rounded-full flex items-center justify-center"
          style={{
            background: "linear-gradient(135deg, #D4A853, #E8B866)",
            boxShadow: "0 0 60px rgba(212, 168, 83, 0.4)",
          }}
        >
          <FiCheck className="text-black" size={40} strokeWidth={3} />
        </div>

        <h2 className="font-display text-4xl text-white mb-3">Order Placed!</h2>
        <p className="text-white/50 mb-2">Your order has been confirmed successfully.</p>
        <p className="text-[var(--gold)] text-sm font-semibold tracking-wider mb-8">
          Order ID: {orderId}
        </p>

        <button
          onClick={onDone}
          className="btn-primary px-10 py-3.5"
        >
          Continue Shopping
        </button>
      </div>
    </div>
  );
}
