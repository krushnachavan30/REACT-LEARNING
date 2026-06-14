import Product from "./Product.jsx";

function ProductTab() {
   let styles={
    display:"flex",
    flexWrap:"wrap",
    justifyContent:"center",
    alignItems:"center",
   }
    
  return (
    <div style={styles}>
      <Product title="macrosoft window" idx={0}/>
      <Product title="zebronics 23d" idx={1}/>
      <Product title="boad 23df"idx={2}/>
      <Product title="petronix fem45"idx={3}/>
    </div>
  );
}

export default ProductTab;