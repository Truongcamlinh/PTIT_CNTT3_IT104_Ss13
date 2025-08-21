import React, { Component } from "react";

type AppState = {
  theme: "light" | "dark";
  language: "english" | "vietnamese";
};

export default class Ex07 extends Component<{}, AppState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      theme: "light",        
      language: "english",    
    };
  }
  toggleTheme = () => {
    this.setState((prevState) => ({
      theme: prevState.theme === "light" ? "dark" : "light",
    }));
  };
  toggleLanguage = () => {
    this.setState((prevState) => ({
      language: prevState.language === "english" ? "vietnamese" : "english",
    }));
  };

  render() {
    const { theme, language } = this.state;
    const backgroundColor = theme === "light" ? "#f5f5f5" : "#333";
    const color = theme === "light" ? "#000" : "#fff";

    return (
      <div style={{ backgroundColor, color, minHeight: "100vh", padding: "20px" }}>
        <h2>Ứng dụng quản lý trạng thái</h2>
        <p>Theme hiện tại: {theme}</p>
        <p>Ngôn ngữ hiện tại: {language}</p>

        <button onClick={this.toggleTheme} style={{ marginRight: "10px" }}>
          Đổi Theme
        </button>
        <button onClick={this.toggleLanguage}>Đổi Ngôn ngữ</button>

        <hr />
        <div>
          {theme === "light" && language === "english" && <p>Theme = light và language = english</p>}
          {theme === "dark" && language === "vietnamese" && <p>Theme = dark và language = vietnamese</p>}
        </div>
      </div>
    );
  }
}
