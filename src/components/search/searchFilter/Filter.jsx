import React from "react";
import Search from "../Search";
import style from "./Filter.module.scss";

// import { Dropdown } from "react-bootstrap";

const Filter = ({
  placeholder,
  list1,
  list2,
  list3,
  onChange,
  value1,
  value2,
  value3,
}) => {
  // const [active, setActive] = useState(list1);

  return (
    <div className={style.container}>
      <Search placeholder={placeholder} onChange={onChange} />

      <select onChange={onChange} className={style.btn} variant="danger">
        <option value={value1}>{list1}</option>
        <option value={value2}>{list2}</option>
        {list3 && <option value3={value3}>{list3}</option>}
      </select>
      {/* <Dropdown>
        <Dropdown.Toggle
          className={style.btn}
          variant="danger"
          id="dropdown-basic"
        >
          {active}
        </Dropdown.Toggle>

        <Dropdown.Menu onChange={onChange}>
          <Dropdown.Item
            onClick={() => setActive(list1)}
            className={active === list1 && "activeTab"}
          >
            {list1}
          </Dropdown.Item>
          <Dropdown.Item
            onClick={() => setActive(list2)}
            className={active === list2 && "activeTab"}
          >
            {list2}
          </Dropdown.Item>
          <Dropdown.Item
            onClick={() => setActive(list3)}
            className={active === list3 && "activeTab"}
          >
            {list3}
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown> */}
    </div>
  );
};

export default Filter;
