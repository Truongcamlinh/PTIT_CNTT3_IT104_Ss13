import React, { Component } from "react";
type Post = {
  id: number;
  title: string;
  content: string;
  author: string;
};

type DetailPostProps = {
  post: Post;
};

export default class DetailPost extends Component<DetailPostProps> {
  render() {
    const { id, title, content, author } = this.props.post;

    return (
      <div style={{ border: "1px solid #ccc", padding: "10px", marginBottom: "10px" }}>
        <h3>{title}</h3>
        <p><strong>ID:</strong> {id}</p>
        <p><strong>Nội dung:</strong> {content}</p>
        <p><strong>Tác giả:</strong> {author}</p>
      </div>
    );
  }
}
