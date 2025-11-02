import React from "react";
import "./SongCard.css"; // Import CSS

function SongCard({ title, artist, cover, onClick }) {
  return (
    <div className="song-card" onClick={onClick}>
      <img src={cover} alt={title} className="song-cover" />
      <h3>{title}</h3>
      <p>{artist}</p>
    </div>
  );
}

export default SongCard;
