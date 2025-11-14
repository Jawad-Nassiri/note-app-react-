import "./NoteInput.css";
import React from "react";

export default class NoteInput extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      noteTitle: "",
    };
  }

  noteTitleHandler(event) {
    this.setState ({noteTitle: event.target.value})
  }

  addNoteHandler() {
    let newNote = {
      id: Math.floor(Math.random() * 9999),
      title: this.state.noteTitle,
      color: this.props.selectedColor
    }

    this.setState({noteTitle: ''})

    this.props.onAddNote(newNote);
  }

  render() {
    return (
      <div className="note-input-container">
        <input
          type="text"
          placeholder="Enter note title..."
          className="note-title-input"
          value={this.state.noteTitle}
          onChange={this.noteTitleHandler.bind(this)}
        />
        <button className="add-note-btn" onClick={this.addNoteHandler.bind(this)}>Add Note</button>
      </div>
    );
  }
}
