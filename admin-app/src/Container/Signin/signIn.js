import React from 'react'
import { Form, Button, Container, Row, Col } from 'react-bootstrap';
import Layout from "../../components/layouts/index"
import Input from "../../components/UI/input/index";
import { login } from "../../actions/index.actions"
import { useDispatch } from 'react-redux';

const Signin = (props) => {
const dispatch = useDispatch();
  const userLogin = (e) =>{
    e.preventDefault();
    const user = {
      email : "hammadlatif408@gmail.com",
      password : "13831"
    }
    dispatch(login(user))
  }



  return (
    <Layout>
      <Container>
        <Row style={{ marginTop: '50px' }}>
          <Col md={{ span: 6, offset: 3 }}>
            <Form onSubmit = {userLogin}>
              <Input
                label="Email Address"
                placeholder="abc438@gmail.com"
                type="text"
                value=""
                onChange={() => { }}
              />

              <Input
                label="Password"
                placeholder="57*dsk@#438"
                type="text"
                value=""
                onChange={() => { }}
              />
              <Button variant="primary" type="submit">
                Submit
              </Button>
            </Form>
          </Col>
        </Row>



      </Container>
    </Layout>
  )
}

export default Signin;