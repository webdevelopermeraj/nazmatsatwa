import React,{useEffect,useState} from "react";
import {db} from "../../firebase/firebase-config.js";
import {collection,getDocs,setDoc,doc} from "https://www.gstatic.com/firebasejs/11.9.1/firebase-firestore.js";
import {Container,Row,Col,Card,CardBody,Button,ListGroup,ListGroupItem,Badge,Spinner} from "reactstrap";
import {useParams} from "react-router-dom";
import {Header} from "./Header.jsx";
import Swal from "sweetalert2";

export const OrderMenu=()=>{
const{tableId="reception"}=useParams();
const[menuItems,setMenuItems]=useState([]);
const[loading,setLoading]=useState(true);
const[cart,setCart]=useState([]);
const[category,setCategory]=useState("All");

/* -------- FETCH MENU -------- */
useEffect(()=>{const fetchMenu=async()=>{try{const s=await getDocs(collection(db,"menu"));setMenuItems(s.docs.map(d=>({id:d.id,...d.data()})));}catch(e){console.error(e);}finally{setLoading(false);}};fetchMenu();},[]);

/* -------- CART LOGIC -------- */
const getItemQty=id=>cart.find(i=>i.id===id)?.qty||0;

const addToCart=item=>{setCart(p=>{const e=p.find(x=>x.id===item.id);return e?p.map(x=>x.id===item.id?{...x,qty:x.qty+1}:x):[...p,{...item,qty:1}];});};

const incrementQty=id=>setCart(p=>p.map(i=>i.id===id?{...i,qty:i.qty+1}:i));
const decrementQty=id=>setCart(p=>p.map(i=>i.id===id?{...i,qty:i.qty-1}:i).filter(i=>i.qty>0));
const getTotal=()=>cart.reduce((s,i)=>s+i.price*i.qty,0);

/* -------- CHECKOUT -------- */
const handleCheckout=async()=>{
try{
await setDoc(doc(db,"tableOrders",tableId),{
tableId,
cart,
total:getTotal(),
status:"pending",
createdAt:new Date().toISOString()
});

Swal.fire({
title:"Order Placed!",
text:`Order successfully placed for Table ${tableId}`,
icon:"success",
confirmButtonText:"OK",
confirmButtonColor:"#0d6efd"
});

setCart([]);
}catch(e){
Swal.fire({
title:"Error",
text:"Error while placing order",
icon:"error",
confirmButtonColor:"#dc3545"
});
}
};

const categories=["All","Appetizers","Soups","Drinks","Pizza"];
const filteredItems=category==="All"?menuItems:menuItems.filter(i=>i.category===category);

/* -------- UI -------- */
return(
<Container fluid className="min-vh-100 pb-5 bg-white">
<Header/>

<Row className="mb-3"><Col><h6 className="fw-bold text-secondary">TABLE : {tableId.toUpperCase()}</h6></Col></Row>

<Row>
<Col md="8">
<div className="mb-4 d-flex flex-wrap gap-2">
{categories.map(cat=>(<Button key={cat} size="sm" color={category===cat?"primary":"light"} className="rounded-pill px-3 fw-semibold shadow-sm" onClick={()=>setCategory(cat)}>{cat}</Button>))}
</div>

{loading?(<div className="text-center mt-5"><Spinner color="primary"/></div>):(
<Row>
{filteredItems.map(item=>(
<Col key={item.id} xl="3" lg="4" md="6" className="mb-4">
<Card className="h-100 border-0 shadow-sm rounded-4">
<img src={item.image||"https://via.placeholder.com/300"} alt={item.name} className="rounded-top-4" style={{height:"150px",objectFit:"cover"}}/>
<CardBody className="d-flex flex-column">
<h6 className="fw-bold mb-1">{item.name}</h6>
<p className="text-muted small flex-grow-1">{item.description}</p>
<div className="d-flex justify-content-between align-items-center">
<span className="fw-bold text-primary fs-6">₹ {item.price}</span>
{getItemQty(item.id)===0?(<Button size="sm" color="primary" className="rounded-pill px-3" onClick={()=>addToCart(item)}>ADD</Button>):(
<div className="d-flex align-items-center gap-2">
<Button size="sm" color="light" onClick={()=>decrementQty(item.id)}>−</Button>
<Badge color="primary">{getItemQty(item.id)}</Badge>
<Button size="sm" color="light" onClick={()=>incrementQty(item.id)}>+</Button>
</div>
)}
</div>
</CardBody>
</Card>
</Col>
))}
</Row>
)}
</Col>

<Col md="4" className="d-none d-md-block">
<Card className="border-0 shadow rounded-4 position-sticky" style={{top:"90px"}}>
<CardBody>
<h6 className="fw-bold border-bottom pb-2 mb-3">Your Order</h6>

{cart.length===0?(<p className="text-muted text-center">No items added</p>):(
<ListGroup flush>
{cart.map(item=>(
<ListGroupItem key={item.id} className="px-0 border-0">
<div className="d-flex justify-content-between align-items-center">
<div><strong>{item.name}</strong><div className="text-muted small">₹ {item.price} × {item.qty}</div></div>
<div className="d-flex gap-1">
<Button size="sm" color="light" onClick={()=>decrementQty(item.id)}>−</Button>
<Badge color="primary">{item.qty}</Badge>
<Button size="sm" color="light" onClick={()=>incrementQty(item.id)}>+</Button>
</div>
</div>
</ListGroupItem>
))}
<ListGroupItem className="fw-bold d-flex justify-content-between border-0 px-0">TOTAL<span className="text-primary">₹ {getTotal()}</span></ListGroupItem>
</ListGroup>
)}

<Button color="primary" className="w-100 mt-3 rounded-pill fw-bold" disabled={cart.length===0} onClick={handleCheckout}>PLACE ORDER</Button>
</CardBody>
</Card>
</Col>
</Row>

{cart.length>0&&(
<div className="d-md-none position-fixed bottom-0 start-0 w-100 bg-white border-top shadow px-3 py-2">
<div className="d-flex justify-content-between align-items-center">
<strong className="text-primary fs-5">₹ {getTotal()}</strong>
<Button size="sm" color="primary" className="rounded-pill" onClick={handleCheckout}>Checkout</Button>
</div>
</div>
)}
</Container>
);
};

