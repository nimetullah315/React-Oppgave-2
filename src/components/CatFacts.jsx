import React, { useEffect, useState } from "react";
import styles from "./styles/CatFacts.module.css"

const CatFacts = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [facts, setFacts] = useState([]);

  useEffect(() => {
    fetch("https://catfact.ninja/facts?limit=5")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Feild to catch data.");
        }
        return res.json();
      })
      .then((data) => {
        setFacts(data.data);
        setLoading(false);
      })
      .catch((error) => {
        setError(error.message);
        setLoading(false);
      });
  }, []);

  return <div className={styles.card}>
    <h2>Cat Facts</h2>
    <ul>
       { facts.map((item,index)=>
            (
<li key={index}>{item.fact}</li>
            )
        )}
    </ul>
    {loading && <p>Loading Cat Facts...</p>}
    {error && <p className={styles.error}>{error}</p>}
  </div>;
  
};

export default CatFacts;
