import "./Product.css";
import Price from "./Price";
function Product({ title, idx }) {
  let newPrice = ["12,400", "12,460", "16,304", "34,435"];
  let oldPrice = ["8,900", "7,999", "4,999", "10,999"];
  let description = [
    ["8,000 DPI","intitucve"],
    ["designed for engineer","whatsapp"],
    ["bluethooth connectivity","instragram"],
    ["wireless connectivity","facebook"],
  ];
  let styles={
    display:"flex",
    
    justifyContent:"center",
    alignItems:"center",
   }
  return (
    <div style={styles}>
      <div className="Product">
        <h2>{title}</h2>
        <p>{description[idx][0]}</p>
        <p>{description[idx][1]}</p>
        <Price oldPrice={oldPrice[idx]} newPrice={newPrice[idx]} />
      </div>
    </div>
  );
}

export default Product;
