import React, { useContext, useState, useEffect } from "react";
import LayOut from "../../Components/LayOut/LayOut";
import classes from "./Orders.module.css";
import { db } from "../../Utility/firebase";
import { DataContext } from "../../Components/DataProvider/DataProvider";
import ProductCard from "../../Components/Product/ProductCard";
import {
  collection,
  doc,
  onSnapshot,
  orderBy,
  query,
} from "firebase/firestore";


function Orders() {
  const [{ user }, dispatch] = useContext(DataContext);
  const [orders, setOrders] = useState([]);


 useEffect(() => {
   if (user) {
     // Reference users/{uid}/orders
     const ordersRef = collection(doc(db, "users", user.uid), "orders");

     // Add ordering
     const q = query(ordersRef, orderBy("created", "desc"));

     // Listen to snapshot
     const unsubscribe = onSnapshot(q, (snapshot) => {
       setOrders(
         snapshot.docs.map((doc) => ({
           id: doc.id,
           data: doc.data(),
         }))
       );
     });

     return () => unsubscribe();
   } else {
     setOrders([]);
   }
 }, [user]);



  return (
    <LayOut>
      <section className={classes.container}>
        <div className={classes.orders_container}>
          <h2>Your Orders</h2>

          {orders?.length == 0 && <div style={{padding:"20px"}}>You don’t have orders yet.</div>}

          {/* ordered items */}
          <div>
            {orders?.map((eachOrder, i) => {
              return (
                <div key={i}>
                  <hr />
                  <p>Order ID: {eachOrder?.id}</p>
                  {eachOrder?.data?.basket?.map((order) => (
                    <ProductCard flex={true} product={order} key={order.id} />
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </LayOut>
  );
}

export default Orders;
