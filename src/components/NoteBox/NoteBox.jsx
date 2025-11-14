import './NoteBox.css';
import React from 'react';

export default class NoteBox extends React.Component {
  render() {
    const { title, color } = this.props;
    
    return (
      <div 
        className="note-box"
        style={{ borderLeftColor: color }}
      >
        <h3 className="note-title">{title}</h3>
        <button className="delete-btn">×</button>
      </div>
    );
  }
}