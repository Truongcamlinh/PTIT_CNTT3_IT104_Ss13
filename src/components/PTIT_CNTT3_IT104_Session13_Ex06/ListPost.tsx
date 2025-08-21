import React, { Component } from "react";
import DetailPost from "./DetailPost";
type Post = {
  id: number;
  title: string;
  content: string;
  author: string;
};

type ListPostState = {
  posts: Post[];
};

export default class ListPost extends Component<{}, ListPostState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      posts: [
        { id: 1, title: "Bài viết 1", content: "Nội dung bài viết 1", author: "Nguyễn Văn A" },
        { id: 2, title: "Bài viết 2", content: "Nội dung bài viết 2", author: "Trần Thị B" },
        { id: 3, title: "Bài viết 3", content: "Nội dung bài viết 3", author: "Lê Văn C" },
      ],
    };
  }

  render() {
    return (
      <div>
        <h2>Danh sách Bài viết</h2>
        {this.state.posts.map((post) => (
          <DetailPost key={post.id} post={post} />
        ))}
      </div>
    );
  }
}
