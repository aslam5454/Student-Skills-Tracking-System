import { useEffect } from "react";

export default function Notifications({ text, onClose }) {

  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div
      className="
        fixed top-5 right-5
        bg-black text-white
        px-4 py-2
        rounded-md shadow
        animate-slide
      "
    >
      {text}
    </div>
  );
}
