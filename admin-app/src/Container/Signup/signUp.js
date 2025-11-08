import React from 'react'
import { Form, Button, Container, Row, Col}  from 'react-bootstrap';
import Layout from "../../components/layouts/index";
import Input from "../../components/UI/input/index";
const Signup = (props) =>{
  return (
    <Layout>
    <Container>
           <Row style={{marginTop: '50px'}}>
               <Col md = {{span: 6, offset:3}}>
               <Form>
                   <Row>
                       <Col md={6}>
                         <Input
                         label="First Name"
                         placeholder="First Name"
                         type="text"
                         value=""
                         onChange={() =>{}}
                         />
                       </Col>
                       <Col md={6}>
                       <Input
                         label="Last Name"
                         placeholder="last Name"
                         type="text"
                         value=""
                         onChange={() =>{}}
                         />
                       </Col>
                   </Row>

                   <Input
                         label="Email Address"
                         placeholder="abc438@gmail.com"
                         type="text"
                         value=""
                         onChange={() =>{}}
                         />
                   <Input
                         label="Password"
                         placeholder="57*dsk@#438"
                         type="text"
                         value=""
                         onChange={() =>{}}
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
 
export default Signup;