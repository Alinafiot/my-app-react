import React, { Component } from "react";
import catt from "./catt.jpg";   // фото для Варіант 4
import cat2 from "./cat2.jpg";   // фото для Варіант 5
import Image from "./Image";

class Content extends Component {
  state = {
    selected4: null,
    selected5: null
  };

  toggleColor4 = (id) => {
    this.setState({ selected4: id === this.state.selected4 ? null : id });
  };

  toggleColor5 = (id) => {
    this.setState({ selected5: id === this.state.selected5 ? null : id });
  };

  render() {
    return (
      <div>
        <h2>Варіант 4</h2>
        <ul>
          <li
            style={{
              backgroundColor: this.state.selected4 === 1 ? "lightblue" : "",
              color: this.state.selected4 === 1 ? "darkred" : ""
            }}
            onClick={() => this.toggleColor4(1)}
          >
            Читання
          </li>
          <li
            style={{
              backgroundColor: this.state.selected4 === 2 ? "lightgreen" : "",
              color: this.state.selected4 === 2 ? "blue" : ""
            }}
            onClick={() => this.toggleColor4(2)}
          >
            Малювання
          </li>
        </ul>
        <Image src={catt} alt="Варіант 4" />

        <h2>Варіант 5</h2>
        <ul>
          <li
            style={{
              backgroundColor: this.state.selected5 === 1 ? "lightblue" : "",
              color: this.state.selected5 === 1 ? "darkred" : ""
            }}
            onClick={() => this.toggleColor5(1)}
          >
            Читання
          </li>
          <li
            style={{
              backgroundColor: this.state.selected5 === 2 ? "lightgreen" : "",
              color: this.state.selected5 === 2 ? "blue" : ""
            }}
            onClick={() => this.toggleColor5(2)}
          >
            Фото
          </li>
        </ul>
        <Image src={cat2} alt="Варіант 5" />
      </div>
    );
  }
}

export default Content;
