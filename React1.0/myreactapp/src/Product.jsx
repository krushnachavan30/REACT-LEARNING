import "./Product.css";
function Product({title, price}){
    let style={backgroundColor : price >3000 ? "yellow":""};
    return(
        <div className="product" style={style}>
        <h3>{title}</h3>
        <h4>Price:{price}</h4>
        {price>3000?<h4>5% discount</h4>:null}
        
        </div>
    );
}
export default Product;