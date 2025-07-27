import { useState } from "react";

function App() {
  const [cardStyle, setCardStyle] = useState({
    border: "2px solid #cccccc3d",
    width: "200px",
    boxShadow: "1px 2px 3px 0px #cccccc3d",
    margin: "10px",
  });

  const [textColor, setTextColor] = useState('black');

  const [grid, setGrid] = useState(true);

  const changeTheme=(bgColor, textColor) => {
    setCardStyle({
      ...cardStyle,
      backgroundColor: bgColor,
    });

    setTextColor(textColor);
  }

  return (
    <div>
      <h1 style={{ color: "red" }}>Inline style in react js</h1>
      <button onClick={()=>changeTheme('#ccc','red')} >Gray Theme</button>
      <button onClick={()=>changeTheme('white','black')}>Default Theme</button>
      <button onClick={()=>setGrid(!grid)} >Toggle Grid</button>
      <div style={{ display: grid?'flex':'block', flexWrap: "wrap" }}>
        <div style={cardStyle}>
          <img
            style={{ width: "200px" }}
            src="https://lh3.googleusercontent.com/a/ACg8ocLmW3tIobbsPFtjvJazogZU2e-4bCpJ7xl-a2ImmvRctZ7v4DtW=s288-c-no"
            alt=""
          />
          <div style={{ padding: "10px", color:textColor }}>
            <h4 style={{ padding: "0", margin: "0", marginBottom: "5px" }}>
              Md Mizanur Rahman
            </h4>
            <p style={{ padding: "0", margin: "0", marginBottom: "15px" }}>
              Laravel Backend Developer
            </p>
          </div>
        </div>
        <div style={cardStyle}>
          <img
            style={{ width: "200px" }}
            src="https://lh3.googleusercontent.com/a/ACg8ocLmW3tIobbsPFtjvJazogZU2e-4bCpJ7xl-a2ImmvRctZ7v4DtW=s288-c-no"
            alt=""
          />
          <div style={{ padding: "10px", color:textColor }}>
            <h4 style={{ padding: "0", margin: "0", marginBottom: "5px" }}>
              Md Mizanur Rahman
            </h4>
            <p style={{ padding: "0", margin: "0", marginBottom: "15px" }}>
              Laravel Backend Developer
            </p>
          </div>
        </div>
        <div style={cardStyle}>
          <img
            style={{ width: "200px" }}
            src="https://lh3.googleusercontent.com/a/ACg8ocLmW3tIobbsPFtjvJazogZU2e-4bCpJ7xl-a2ImmvRctZ7v4DtW=s288-c-no"
            alt=""
          />
          <div style={{ padding: "10px", color:textColor }}>
            <h4 style={{ padding: "0", margin: "0", marginBottom: "5px" }}>
              Md Mizanur Rahman
            </h4>
            <p style={{ padding: "0", margin: "0", marginBottom: "15px" }}>
              Laravel Backend Developer
            </p>
          </div>
        </div>
        <div style={cardStyle}>
          <img
            style={{ width: "200px" }}
            src="https://lh3.googleusercontent.com/a/ACg8ocLmW3tIobbsPFtjvJazogZU2e-4bCpJ7xl-a2ImmvRctZ7v4DtW=s288-c-no"
            alt=""
          />
          <div style={{ padding: "10px", color:textColor }}>
            <h4 style={{ padding: "0", margin: "0", marginBottom: "5px" }}>
              Md Mizanur Rahman
            </h4>
            <p style={{ padding: "0", margin: "0", marginBottom: "15px" }}>
              Laravel Backend Developer
            </p>
          </div>
        </div>
        <div style={cardStyle}>
          <img
            style={{ width: "200px" }}
            src="https://lh3.googleusercontent.com/a/ACg8ocLmW3tIobbsPFtjvJazogZU2e-4bCpJ7xl-a2ImmvRctZ7v4DtW=s288-c-no"
            alt=""
          />
          <div style={{ padding: "10px", color:textColor }}>
            <h4 style={{ padding: "0", margin: "0", marginBottom: "5px" }}>
              Md Mizanur Rahman
            </h4>
            <p style={{ padding: "0", margin: "0", marginBottom: "15px" }}>
              Laravel Backend Developer
            </p>
          </div>
        </div>
        <div style={cardStyle}>
          <img
            style={{ width: "200px" }}
            src="https://lh3.googleusercontent.com/a/ACg8ocLmW3tIobbsPFtjvJazogZU2e-4bCpJ7xl-a2ImmvRctZ7v4DtW=s288-c-no"
            alt=""
          />
          <div style={{ padding: "10px", color:textColor }}>
            <h4 style={{ padding: "0", margin: "0", marginBottom: "5px" }}>
              Md Mizanur Rahman
            </h4>
            <p style={{ padding: "0", margin: "0", marginBottom: "15px" }}>
              Laravel Backend Developer
            </p>
          </div>
        </div>
        <div style={cardStyle}>
          <img
            style={{ width: "200px" }}
            src="https://lh3.googleusercontent.com/a/ACg8ocLmW3tIobbsPFtjvJazogZU2e-4bCpJ7xl-a2ImmvRctZ7v4DtW=s288-c-no"
            alt=""
          />
          <div style={{ padding: "10px", color:textColor }}>
            <h4 style={{ padding: "0", margin: "0", marginBottom: "5px" }}>
              Md Mizanur Rahman
            </h4>
            <p style={{ padding: "0", margin: "0", marginBottom: "15px" }}>
              Laravel Backend Developer
            </p>
          </div>
        </div>
        <div style={cardStyle}>
          <img
            style={{ width: "200px" }}
            src="https://lh3.googleusercontent.com/a/ACg8ocLmW3tIobbsPFtjvJazogZU2e-4bCpJ7xl-a2ImmvRctZ7v4DtW=s288-c-no"
            alt=""
          />
          <div style={{ padding: "10px", color:textColor }}>
            <h4 style={{ padding: "0", margin: "0", marginBottom: "5px" }}>
              Md Mizanur Rahman
            </h4>
            <p style={{ padding: "0", margin: "0", marginBottom: "15px" }}>
              Laravel Backend Developer
            </p>
          </div>
        </div>
        <div style={cardStyle}>
          <img
            style={{ width: "200px" }}
            src="https://lh3.googleusercontent.com/a/ACg8ocLmW3tIobbsPFtjvJazogZU2e-4bCpJ7xl-a2ImmvRctZ7v4DtW=s288-c-no"
            alt=""
          />
          <div style={{ padding: "10px", color:textColor }}>
            <h4 style={{ padding: "0", margin: "0", marginBottom: "5px" }}>
              Md Mizanur Rahman
            </h4>
            <p style={{ padding: "0", margin: "0", marginBottom: "15px" }}>
              Laravel Backend Developer
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
