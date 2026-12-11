import Header from "./Header";
import Footer from "./Footer";
import PageHead from "./PageHead";
import { useSiteBehavior, handleContactSubmit } from "./siteBehavior";
export default function Contact() {
  const home = false,
    contact = true;
  useSiteBehavior({ home });
  return (
    <>
      <PageHead
        title={"Financial Business Consulting"}
        styles={[
          "/main.css",
          "/style.css",
          "/vendor/cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css",
          "/vendor/stackpath.bootstrapcdn.com/font-awesome/4.6.0/css/font-awesome.min.css",
          "/vendor/cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css",
          "/contact-inline.css",
          "/contact.css",
        ]}
      />
      {"\n   "}
      <div className={"c-background "} id={"c-background"}>
        {"\n      \n    "}
        <Header home={home} />
        {"\n\n\n\n      "}
        <div className={"f-main"}>
          {"\n        "}
          <div className={"position"}>
            {"\n          "}
            <h1 id={"typed2"}>{"Contact Us"}</h1>
            {"\n          "}
            <div className={" icon"} id={"c-icon"}>
              {"\n            "}
              <div>
                {"\n              "}
                <i className={"bi bi-house"}></i>
                {"\n            "}
              </div>
              {"\n            "}
              <div>{"Home"}</div>
              {"\n            "}
              <div>
                <i className={"bi arrow bi-heart-arrow"}></i>
              </div>
              {"\n            "}
              <div className={"me-2"}>{"Contact Us"}</div>
              {"\n          "}
            </div>
            {"\n        "}
          </div>
          {"\n      "}
        </div>
        {"\n    "}
      </div>
      {"\n    \n   "}
      <div>
        {"\n   \n\n    "}
        <section className={"section-data"}>
          {"\n    \n      "}
          {"\n      \n      "}
          <div className={"container"}>
            {"\n        "}
            <div className={"row"}>
              {"\n          \n          "}
              <div className={"contact-info"}>
                {"\n            "}
                <div className={"contact-info-item"}>
                  {"\n              "}
                  <div className={"contact-info-icon"}>
                    {"\n                "}
                    {"\n              "}
                  </div>
                  {"\n              \n              "}
                  <div className={"contact-info-content"}>
                    {"\n                "}
                    <h4>{"Address"}</h4>
                    {"\n                "}
                    <p>
                      
                        # Survey No. 83/1, Plot No. 30/C, Sykem Group, 1st Floor, B-Wing, Orbit by
Auro Realty, Rayadurgam, Hyderabad, Ranga Reddy, Telangana, 50008.         
                      
                    </p>
                  </div>
                  {"\n            "}
                </div>
                {"\n            \n            "}
                <div className={"contact-info-item"}>
                  {"\n              "}
                  <div className={"contact-info-icon"}>
                    {"\n                "}
                    {"\n              "}
                  </div>
                  {"\n              \n              "}
                  <div className={"contact-info-content"}>
                    {"\n                "}
                    <h4>{"Phone"}</h4>
                    {"\n                "}
                    <p>{"+91 9052 004 006"}</p>
                    {"\n              "}
                  </div>
                  {"\n            "}
                </div>
                {"\n            \n            "}
                <div className={"contact-info-item"}>
                  {"\n              "}
                  <div className={"contact-info-icon"}>
                    {"\n                "}
                    {"\n              "}
                  </div>
                  {"\n              \n              "}
                  <div className={"contact-info-content"}>
                    {"\n                "}
                    <h4>{"Email"}</h4>
                    {"\n               "}
                    <p>{"info@finaccbc.com  "}</p>
                    {"\n              "}
                  </div>
                  {"\n            "}
                </div>
                {"\n          "}
              </div>
              {"\n          \n          "}
              <div className={"contact-form"}>
                {"\n            "}
                <form
                  action={""}
                  id={"contact-form"}
                  onSubmit={handleContactSubmit}
                >
                  {"\n              "}
                  <h2>{"Send Message"}</h2>
                  {"\n              "}
                  <div className={"input-box"}>
                    {"\n                "}
                    <input
                      type={"text"}
                      required={true}
                      name="name"
                      aria-label="Full Name"
                    />
                    {"\n                "}
                    <span>{"Full Name"}</span>
                    {"\n              "}
                  </div>
                  {"\n              \n              "}
                  <div className={"input-box"}>
                    {"\n                "}
                    <input
                      type={"email"}
                      required={true}
                      name="email"
                      aria-label="Email"
                    />
                    {"\n                "}
                    <span>{"Email"}</span>
                    {"\n              "}
                  </div>
                  {"\n              \n              "}
                  <div className={"input-box"}>
                    {"\n                "}
                    <textarea
                      required={true}
                      name="message"
                      aria-label="Message"
                    ></textarea>
                    {"\n                "}
                    <span>{"Type your Message..."}</span>
                    {"\n              "}
                  </div>
                  {"\n              \n              "}
                  <div className={"input-box"}>
                    {"\n                "}
                    <input type={"submit"} defaultValue={"Send"} />
                    {"\n              "}
                  </div>
                  {"\n            "}
                </form>
                {"\n          "}
              </div>
              {"\n          \n        "}
            </div>
            {"\n      "}
          </div>
          {"\n    "}
        </section>
        {"\n    \n\n\n\n    \n    "}
        <Footer home={home} contact={contact} />
        {"\n       \n   \n      "}
      </div>
      {"\n\n      "}
      {"\n   \n \n \n"}
    </>
  );
}
