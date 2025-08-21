
// Quote component with fallback handled by Gashaw Mandie

import React, { useState, useEffect } from "react";

const Quote = () => {
  const [quote, setQuote] = useState(null);       // Store the fetched quote
  const [loading, setLoading] = useState(true);   // Loading state
  const [error, setError] = useState(null);       // Error state

  useEffect(() => {
    const fetchQuote = async () => {
      try {
        const response = await fetch("https://api.quotable.io/random");

        if (!response.ok) {
          throw new Error(`API error: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();

        setQuote({ quote: data.content, author: data.author });
      } catch (err) {
        console.warn("API fetch failed, using fallback quote:", err);
        setQuote({
          quote: "Life is 10% what happens to us and 90% how we react to it.",
          author: "Charles R. Swindoll (written again by Gashaw Mandie)",
        });
        setError("Failed to fetch quote from API. Showing fallback.");
      } finally {
        setLoading(false);
      }
    };

    fetchQuote();
  }, []);

  // Loading state
  if (loading) return <p>Loading quote...</p>;

  return (
    <div
      className="quote-box"
      style={{
        marginTop: "1rem",
        padding: "1rem",
        border: "1px solid #ccc",
        borderRadius: "8px",
        backgroundColor: "#f9f9f9",
      }}
    >
      {error && <p style={{ color: "red", marginBottom: "0.5rem" }}>{error}</p>}
      <p style={{ fontStyle: "italic", fontSize: "1.1rem" }}>"{quote.quote}"</p>
      <h4 style={{ textAlign: "right", marginTop: "0.5rem", color: "#555" }}>
        - {quote.author}
      </h4>
    </div>
  );
};

export default Quote;
