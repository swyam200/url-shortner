import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { logEvent } from "../utils/logger"; // ✅ logging middleware

export default function RedirectPage() {
  const { shortcode } = useParams();

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("shortenedUrls") || "[]");
    const record = data.find((item) => item.shortcode === shortcode);

    if (record) {
      const now = Date.now();
      if (now <= record.expiresAt) {
        // record click
        record.clicks.push({ timestamp: now });
        localStorage.setItem("shortenedUrls", JSON.stringify(data));

        // ✅ Log the click
        logEvent("URL_CLICKED", { shortcode, longUrl: record.longUrl });

        // redirect
        window.location.href = record.longUrl;
      } else {
        alert("This link has expired.");
      }
    } else {
      alert("Invalid link.");
    }
  }, [shortcode]);

  return <p>Redirecting...</p>;
}


