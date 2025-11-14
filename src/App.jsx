import "./App.css";
import React from "react";
import Header from "./components/Header/Header";
import NoteInput from "./components/NoteInput/NoteInput";
import ColorPicker from "./components/ColorPicker/ColorPicker";
import NoteBox from "./components/NoteBox/NoteBox";

export default class App extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      notes: [],
      selectedColor: "",
    };
  }

  onAddNote(note) {
    this.setState((prev) => {
      return { notes: [...prev.notes, note] };
    });
  }

  onColorSelect(color) {
    this.setState({ selectedColor: color });
  }

  render() {
    const { notes, selectedColor } = this.state;
    return (
      <div className="App">
        <Header />
        <NoteInput
          onAddNote={this.onAddNote.bind(this)}
          selectedColor={selectedColor}
        />
        <ColorPicker onColorSelect={this.onColorSelect.bind(this)} />
        {notes.map((note) => (
          <NoteBox key={note.id} {...note} />
        ))}
      </div>
    );
  }
}
