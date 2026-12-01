// import Message from './message';
import ListGroup from "./components/ListGroup";

let items = [
  "Cras justo odio",
  "Dapibus ac facilisis in",
  "Morbi leo risus",
  "Porta ac consectetur ac",
  "Vestibulum at eros",
];

let heading = "List Group";

function App() {
  return (
    <div>
      <ListGroup items={items} heading={heading} />
    </div>
  );
}

export default App;
