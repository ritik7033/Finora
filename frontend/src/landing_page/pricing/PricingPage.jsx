import React from "react";
import { Link } from "react-router-dom";
import Hero from "./Hero";
import OpenAccount from "../OpenAccount";
import Brokerage from "./Brokerage";



function PricingPage(){
  return(
    <>
<Hero/>
<OpenAccount/>
<Brokerage/>

    </>
    
  )
}
export default PricingPage;