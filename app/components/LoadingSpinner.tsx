"use client";

import { useEffect, useState } from 'react';
import './LoadingSpinner.css';

export default function LoadingSpinner() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(false);
    }, 5000); // 5 seconds

    return () => clearTimeout(timer);
  }, []);

  if (!show) return null;

  return (
    <div className="loading-spinner">
      <div className="spinner"></div>
    </div>
  );
} 