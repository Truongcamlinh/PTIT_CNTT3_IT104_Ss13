import React, { Component } from "react";

type Task = {
  id: number;
  name: string;
  assign: string;
  status: boolean;
  created_at: Date;
};
type TodolistState = {
  tasks: Task[];
};

export default class Ex08 extends Component<{}, TodolistState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      tasks: [
        { id: 1, name: "Học React", assign: "Cẩm Linh", status: false, created_at: new Date() },
        { id: 2, name: "Làm bài tập TypeScript", assign: "An", status: true, created_at: new Date() },
        { id: 3, name: "Đi dạo", assign: "T", status: false, created_at: new Date() },
      ],
    };
  }
  formatStatus = (status: boolean) => (status ? "Đã hoàn thành" : "Chưa hoàn thành");
  formatDate = (date: Date) => {
    const dd = String(date.getDate()).padStart(2, "0");
    const mm = String(date.getMonth() + 1).padStart(2, "0"); 
    const yyyy = date.getFullYear();
    const hh = String(date.getHours()).padStart(2, "0");
    const min = String(date.getMinutes()).padStart(2, "0");
    const ss = String(date.getSeconds()).padStart(2, "0");
    return `${dd}/${mm}/${yyyy} ${hh}:${min}:${ss}`;
  };

  render() {
    return (
      <div>
        <h2>Danh sách công việc</h2>
        <table border={1} cellPadding={5} cellSpacing={0}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Tên công việc</th>
              <th>Người được giao</th>
              <th>Trạng thái</th>
              <th>Ngày tạo</th>
            </tr>
          </thead>
          <tbody>
            {this.state.tasks.map((task) => (
              <tr key={task.id}>
                <td>{task.id}</td>
                <td>{task.name}</td>
                <td>{task.assign}</td>
                <td>{this.formatStatus(task.status)}</td>
                <td>{this.formatDate(task.created_at)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
}
