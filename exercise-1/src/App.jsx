import React from "react";
function App() {
  /* You will need to use a boolean state to manage the weather */
  const [isSunny, setIsSunny] = React.useState(true);

  function onSunClick() {
    setIsSunny(true);
  }

  function onRainClick() {
    setIsSunny(false);
  }

  function getTitle() {
    return isSunny ? "It's Sunny!" : "It's Raining!";
  }

  function getBackgroundColor() {
    return isSunny ? "sunny" : "rainy";
  }

  return (
    <main className={getBackgroundColor()}>
      <h1>{getTitle()}</h1>
      <button onClick={onSunClick}>Sunny Time</button>
      <button onClick={onRainClick}>Rain Time</button>
    </main>
  );
}

export default App;
