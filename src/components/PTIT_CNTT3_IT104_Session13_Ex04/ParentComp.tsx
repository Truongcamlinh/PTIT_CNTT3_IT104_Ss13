import React, { Component } from "react";
import Children_Comp from "./Children_Comp";

type ParentState = {
  name: string;
};

export default class ParentComp extends Component<{}, ParentState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      name: "Trương Hà Cẩm Linh",
    }
  }

  render() {
    return (
      <div>
        <h2>Component Cha</h2>
        <p>Tên trong Component Cha: {this.state.name}</p>
        <Children_Comp name={this.state.name} />
      </div>
    );
  }
}
