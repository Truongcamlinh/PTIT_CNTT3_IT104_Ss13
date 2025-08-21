import React, { Component } from "react";
type User = {
  name: string;
};

export default class Ex01 extends Component<{}, User> {
  constructor(props: {}) {
    super(props);
    this.state = {
      name: "Trương Hà Cẩm Linh",
    };
  }

  render() {
    return (
      <div>
        <h2>Thông tin cá nhân</h2>
        <p>{this.state.name}</p>
      </div>
    );
  }
}
