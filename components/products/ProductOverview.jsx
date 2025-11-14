"use client";

import React from "react";

export default function ProductOverview({ product }) {
  if (!product) {
    return <p>Loading...</p>;
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <img src={product.image} alt={product.title} style={styles.image} />

        <h2 style={styles.title}>{product.title}</h2>

        <p style={styles.category}>Category: {product.category}</p>

        <p style={styles.description}>{product.description}</p>

        <p style={styles.price}>Price: ${product.price}</p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    width: "100%",
    display: "flex",
    justifyContent: "center",
    marginTop: "30px",
  },
  card: {
    maxWidth: "500px",
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "10px",
    backgroundColor: "#fff",
    textAlign: "center",
  },
  image: {
    width: "250px",
    height: "250px",
    objectFit: "contain",
    marginBottom: "10px",
  },
  title: {
    fontSize: "22px",
    fontWeight: "bold",
    marginBottom: "10px",
  },
  category: {
    fontSize: "14px",
    color: "#777",
    marginBottom: "10px",
  },
  description: {
    fontSize: "16px",
    marginBottom: "15px",
  },
  price: {
    fontSize: "20px",
    fontWeight: "bold",
    color: "green",
  },
};