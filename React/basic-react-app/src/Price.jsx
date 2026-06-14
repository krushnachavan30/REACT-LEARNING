
export default function Price({newPrice, oldPrice}){
    let oldStyle={
        textDecorationLine:"line-through",
    }
    let newStyle={

       fontWeight:"bold"
    }
    let priceStyle={
        backgroundColor:"yellow",
        height:"40px",
        display:"flex",
        justifyContent:"center",
        alignItems:"center",
        borderBottomLeftRadius:"14px",
        borderBottomRightRadius:"14px",
        marginTop:"22px"
    }
    return(
        <div style={priceStyle}>
            <span style={oldStyle}>{oldPrice}</span>
            &nbsp;&nbsp;&nbsp;
            <span style={newStyle}>{newPrice}</span>
        </div>
    );
}