import React, { Component } from "react";

type User = {
  id: number;
  name: string;
  age: number;
};

interface UsersState {
  users: User[];
}

export default class Ex03 extends Component<{}, UsersState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      users: [
        { id: 1, name: "Trương Hà Cẩm Linh", age: 18 },
        { id: 2, name: "Đặng Khánh An", age: 19 },
      ],
    };
  }

  render() {
    return (
      <div>
        <table border={1} cellPadding={8} style={{ borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th>Id</th>
              <th>Name</th>
              <th>Age</th>
            </tr>
          </thead>
          <tbody>
            {this.state.users.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.age}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
}
