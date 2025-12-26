import React from "react";
import { Container, Row, Col, Card, CardBody, Button } from "reactstrap";
import { useNavigate, useParams } from "react-router-dom";

export const GetStart=()=>{
const navigate=useNavigate();
const{tableId}=useParams();

return(
<div style={{background:"linear-gradient(135deg,#3b82f6,#2563eb)",minHeight:"100vh",display:"flex",flexDirection:"column"}}>
<div style={{flex:1,display:"flex",alignItems:"center",justifyContent:"center",padding:"20px"}}>
<Container>
<Row className="justify-content-center">
<Col xs="12" sm="10" md="8" lg="5">
<Card className="shadow-lg border-0 rounded-4">
<CardBody className="text-center p-4">
<img src="https://media.istockphoto.com/id/1316145932/photo/table-top-view-of-spicy-food.jpg?s=612x612&w=0&k=20&c=eaKRSIAoRGHMibSfahMyQS6iFADyVy1pnPdy1O5rZ98=" alt="restaurant" className="img-fluid mb-4 rounded-3"/>
<h2 className="fw-bold">Welcome to MyRestaurant</h2>

{tableId&&<p className="fw-semibold text-success">Table No: {tableId}</p>}

<p className="text-muted mb-4">Hamare special dishes ka maza lijiye 🍲<br/>Menu dekhne ke liye niche button par click kare.</p>

<Button color="primary" size="lg" className="w-100 rounded-pill fw-semibold mb-3" onClick={()=>navigate(`/ordermenu/${tableId||"reception"}`)}>View Menu</Button>

{!tableId&&(
<Button color="light" size="sm" className="w-100 rounded-pill fw-semibold" onClick={()=>navigate("/reception")}>
Demo / Reception Table
</Button>
)}

</CardBody>
</Card>
</Col>
</Row>
</Container>
</div>
</div>
);
};
