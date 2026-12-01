// import { Fragment } from "react";
import { MouseEvent, useState } from "react";

function ListGroup() {
  let items = [
    "Cras justo odio",
    "Dapibus ac facilisis in",
    "Morbi leo risus",
    "Porta ac consectetur ac",
    "Vestibulum at eros",
  ];
  // let selectedIndex = -1;
  const [selectedIndex, setSelectedIndex] = useState(-1);

  // items = [];
  // if (items.length === 0) {
  //   return (
  //     <>
  //       <h1>List Group</h1>
  //       <p>No items found</p>;
  //     </>
  //   );
  // }
  // const Message = items.length === 0 ? <p>No items found</p>
  //  : null;

  // Event handler
  // const handle = (event: MouseEvent<HTMLLIElement>) => console.log(event);

  return (
    <>
      <h1>List Group</h1>
      {items.length === 0 && <p>No items found</p>}
      <ul className="list-group">
        {items.map((item, index) => (
          <li
            className={
              selectedIndex === index
                ? "list-group-item active"
                : "list-group-item"
            }
            key={item}
            onClick={() => {
              setSelectedIndex(index);
            }}
          >
            {item}
          </li>
        ))}
      </ul>
    </>
  );
}

export default ListGroup;
