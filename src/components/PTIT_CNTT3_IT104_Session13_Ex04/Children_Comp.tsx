import React, { Component } from "react";
type ChildrenProps = {
  name: string;
};

export default class Children_Comp extends Component<ChildrenProps> {
  render() {
    return (
      <div>
        <h3>Component Con</h3>
        <p>Tên nhận từ Component Cha: {this.props.name}</p>
      </div>
    );
  }
}
