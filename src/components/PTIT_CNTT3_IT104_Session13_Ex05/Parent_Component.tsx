import React, { Component } from "react";
import Children_Comp from "./Children_Component";
type Product = {
  id: number;
  name: string;
  price: number;
  quantity: number;
};

type ParentState = {
  product: Product;
};

export default class Parent_Component extends Component<{}, ParentState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      product: {
        id: 101,
        name: "Laptop Dell",
        price: 1500,
        quantity: 5,
      },
    };
  }

  render() {
    return (
      <div>
        <h2>Component Cha</h2>
        <Children_Comp product={this.state.product} />
      </div>
    );
  }
}
