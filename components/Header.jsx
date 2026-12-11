export default function Header({ home }) {
  return home ? (
    <nav
      className={"navbar navbar-expand-lg"}
      style={{ backgroundColor: "#ffffff00" }}
    >
      {"\n          "}
      <div className={"container-fluid contain-data"}>
        {"\n              "}
        <a className={"navbar-brand"} href={"#"}>
          <img src={"/asserts/logo.png"} alt={"Logo"} width={"50%"} />
        </a>
        {"\n              "}
        <button
          className={"navbar-toggler"}
          type={"button"}
          data-bs-toggle={"collapse"}
          data-bs-target={"#navbarSupportedContent"}
          aria-controls={"navbarSupportedContent"}
          aria-expanded={"false"}
          aria-label={"Toggle navigation"}
        >
          {"\n                  "}
          <span className={"navbar-toggler-icon"}></span>
          {"\n              "}
        </button>
        {"\n              "}
        <div
          className={"collapse navbar-collapse"}
          id={"navbarSupportedContent"}
        >
          {"\n                  "}
          <div></div>
          {"\n                  "}
          <ul className={"navbar-nav ms-auto mb-2 mb-lg-0"}>
            {"\n                      "}
            <li className={"nav-item"}>
              {"\n                          "}
              <a className={"nav-link"} href={"/"}>
                <b>{"Home"}</b>
              </a>
              {"\n                      "}
            </li>
            {"\n                      "}
            <li className={"nav-item"}>
              {"\n                          "}
              <a className={"nav-link"} href={"/financial%20service"}>
                <b>{"Our Services"}</b>
              </a>
              {"\n                      "}
            </li>
            {"\n                      "}
            <li className={"nav-item"}>
              {"\n                          "}
              <a className={"nav-link"} href={"/contact"}>
                <b>{"Contact Us"}</b>
              </a>
              {"\n                      "}
            </li>
            {"\n                  "}
          </ul>
          {"\n              "}
        </div>
        {"\n          "}
      </div>
      {"\n      "}
    </nav>
  ) : (
    <nav
      className={"navbar navbar-expand-lg"}
      style={{ backgroundColor: "#ffffff00" }}
    >
      {"\n    "}
      <div className={"container-fluid"}>
        {"\n      "}
        <a className={"navbar-brand"} href={"#"}>
          <img src={"/asserts/logo.png"} alt={"Logo"} width={"50%"} />
        </a>
        {"\n      "}
        <button
          className={"navbar-toggler"}
          type={"button"}
          data-bs-toggle={"collapse"}
          data-bs-target={"#navbarSupportedContent"}
          aria-controls={"navbarSupportedContent"}
          aria-expanded={"false"}
          aria-label={"Toggle navigation"}
        >
          {"\n        "}
          <span className={"navbar-toggler-icon"}></span>
          {"\n      "}
        </button>
        {"\n      "}
        <div
          className={"collapse navbar-collapse"}
          id={"navbarSupportedContent"}
        >
          {"\n       "}
          <div>{"\n\n       "}</div>
          {"\n        "}
          <ul className={"navbar-nav ms-auto mb-2 mb-lg-0"}>
            {"\n          "}
            <li className={"nav-item"}>
              {"\n             "}
              <a className={"nav-link"} href={"/"}>
                <b>{"Home"}</b>
              </a>
              {"\n         "}
            </li>
            {"\n         "}
            <li className={"nav-item"}>
              {"\n             "}
              <a className={"nav-link"} href={"/financial%20service"}>
                <b>{"Financial Service"}</b>
              </a>
              {"\n         "}
            </li>
            {"\n         "}
            <li className={"nav-item"}>
              {"\n             "}
              <a className={"nav-link"} href={"/contact"}>
                <b>{"Contact Us"}</b>
              </a>
              {"\n         "}
            </li>
            {"\n        "}
          </ul>
          {"\n      \n      "}
        </div>
        {"\n    "}
      </div>
      {"\n  "}
    </nav>
  );
}
