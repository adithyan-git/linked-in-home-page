import React from "react";
import { Col, Container, Row } from "react-bootstrap";

const LoginPage = () => {
  return (
    <Container fluid>
      <Row>
        <Col lg={6} className="p-0">
          <div className="action-first-div-wrapper">
            <div className="quote-wrapper">
              <h2>
                Grow your professional network and discover jobs and career tips
              </h2>
            </div>

            <div className="action-div-wrapper">
              <div className="google-div-wrapper">
                <div className="txt-img-wrapper">
                  <span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      fill="currentColor"
                      class="bi bi-person-circle"
                      viewBox="0 0 16 16"
                    >
                      <path d="M11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0" />
                      <path
                        fill-rule="evenodd"
                        d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8m8-7a7 7 0 0 0-5.468 11.37C3.242 11.226 4.805 10 8 10s4.757 1.225 5.468 2.37A7 7 0 0 0 8 1"
                      />
                    </svg>
                  </span>
                  <div className="txt-wrapper">
                    <h6>Continue as Adithyann</h6>
                    <p>adithyann098@gmail.com</p>
                  </div>
                </div>
                <div className="google-img-div">
                  <span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      fill="currentColor"
                      class="bi bi-google"
                      viewBox="0 0 16 16"
                    >
                      <path d="M15.545 6.558a9.4 9.4 0 0 1 .139 1.626c0 2.434-.87 4.492-2.384 5.885h.002C11.978 15.292 10.158 16 8 16A8 8 0 1 1 8 0a7.7 7.7 0 0 1 5.352 2.082l-2.284 2.284A4.35 4.35 0 0 0 8 3.166c-2.087 0-3.86 1.408-4.492 3.304a4.8 4.8 0 0 0 0 3.063h.003c.635 1.893 2.405 3.301 4.492 3.301 1.078 0 2.004-.276 2.722-.764h-.003a3.7 3.7 0 0 0 1.599-2.431H8v-3.08z" />
                    </svg>
                  </span>
                </div>
              </div>
              <div className="second-action-wrapper">
                <div className="img-icon-txt-wrapper">
                  <span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      fill="currentColor"
                      class="bi bi-person-circle"
                      viewBox="0 0 16 16"
                    >
                      <path d="M11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0" />
                      <path
                        fill-rule="evenodd"
                        d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8m8-7a7 7 0 0 0-5.468 11.37C3.242 11.226 4.805 10 8 10s4.757 1.225 5.468 2.37A7 7 0 0 0 8 1"
                      />
                    </svg>
                  </span>
                  <div className="second-txt-wrapper">
                    <h6>Continue as </h6>
                    <p>adithyann098@gmail.com</p>
                  </div>
                </div>
                <div className="icon-div-wrapper">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    class="bi bi-microsoft"
                    viewBox="0 0 16 16"
                  >
                    <path d="M7.462 0H0v7.19h7.462zM16 0H8.538v7.19H16zM7.462 8.211H0V16h7.462zm8.538 0H8.538V16H16z" />
                  </svg>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    class="bi bi-chevron-down"
                    viewBox="0 0 16 16"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708"
                    />
                  </svg>
                </div>
              </div>
              <div className="sign-in-email-wrapper">
                <p>Sign in with email</p>
              </div>
              <p className="action-bottom-txt">
                By clicking Continue to join or sign in, you agree to LinkedIn’s
                <span> User Agreement Privacy Policy</span> and{" "}
                <span>Cookie Policy</span>
              </p>
            </div>

            <div className="join-now-bottom-txt">
              <p>
                New to LinkedIn?{" "}
                <span>
                  <a href="">Join now</a>
                </span>
              </p>
            </div>
          </div>
        </Col>
        <Col lg={6} className="p-0">
          <div className="img-div-wrapper">
            <div className="img-wrapper">
              <img
                src="https://static.licdn.com/aero-v1/sc/h/dxf91zhqd2z6b0bwg85ktm5s4"
                alt=""
              />
            </div>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default LoginPage;
