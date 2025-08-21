import React, { Component } from "react";
type User = {
  id: string;
  name: string;
  birthDate: string;
  address: string;
};
export default class Ex02 extends Component<{}, User> {
  constructor(props: {}) {
    super(props);
    this.state = {
      id: "B24DTCN362",
      name: "Trương Hà Cẩm Linh",
      birthDate: "03/01/2006",
      address: "NTL,HN",
    };
  }
  render() {
    return (
      <div>
        <h2>Thông tin cá nhân</h2>
        <p>ID: {this.state.id}</p>
        <p>Tên: {this.state.name}</p>
        <p>Ngày sinh: {this.state.birthDate}</p>
        <p>Địa chỉ: {this.state.address}</p>
      </div>
    );
  }
}
