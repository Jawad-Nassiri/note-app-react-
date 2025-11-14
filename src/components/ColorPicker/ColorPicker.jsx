import "./ColorPicker.css";
import React from "react";

export default class ColorPicker extends React.Component {

  colorClickHandler(color) {
    this.props.onColorSelect(color);
  }

  render() {
    const colors = [
      "#ff6b6b",
      "#4ecdc4",
      "#45b7d1",
      "#96ceb4",
      "#ffeaa7",
      "#dfe6e9",
      "#74b9ff",
      "#a29bfe",
      "#fd79a8",
      "#fdcb6e",
    ];

    return (
      <div className="color-picker">
        {colors.map((color, index) => (
          <div
            key={index}
            className="color-circle"
            style={{ backgroundColor: color }}
            onClick={() => this.colorClickHandler(color)}
          ></div>
        ))}
      </div>
    );
  }
}
