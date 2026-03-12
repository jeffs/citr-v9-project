const Pizza = (props) => {
  return React.createElement("div", {}, [
    React.createElement("h1", { key: 0 }, props.name),
    React.createElement("p", { key: 1 }, props.description),
  ]);
};

const App = () => {
  const pizzas = [
    ["The Pepperoni Pizza", "Mozzarella Cheese, Pepperoni"],
    ["American Pizza", "Not whatever BS Brian just added"],
    ["Margherita", "Basil"],
  ];
  return React.createElement(
    "div",
    {},
    [
      React.createElement("h1", { key: "h1" }, "Padre Gino's"),
      ...pizzas.map(([name, description], key) =>
        React.createElement(Pizza, { name, description, key })
      ),
    ],
  );
};

const container = document.getElementById("root");
const root = ReactDOM.createRoot(container);
root.render(React.createElement(App));
