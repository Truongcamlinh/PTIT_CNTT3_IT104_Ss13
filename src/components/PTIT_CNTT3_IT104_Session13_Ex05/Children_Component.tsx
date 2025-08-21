import React, { Component } from "react";
type Product = {
  id: number;
  name: string;
  price: number;
  quantity: number;
};

type ChildrenProps = {
  product: Product;
};

export default class Children_Component extends Component<ChildrenProps> {
  render() {
    const { id, name, price, quantity } = this.props.product;

    return (
      <div>
        <h3>Thông tin Product từ Component Cha</h3>
        <p>ID: {id}</p>
        <p>Tên: {name}</p>
        <p>Giá: {price}</p>
        <p>Số lượng: {quantity}</p>
      </div>
    );
  }
}
