export default function Footer({ home, contact }) {
  return home ? (
    <footer>
      {"\n    "}
      <div className={"footer-top"}>
        {"\n      "}
        <div className={"container"}>
          {"\n        \n        "}
          <div className={"row"}>
            {"\n          "}
            <div className={"col-lg-4"}>
              {"\n            "}
              <img src={"/asserts/logo_footer.png"} width={"60%"} alt={""} />
              {"\n            "}
              <p style={{ textAlign: "justify" }}>
                {
                  "\n         FINACC BUSINESS CONSULTING is a consulting firm ,focuses in providing organizations with skilled advice services in financial management, accounting, and Tax compliance. We  provides clients with strategic  advices on financial, audits, tax compliances, and process optimization to assist them improve their financial health and operational efficiency.\n            "
                }
              </p>
              {"\n          "}
            </div>
            {"\n\n          "}
            <div className={"col-md-4"}>
              {"\n            "}
              <h4>{"Information"}</h4>
              {"\n            "}
              <ul className={"address1"}>
                {"\n              "}
                <li>
                  {"\n                "}
                  <i className={"fa fa-map-marker"}></i>
                  
                    # Survey No. 83/1, Plot No. 30/C, Sykem Group, 1st Floor, B-Wing, Orbit by
Auro Realty, Rayadurgam, Hyderabad, Ranga Reddy, Telangana, 50008.
                  
                </li>
                {"\n              "}
                <li>
                  {"\n                "}
                  <i className={"fa fa-envelope"}></i>
                  <a href={"mailto:info@finaccbc.com"}>
                    {"info@finaccbc.com  "}
                  </a>
                  {"\n              "}
                </li>
                {"\n              "}
                <li>
                  {"\n                "}
                  <i className={"fa fa-mobile"} aria-hidden={"true"}></i>
                  {"\n                "}
                  <a href={"tel:+919144686868"}>{"+91 91 44 68 68 68"}</a>
                  {"\n              "}
                </li>
                {"\n            "}
              </ul>
              {"\n          "}
            </div>
            {"\n\n          "}
            <div className={"col-md-4"}>
              {"\n            "}
              <h4>{"Follow us"}</h4>
              {"\n            "}
              <ul className={"social-icon"}>
                {"\n              "}
                <li>
                  {"\n                "}
                  <a href={"#"}>
                    <i className={"fa fa-facebook"} aria-hidden={"true"}></i>
                  </a>
                  {"\n              "}
                </li>
                {"\n              "}
                <li>
                  {"\n                "}
                  <a href={"#"}>
                    <i className={"fa fa-instagram"} aria-hidden={"true"}></i>
                  </a>
                  {"\n              "}
                </li>
                {"\n              "}
                <li>
                  {"\n                "}
                  <a href={"#"}>
                    <i className={"fa fa-twitter"} aria-hidden={"true"}></i>
                  </a>
                  {"\n              "}
                </li>
                {"\n            "}
              </ul>
              {"\n          "}
            </div>
            {"\n        "}
          </div>
          {"\n      "}
        </div>
        {"\n    "}
      </div>
      {"\n\n\n    "}
      <div className={"footer-bottom"}>
        {"\n      "}
        <div className={"container"}>
          {"\n        "}
          <div className={"row"}>
            {"\n          "}
            <div className={"col-sm-5"}>
              {"\n            "}
              <p className={"copyright text-uppercase"}>
                {"2023 © All Rights Reserved."}
              </p>
              {"\n            \n          "}
            </div>
            {"\n          "}
            <div
              className={
                "col-sm-7 d-flex justify-content-right align-items-right"
              }
            >
              {"\n          "}
              <a
                href={"https://codeconnex.com/"}
                target={"_blank"}
                className={"footer-a"}
              >
                <p className={"copyright "}>
                  {"Made With ❤ in india - Code Connex"}
                </p>
              </a>
              {"\n          "}
            </div>
            {"\n        "}
          </div>
          {"\n      "}
        </div>
        {"\n    "}
      </div>
      {"\n  "}
    </footer>
  ) : contact ? (
    <footer>
      {"\n      "}
      <div className={"footer-top"}>
        {"\n        "}
        <div className={"container"}>
          {"\n          \n          "}
          <div className={"row"}>
            {"\n            "}
            <div className={"col-lg-4"}>
              {"\n              "}
              <img src={"/asserts/logo_footer.png"} alt={""} />
              {"\n              "}
              <p style={{ textAlign: "justify" }}>
                {
                  "\n                FINACC BUSINESS CONSULTING is a consulting firm ,focuses in providing organizations with skilled advice services in financial management, accounting, and Tax compliance. We  provides clients with strategic  advices on financial, audits, tax compliances, and process optimization to assist them improve their financial health and operational efficiency.\n        \n              "
                }
              </p>
              {"\n            "}
            </div>
            {"\n\n            "}
            <div className={"col-md-4"}>
              {"\n              "}
              <h4>{"Information"}</h4>
              {"\n              "}
              <ul className={"address1"}>
                {"\n                "}
                <li>
                  {"\n                  "}
                  <i className={"fa fa-map-marker"}></i>
                  
                    "# Survey No. 83/1, Plot No. 30/C, Sykem Group, 1st Floor, B-Wing, Orbit by
Auro Realty, Rayadurgam, Hyderabad, Ranga Reddy, Telangana, 50008.\n                "
                  
                </li>
                {"\n                "}
                <li>
                  {"\n                  "}
                  <i className={"fa fa-envelope"}></i>
                  <a href={"mailto:info@finaccbc.com"}>
                    {"info@finaccbc.com  "}
                  </a>
                  {"\n                "}
                </li>
                {"\n                "}
                <li>
                  {"\n                  "}
                  <i className={"fa fa-mobile"} aria-hidden={"true"}></i>
                  {"\n                  "}
                  <a href={"tel:+919144686868"}>{"+91 9144686868"}</a>
                  {"\n                "}
                </li>
                {"\n              "}
              </ul>
              {"\n            "}
            </div>
            {"\n\n            "}
            <div className={"col-md-4"}>
              {"\n              "}
              <h4>{"Follow us"}</h4>
              {"\n              "}
              <ul className={"social-icon"}>
                {"\n                "}
                <li>
                  {"\n                  "}
                  <a href={"#"}>
                    <i className={"fa fa-facebook"} aria-hidden={"true"}></i>
                  </a>
                  {"\n                "}
                </li>
                {"\n                "}
                <li>
                  {"\n                  "}
                  <a href={"#"}>
                    <i className={"fa fa-instagram"} aria-hidden={"true"}></i>
                  </a>
                  {"\n                "}
                </li>
                {"\n                "}
                <li>
                  {"\n                  "}
                  <a href={"#"}>
                    <i className={"fa fa-twitter"} aria-hidden={"true"}></i>
                  </a>
                  {"\n                "}
                </li>
                {"\n              "}
              </ul>
              {"\n            "}
            </div>
            {"\n          "}
          </div>
          {"\n        "}
        </div>
        {"\n      "}
      </div>
      {"\n\n\n      "}
      <div className={"footer-bottom"}>
        {"\n        "}
        <div className={"container"}>
          {"\n          "}
          <div className={"row"}>
            {"\n            "}
            <div className={"col-sm-5"}>
              {"\n              "}
              <p className={"copyright text-uppercase"}>
                {"2023 © All Rights Reserved."}
              </p>
              {"\n              \n            "}
            </div>
            {"\n            "}
            <div
              className={
                "col-sm-7 d-flex justify-content-right align-items-right"
              }
            >
              {"\n              "}
              <a
                href={"https://codeconnex.com/"}
                target={"_blank"}
                className={"footer-a"}
              >
                <p className={"copyright "}>
                  {"Made With ❤ in india - CodeConnex"}
                </p>
              </a>
              {"\n            "}
            </div>
            {"\n          "}
          </div>
          {"\n        "}
        </div>
        {"\n      "}
      </div>
      {"\n    "}
    </footer>
  ) : (
    <footer>
      {"\n    "}
      <div className={"footer-top"}>
        {"\n      "}
        <div className={"container"}>
          {"\n        \n        "}
          <div className={"row"}>
            {"\n          "}
            <div className={"col-lg-4"}>
              {"\n            "}
              <img src={"/asserts/logo_footer.png"} alt={""} />
              {"\n            "}
              <p style={{ textAlign: "justify" }}>
                {
                  "\n              FINACC BUSINESS CONSULTING is a consulting firm ,focuses in providing organizations with skilled advice services in financial management, accounting, and Tax compliance. We  provides clients with strategic  advices on financial, audits, tax compliances, and process optimization to assist them improve their financial health and operational efficiency.\n        \n            "
                }
              </p>
              {"\n          "}
            </div>
            {"\n\n          "}
            <div className={"col-md-4"}>
              {"\n            "}
              <h4>{"Information"}</h4>
              {"\n            "}
              <ul className={"address1"}>
                {"\n              "}
                <li>
                  {"\n                "}
                  <i className={"fa fa-map-marker"}></i>
                  
                    "# Survey No. 83/1, Plot No. 30/C, Sykem Group, 1st Floor, B-Wing, Orbit by
Auro Realty, Rayadurgam, Hyderabad, Ranga Reddy, Telangana, 50008.\n              "
                  
                </li>
                {"\n              "}
                <li>
                  {"\n                "}
                  <i className={"fa fa-envelope"}></i>
                  <a href={"mailto:info@finaccbc.com"}>
                    {"info@finaccbc.com  "}
                  </a>
                  {"\n              "}
                </li>
                {"\n              "}
                <li>
                  {"\n                "}
                  <i className={"fa fa-mobile"} aria-hidden={"true"}></i>
                  {"\n                "}
                  <a href={"tel:+919144686868"}>{"+91 9144686868"}</a>
                  {"\n              "}
                </li>
                {"\n            "}
              </ul>
              {"\n          "}
            </div>
            {"\n\n          "}
            <div className={"col-md-4"}>
              {"\n            "}
              <h4>{"Follow us"}</h4>
              {"\n            "}
              <ul className={"social-icon"}>
                {"\n              "}
                <li>
                  {"\n                "}
                  <a href={"#"}>
                    <i className={"fa fa-facebook"} aria-hidden={"true"}></i>
                  </a>
                  {"\n              "}
                </li>
                {"\n              "}
                <li>
                  {"\n                "}
                  <a href={"#"}>
                    <i className={"fa fa-instagram"} aria-hidden={"true"}></i>
                  </a>
                  {"\n              "}
                </li>
                {"\n              "}
                <li>
                  {"\n                "}
                  <a href={"#"}>
                    <i className={"fa fa-twitter"} aria-hidden={"true"}></i>
                  </a>
                  {"\n              "}
                </li>
                {"\n            "}
              </ul>
              {"\n          "}
            </div>
            {"\n        "}
          </div>
          {"\n      "}
        </div>
        {"\n    "}
      </div>
      {"\n\n\n    "}
      <div className={"footer-bottom"}>
        {"\n      "}
        <div className={"container"}>
          {"\n        "}
          <div className={"row"}>
            {"\n          "}
            <div className={"col-sm-5"}>
              {"\n            "}
              <p className={"copyright text-uppercase"}>
                {"2023 © All Rights Reserved."}
              </p>
              {"\n            \n          "}
            </div>
            {"\n          "}
            <div
              className={
                "col-sm-7 d-flex justify-content-right align-items-right"
              }
            >
              {"\n            "}
              <a
                href={"https://codeconnex.com/"}
                target={"_blank"}
                className={"footer-a"}
              >
                <p className={"copyright "}>
                  {"Made With ❤ in india - CodeConnex"}
                </p>
              </a>
              {"\n          "}
            </div>
            {"\n        "}
          </div>
          {"\n      "}
        </div>
        {"\n    "}
      </div>
      {"\n  "}
    </footer>
  );
}
